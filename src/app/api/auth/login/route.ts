import { NextResponse } from "next/server";
import { assertLoginOpen } from "@/lib/auth/login-lock";
import {
  appOrigin,
  createLoginToken,
  isValidEmail,
  normalizeEmail,
} from "@/lib/auth/customer";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";
import { sendCustomerLoginLink } from "@/lib/server/resend-mail";

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const ip = clientIp(request);
  if (!await checkRateLimit(`auth-login:${ip}`, 8)) {
    return NextResponse.json(
      { error: "Too many login attempts. Try again shortly." },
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

  try {
    const origin = appOrigin(request.url);
    const token = await createLoginToken(email, origin);
    const mailed = await sendCustomerLoginLink({
      email,
      loginUrl: token.url,
    });

    // Never return the magic link in the API body — that would let anyone
    // open another customer's account. Local/dev can inspect server logs.
    if (mailed.mode === "sample") {
      console.info("[auth/login:sample] magic link created (not emailed)");
    }

    return NextResponse.json({
      ok: true,
      mode: mailed.mode,
      message:
        mailed.mode === "live"
          ? "Check your email for a secure login link. It expires in 20 minutes."
          : "If this email is on file, a login link will arrive when email delivery is configured.",
    });
  } catch (error) {
    console.error(
      "[auth/login]",
      error instanceof Error ? error.message : error,
    );
    return NextResponse.json(
      {
        error:
          "Login is temporarily unavailable. Confirm DATABASE_URL is set on this host.",
        code: "AUTH_STORE",
      },
      { status: 503 },
    );
  }
}
