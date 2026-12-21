import { NextResponse } from "next/server";
import { authenticatePassword } from "@/lib/auth/accounts";
import {
  assertLoginOpen,
  clearLoginFailures,
  LOGIN_IP_LOCK_AFTER,
  loginLockError,
  recordLoginFailures,
} from "@/lib/auth/login-lock";
import {
  attachCustomerSession,
  createCustomerSession,
  isValidEmail,
  normalizeEmail,
} from "@/lib/auth/customer";
import { safeLoginNext } from "@/lib/auth/login-next";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const ip = clientIp(request);
  if (!checkRateLimit(`auth-password:${ip}`, 12)) {
    return NextResponse.json(
      { error: "Too many login attempts. Try again shortly." },
      { status: 429 },
    );
  }

  let body: { email?: string; password?: string; next?: string };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = normalizeEmail(String(body.email || ""));
  const password = String(body.password || "");

  if (!isValidEmail(email) || !password) {
    return NextResponse.json(
      { error: "Enter your email and password." },
      { status: 400 },
    );
  }

  const lockChecks = [
    { scope: "login-email", key: email },
    { scope: "login-ip", key: ip, maxFailures: LOGIN_IP_LOCK_AFTER },
  ];

  try {
    const open = await assertLoginOpen(lockChecks);
    if (open.locked) {
      return NextResponse.json({ error: open.error }, { status: 429 });
    }
    const auth = await authenticatePassword(email, password);
    if (!auth.ok) {
      const lockedUntil = await recordLoginFailures(lockChecks);
      return NextResponse.json(
        { error: lockedUntil ? loginLockError(lockedUntil) : auth.error },
        { status: lockedUntil ? 429 : 401 },
      );
    }
    await clearLoginFailures("login-email", email);
    await clearLoginFailures("login-ip", ip);
    const session = await createCustomerSession(email);
    const response = NextResponse.json({
      ok: true,
      redirect: safeLoginNext(body.next) || "/account",
    });
    return attachCustomerSession(response, session.raw, session.expires);
  } catch (error) {
    console.error(
      "[auth/password]",
      error instanceof Error ? error.message : error,
    );
    return NextResponse.json(
      {
        error:
          "Login is temporarily unavailable. Confirm DATABASE_URL is set.",
        code: "AUTH_STORE",
      },
      { status: 503 },
    );
  }
}
