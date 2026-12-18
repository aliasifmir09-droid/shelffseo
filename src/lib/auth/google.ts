import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { appOrigin } from "@/lib/auth/customer";

export const GOOGLE_STATE_COOKIE = "ss_google_oauth";

export function googleAuthConfigured() {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() &&
      process.env.GOOGLE_CLIENT_SECRET?.trim(),
  );
}

function stateSecret() {
  return (
    process.env.GOOGLE_CLIENT_SECRET?.trim() ||
    process.env.OPS_DASHBOARD_KEY?.trim() ||
    ""
  );
}

export function googleRedirectUri(requestUrl: string) {
  return `${appOrigin(requestUrl)}/api/auth/google/callback`;
}

export function buildGoogleAuthUrl(input: {
  requestUrl: string;
  state: string;
}) {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  if (!clientId) return null;
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: googleRedirectUri(input.requestUrl),
    response_type: "code",
    scope: "openid email profile",
    access_type: "online",
    prompt: "select_account",
    state: input.state,
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

export function createOAuthState(): string {
  const nonce = cryptoRandomHex(16);
  const ts = Date.now().toString(36);
  const secret = stateSecret();
  if (!secret) return `${nonce}.${ts}.unsigned`;
  const sig = createHmac("sha256", secret)
    .update(`google-oauth:${nonce}:${ts}`)
    .digest("hex")
    .slice(0, 32);
  return `${nonce}.${ts}.${sig}`;
}

export function verifyOAuthState(state: string, maxAgeMs = 1000 * 60 * 15) {
  const parts = state.split(".");
  if (parts.length !== 3) return false;
  const [nonce, ts, sig] = parts;
  if (!nonce || !ts || !sig) return false;
  const created = Number.parseInt(ts, 36);
  if (!Number.isFinite(created) || Date.now() - created > maxAgeMs) return false;

  const secret = stateSecret();
  if (!secret) return sig === "unsigned";

  const expected = createHmac("sha256", secret)
    .update(`google-oauth:${nonce}:${ts}`)
    .digest("hex")
    .slice(0, 32);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function cryptoRandomHex(bytes: number) {
  return randomBytes(bytes).toString("hex");
}

export async function exchangeGoogleCode(input: {
  code: string;
  requestUrl: string;
}) {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) {
    throw new Error("Google OAuth is not configured");
  }

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code: input.code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: googleRedirectUri(input.requestUrl),
      grant_type: "authorization_code",
    }),
  });
  if (!tokenRes.ok) {
    throw new Error("Google token exchange failed");
  }
  const tokenJson = (await tokenRes.json()) as {
    access_token?: string;
    id_token?: string;
  };
  if (!tokenJson.access_token) {
    throw new Error("Google did not return an access token");
  }

  const profileRes = await fetch(
    "https://openidconnect.googleapis.com/v1/userinfo",
    {
      headers: { Authorization: `Bearer ${tokenJson.access_token}` },
    },
  );
  if (!profileRes.ok) {
    throw new Error("Google profile lookup failed");
  }
  const profile = (await profileRes.json()) as {
    sub?: string;
    email?: string;
    email_verified?: boolean;
    name?: string;
  };
  if (!profile.sub || !profile.email) {
    throw new Error("Google profile missing email");
  }
  if (profile.email_verified === false) {
    throw new Error("Google email is not verified");
  }
  return {
    sub: profile.sub,
    email: profile.email,
    name: profile.name || "",
  };
}
