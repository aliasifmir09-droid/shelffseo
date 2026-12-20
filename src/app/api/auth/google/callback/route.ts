import { NextResponse } from "next/server";
import { upsertGoogleAccount } from "@/lib/auth/accounts";
import {
  appOrigin,
  attachCustomerSession,
  createCustomerSession,
} from "@/lib/auth/customer";
import {
  GOOGLE_STATE_COOKIE,
  exchangeGoogleCode,
  verifyOAuthState,
} from "@/lib/auth/google";
import { LOGIN_NEXT_COOKIE, loginNextFromCookie } from "@/lib/auth/login-next";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const origin = appOrigin(request.url);
  const fail = (code: string) =>
    NextResponse.redirect(`${origin}/login?error=${code}`);

  const code = String(url.searchParams.get("code") || "").trim();
  const state = String(url.searchParams.get("state") || "").trim();
  const oauthError = String(url.searchParams.get("error") || "").trim();

  if (oauthError) {
    return fail("google_denied");
  }
  if (!code || !state || !verifyOAuthState(state)) {
    return fail("google_state");
  }

  const cookieHeader = request.headers.get("cookie") || "";
  const stateCookie = cookieHeader
    .split(";")
    .map((p) => p.trim())
    .find((p) => p.startsWith(`${GOOGLE_STATE_COOKIE}=`));
  const cookieState = stateCookie
    ? decodeURIComponent(stateCookie.slice(GOOGLE_STATE_COOKIE.length + 1))
    : "";
  if (!cookieState || cookieState !== state) {
    return fail("google_state");
  }

  try {
    const profile = await exchangeGoogleCode({
      code,
      requestUrl: request.url,
    });
    const { email, created } = await upsertGoogleAccount({
      email: profile.email,
      googleSub: profile.sub,
      name: profile.name,
    });
    const session = await createCustomerSession(email);
    const next = loginNextFromCookie(cookieHeader) || "/account";
    const welcome = created
      ? `${origin}/login?welcome=1&next=${encodeURIComponent(next)}`
      : `${origin}${next}`;
    const response = NextResponse.redirect(welcome);
    response.cookies.set({
      name: LOGIN_NEXT_COOKIE,
      value: "",
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });
    response.cookies.set({
      name: GOOGLE_STATE_COOKIE,
      value: "",
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });
    return attachCustomerSession(response, session.raw, session.expires);
  } catch (error) {
    console.error(
      "[auth/google/callback]",
      error instanceof Error ? error.message : error,
    );
    return fail("google_failed");
  }
}
