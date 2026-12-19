import { NextResponse } from "next/server";
import { appOrigin } from "@/lib/auth/customer";
import {
  GOOGLE_STATE_COOKIE,
  buildGoogleAuthUrl,
  createOAuthState,
  googleAuthConfigured,
} from "@/lib/auth/google";
import { LOGIN_NEXT_COOKIE, safeLoginNext } from "@/lib/auth/login-next";

export async function GET(request: Request) {
  const origin = appOrigin(request.url);
  const next = safeLoginNext(new URL(request.url).searchParams.get("next"));
  if (!googleAuthConfigured()) {
    return NextResponse.redirect(
      `${origin}/login?error=google_config`,
    );
  }

  const state = createOAuthState();
  const authUrl = buildGoogleAuthUrl({ requestUrl: request.url, state });
  if (!authUrl) {
    return NextResponse.redirect(`${origin}/login?error=google_config`);
  }

  const response = NextResponse.redirect(authUrl);
  const secure =
    process.env.NODE_ENV === "production" ||
    process.env.VERCEL_ENV === "production" ||
    process.env.VERCEL === "1";
  response.cookies.set({
    name: GOOGLE_STATE_COOKIE,
    value: state,
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: 60 * 15,
  });
  if (next) {
    response.cookies.set({
      name: LOGIN_NEXT_COOKIE,
      value: next,
      httpOnly: true,
      sameSite: "lax",
      secure,
      path: "/",
      maxAge: 60 * 15,
    });
  }
  return response;
}
