import { NextResponse } from "next/server";
import { createPasswordAccount } from "@/lib/auth/accounts";
import {
  attachCustomerSession,
  createCustomerSession,
  isValidEmail,
  normalizeEmail,
} from "@/lib/auth/customer";
import { safeLoginNext } from "@/lib/auth/login-next";
import { validatePassword } from "@/lib/auth/password";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const ip = clientIp(request);
  if (!checkRateLimit(`auth-register:${ip}`, 8)) {
    return NextResponse.json(
      { error: "Too many signup attempts. Try again shortly." },
      { status: 429 },
    );
  }

  let body: { email?: string; password?: string; name?: string; next?: string };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = normalizeEmail(String(body.email || ""));
  const password = String(body.password || "");
  const name = String(body.name || "").trim();

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400 },
    );
  }
  const passwordError = validatePassword(password);
  if (passwordError) {
    return NextResponse.json({ error: passwordError }, { status: 400 });
  }

  try {
    const created = await createPasswordAccount({ email, password, name });
    if (!created.ok) {
      return NextResponse.json({ error: created.error }, { status: 409 });
    }
    const session = await createCustomerSession(email);
    const response = NextResponse.json({
      ok: true,
      redirect: safeLoginNext(body.next) || "/account",
    });
    return attachCustomerSession(response, session.raw, session.expires);
  } catch (error) {
    console.error(
      "[auth/register]",
      error instanceof Error ? error.message : error,
    );
    return NextResponse.json(
      {
        error:
          "Account signup is temporarily unavailable. Confirm DATABASE_URL is set.",
        code: "AUTH_STORE",
      },
      { status: 503 },
    );
  }
}
