import { NextResponse } from "next/server";
import { ensureEmailAccount } from "@/lib/auth/accounts";
import {
  attachCustomerSession,
  createCustomerSession,
  isValidEmail,
  normalizeEmail,
} from "@/lib/auth/customer";
import { safeLoginNext } from "@/lib/auth/login-next";
import { consumeLoginOtp, isFirstTimeEmail } from "@/lib/auth/otp";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const ip = clientIp(request);
  if (!checkRateLimit(`auth-otp-verify:${ip}`, 20, 15 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many attempts. Try again shortly." },
      { status: 429 },
    );
  }

  let body: { email?: string; code?: string; next?: string };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = normalizeEmail(String(body.email || ""));
  const code = String(body.code || "");
  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400 },
    );
  }

  try {
    const firstTime = await isFirstTimeEmail(email);
    const checked = await consumeLoginOtp(email, code);
    if (!checked.ok) {
      return NextResponse.json({ error: checked.error }, { status: 401 });
    }
    await ensureEmailAccount(email);
    const session = await createCustomerSession(email);
    const next = safeLoginNext(body.next) || "/account";
    const response = NextResponse.json({
      ok: true,
      firstTime,
      redirect: next,
    });
    return attachCustomerSession(response, session.raw, session.expires);
  } catch (error) {
    console.error(
      "[auth/otp/verify]",
      error instanceof Error ? error.message : error,
    );
    return NextResponse.json(
      { error: "Login is temporarily unavailable." },
      { status: 503 },
    );
  }
}
