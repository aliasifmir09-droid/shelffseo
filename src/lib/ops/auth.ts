import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const OPS_COOKIE = "ss_ops_session";

function expectedKey() {
  return process.env.OPS_DASHBOARD_KEY?.trim() || "";
}

export function opsAuthConfigured() {
  return Boolean(expectedKey());
}

/** Local/dev unlock when no OPS_DASHBOARD_KEY is set. */
export function opsDevBypassAllowed() {
  return !opsAuthConfigured() && process.env.NODE_ENV !== "production";
}

export function verifyOpsKey(candidate: string) {
  const expected = expectedKey();
  if (!expected) return opsDevBypassAllowed();
  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function signSession(key: string) {
  const secret = expectedKey() || "shelfseo-ops-dev";
  return createHmac("sha256", secret).update(`ops:${key || "dev"}`).digest("hex");
}

export function attachOpsSession(response: NextResponse, key: string) {
  const secure =
    process.env.NODE_ENV === "production" ||
    process.env.VERCEL_ENV === "production" ||
    process.env.VERCEL === "1";
  response.cookies.set({
    name: OPS_COOKIE,
    value: signSession(key),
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

export async function readOpsSessionOk() {
  const jar = await cookies();
  const token = jar.get(OPS_COOKIE)?.value || "";
  if (!token) return opsDevBypassAllowed();
  const expected = signSession(expectedKey() || "dev");
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function refuseOpsUnauthorized() {
  return NextResponse.json(
    { error: "Ops dashboard unlock required.", code: "OPS_UNAUTHORIZED" },
    { status: 401 },
  );
}
