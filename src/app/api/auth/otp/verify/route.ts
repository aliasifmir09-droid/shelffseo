import { NextResponse } from "next/server";
import { ensureEmailAccount } from "@/lib/auth/accounts";
import {
  attachCustomerSession,
  createCustomerSession,
  isValidEmail,
  normalizeEmail,
} from "@/lib/auth/customer";
import { safeLoginNext } from "@/lib/auth/login-next";
import {
  assertLoginOpen,
  clearLoginFailures,
  LOGIN_IP_LOCK_AFTER,
  loginLockError,
  recordLoginFailures,
} from "@/lib/auth/login-lock";
import { consumeLoginOtp, isFirstTimeEmail } from "@/lib/auth/otp";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";
import { sendInboxNotice } from "@/lib/server/resend-mail";

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const ip = clientIp(request);
  if (!await checkRateLimit(`auth-otp-verify:${ip}`, 20, 15 * 60 * 1000)) {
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

  const lockChecks = [
    { scope: "login-email", key: email },
    { scope: "login-ip", key: ip, maxFailures: LOGIN_IP_LOCK_AFTER },
  ];

  try {
    const open = await assertLoginOpen(lockChecks);
    if (open.locked) {
      return NextResponse.json({ error: open.error }, { status: 429 });
    }
    const firstTime = await isFirstTimeEmail(email);
    const checked = await consumeLoginOtp(email, code);
    if (!checked.ok) {
      const lockedUntil = await recordLoginFailures(lockChecks);
      return NextResponse.json(
        { error: lockedUntil ? loginLockError(lockedUntil) : checked.error },
        { status: lockedUntil ? 429 : 401 },
      );
    }
    await clearLoginFailures("login-email", email);
    await clearLoginFailures("login-ip", ip);
    await ensureEmailAccount(email);
    const session = await createCustomerSession(email);
    await sendInboxNotice({
      subject: firstTime
        ? `New email signed in · ${email}`
        : `Email signed in · ${email}`,
      lines: [
        firstTime
          ? "A new email signed in to ShelfSEO."
          : "A returning email signed in to ShelfSEO.",
        `Email: ${email}`,
        "Login code was not included in this notice.",
      ],
    });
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
