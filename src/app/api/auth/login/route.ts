import { NextResponse } from "next/server";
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
  if (!checkRateLimit(`auth-login:${ip}`, 8)) {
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

  try {
    const origin = appOrigin(request.url);
    const token = await createLoginToken(email, origin);
    const mailed = await sendCustomerLoginLink({
      email,
      loginUrl: token.url,
    });

    return NextResponse.json({
      ok: true,
      mode: mailed.mode,
      message:
        mailed.mode === "live"
          ? "Check your email for a secure login link. It expires in 20 minutes."
          : "Login link ready (email sample mode — Resend not live on this host).",
      // Only expose the link when Resend is not sending — local/dev fallback.
      loginUrl: mailed.mode === "sample" ? token.url : undefined,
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
