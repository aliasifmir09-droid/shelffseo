import { NextResponse } from "next/server";
import {
  attachCustomerSession,
  consumeLoginToken,
  createCustomerSession,
} from "@/lib/auth/customer";
import { appOrigin } from "@/lib/auth/customer";
import { loginNextFromCookie } from "@/lib/auth/login-next";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = String(url.searchParams.get("token") || "").trim();
  const origin = appOrigin(request.url);
  const fail = `${origin}/login?error=invalid`;

  if (!token) {
    return NextResponse.redirect(fail);
  }

  try {
    const email = await consumeLoginToken(token);
    if (!email) {
      return NextResponse.redirect(fail);
    }
    const session = await createCustomerSession(email);
    const next = loginNextFromCookie(request.headers.get("cookie")) || "/account";
    const response = NextResponse.redirect(`${origin}${next}`);
    return attachCustomerSession(response, session.raw, session.expires);
  } catch (error) {
    console.error(
      "[auth/verify]",
      error instanceof Error ? error.message : error,
    );
    return NextResponse.redirect(`${origin}/login?error=store`);
  }
}
