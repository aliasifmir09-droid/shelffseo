import { NextResponse } from "next/server";
import { isValidEmail, normalizeEmail } from "@/lib/auth/customer";
import { assertLoginOpen } from "@/lib/auth/login-lock";
import { isFirstTimeEmail, issueLoginOtp } from "@/lib/auth/otp";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";
import { hasResendSecrets, sendLoginOtpEmail } from "@/lib/server/resend-mail";

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const ip = clientIp(request);
  if (!checkRateLimit(`auth-otp-send:${ip}`, 8, 15 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many codes requested. Try again shortly." },
      { status: 429 },
    );
  }

  let body: { email?: string };
  try {
    body = (await request.json()) as { email?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = normalizeEmail(String(body.email || ""));
  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400 },
    );
  }
  const open = await assertLoginOpen([
    { scope: "login-email", key: email },
    { scope: "login-ip", key: ip },
  ]);
  if (open.locked) {
    return NextResponse.json({ error: open.error }, { status: 429 });
  }
  if (!checkRateLimit(`auth-otp-email:${email}`, 5, 15 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many codes for this email. Try again shortly." },
      { status: 429 },
    );
  }

  const production =
    process.env.NODE_ENV === "production" || process.env.VERCEL === "1";
  if (production && !hasResendSecrets()) {
    return NextResponse.json(
      { error: "Email login is not ready on this host yet." },
      { status: 503 },
    );
  }

  try {
    const issued = await issueLoginOtp(email);
    if (!issued.ok) {
      return NextResponse.json(
        {
          error: `Wait ${issued.retryAfter}s before requesting another code.`,
          retryAfter: issued.retryAfter,
        },
        { status: 429 },
      );
    }

    const firstTime = await isFirstTimeEmail(email);
    const mailed = await sendLoginOtpEmail({
      email,
      code: issued.code,
      firstTime,
    });
    if (production && mailed.mode !== "live") {
      return NextResponse.json(
        { error: "Could not send the login code. Try again shortly." },
        { status: 503 },
      );
    }

    return NextResponse.json({
      ok: true,
      firstTime,
      retryAfter: issued.retryAfter,
      message: firstTime
        ? "Welcome. Check your email for the login code."
        : "Check your email for the login code.",
    });
  } catch (error) {
    console.error(
      "[auth/otp/send]",
      error instanceof Error ? error.message : error,
    );
    return NextResponse.json(
      { error: "Login is temporarily unavailable." },
      { status: 503 },
    );
  }
}
