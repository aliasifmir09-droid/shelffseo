import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const OPS_COOKIE = "ss_ops_session";

const cache = globalThis as unknown as { opsDevHmacSecret?: string };

function expectedKey() {
  return process.env.OPS_DASHBOARD_KEY?.trim() || "";
}

export function opsAuthConfigured() {
  return Boolean(expectedKey());
}

/**
 * Local-only unlock when OPS_DASHBOARD_KEY is unset.
 * Never active in production / Vercel / published Cursor apps.
 */
export function opsDevBypassAllowed() {
  if (opsAuthConfigured()) return false;
  if (process.env.NODE_ENV === "production") return false;
  if (process.env.VERCEL === "1" || process.env.VERCEL_ENV) return false;
  if (process.env.CURSOR_APP_ID?.trim()) return false;
  return true;
}

function signingSecret(): string | null {
  const key = expectedKey();
  if (key) return key;
  if (!opsDevBypassAllowed()) return null;
  cache.opsDevHmacSecret ??= randomBytes(32).toString("hex");
  return cache.opsDevHmacSecret;
}

export function verifyOpsKey(candidate: string) {
  const expected = expectedKey();
  if (!expected) return opsDevBypassAllowed();
  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function signSession(material: string) {
  const secret = signingSecret();
  if (!secret) return "";
  return createHmac("sha256", secret).update(`ops:${material}`).digest("hex");
}

export function attachOpsSession(response: NextResponse, key: string) {
  const secret = signingSecret();
  if (!secret) return response;
  const material = expectedKey() ? key : "dev-local";
  const secure =
    process.env.NODE_ENV === "production" ||
    process.env.VERCEL_ENV === "production" ||
    process.env.VERCEL === "1";
  response.cookies.set({
    name: OPS_COOKIE,
    value: signSession(material),
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return response;
}

export function clearOpsSession(response: NextResponse) {
  response.cookies.set({
    name: OPS_COOKIE,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}

/** Verify a raw ops session cookie value (HMAC against OPS_DASHBOARD_KEY). */
export function verifyOpsSessionToken(token: string): boolean {
  const secret = signingSecret();
  if (!secret || !token) return false;
  const material = expectedKey() || "dev-local";
  const expected = signSession(material);
  if (!expected) return false;
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function readOpsSessionFromRequest(request: Request): boolean {
  const raw = request.headers.get("cookie") || "";
  const part = raw.split(";").map((p) => p.trim()).find((p) =>
    p.startsWith(`${OPS_COOKIE}=`),
  );
  if (!part) return false;
  const token = decodeURIComponent(part.slice(OPS_COOKIE.length + 1));
  return verifyOpsSessionToken(token);
}

export async function readOpsSessionOk() {
  const jar = await cookies();
  const token = jar.get(OPS_COOKIE)?.value || "";
  return verifyOpsSessionToken(token);
}

export function refuseOpsUnauthorized() {
  return NextResponse.json(
    {
      error: opsAuthConfigured()
        ? "Ops dashboard unlock required."
        : "OPS_DASHBOARD_KEY is not configured.",
      code: "OPS_UNAUTHORIZED",
    },
    { status: 401 },
  );
}
