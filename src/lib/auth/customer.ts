import { createHash, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export const CUSTOMER_COOKIE = "ss_customer_session";

const LOGIN_TTL_MS = 1000 * 60 * 20;
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 30;

function hashToken(raw: string) {
  return createHash("sha256").update(raw).digest("hex");
}

function secureCookie() {
  return (
    process.env.NODE_ENV === "production" ||
    process.env.VERCEL_ENV === "production" ||
    process.env.VERCEL === "1"
  );
}

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function appOrigin(requestUrl?: string) {
  if (requestUrl) {
    try {
      const u = new URL(requestUrl);
      if (u.hostname === "localhost" || u.hostname === "127.0.0.1") {
        return u.origin;
      }
    } catch {
      /* fall through */
    }
  }
  const configured = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "https://www.shelfseo.com";
}

export async function createLoginToken(email: string, origin?: string) {
  const raw = randomBytes(32).toString("hex");
  const id = `tok_${randomUUID().replace(/-/g, "").slice(0, 16)}`;
  const expires = new Date(Date.now() + LOGIN_TTL_MS);
  await sql(
    `insert into customer_login_tokens (id, email, token_hash, expires_at)
     values ($1, $2, $3, $4)`,
    [id, normalizeEmail(email), hashToken(raw), expires.toISOString()],
  );
  const base = (origin || appOrigin()).replace(/\/$/, "");
  const url = `${base}/api/auth/verify?token=${raw}`;
  return { id, url, expiresAt: expires.toISOString() };
}

export async function consumeLoginToken(rawToken: string) {
  const tokenHash = hashToken(rawToken);
  const rows = await sql<{
    id: string;
    email: string;
    expires_at: string | Date;
    used_at: string | Date | null;
  }>(
    `select id, email, expires_at, used_at
     from customer_login_tokens
     where token_hash = $1
     limit 1`,
    [tokenHash],
  );
  const row = rows[0];
  if (!row || row.used_at) return null;
  if (new Date(row.expires_at).getTime() < Date.now()) return null;

  await sql(
    `update customer_login_tokens set used_at = now() where id = $1`,
    [row.id],
  );
  return normalizeEmail(row.email);
}

export async function createCustomerSession(email: string) {
  const raw = randomBytes(32).toString("hex");
  const id = `ses_${randomUUID().replace(/-/g, "").slice(0, 16)}`;
  const expires = new Date(Date.now() + SESSION_TTL_MS);
  await sql(
    `insert into customer_sessions (id, email, token_hash, expires_at)
     values ($1, $2, $3, $4)`,
    [id, normalizeEmail(email), hashToken(raw), expires.toISOString()],
  );
  return { raw, expires };
}

export function attachCustomerSession(
  response: NextResponse,
  rawToken: string,
  expires: Date,
) {
  response.cookies.set({
    name: CUSTOMER_COOKIE,
    value: rawToken,
    httpOnly: true,
    sameSite: "lax",
    secure: secureCookie(),
    path: "/",
    expires,
  });
  return response;
}

export function clearCustomerSession(response: NextResponse) {
  response.cookies.set({
    name: CUSTOMER_COOKIE,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}

export async function readCustomerSession(): Promise<{ email: string } | null> {
  const jar = await cookies();
  const raw = jar.get(CUSTOMER_COOKIE)?.value || "";
  if (!raw) return null;

  const rows = await sql<{
    email: string;
    expires_at: string | Date;
    token_hash: string;
  }>(
    `select email, expires_at, token_hash
     from customer_sessions
     where token_hash = $1
     limit 1`,
    [hashToken(raw)],
  );
  const row = rows[0];
  if (!row) return null;
  if (new Date(row.expires_at).getTime() < Date.now()) return null;

  const a = Buffer.from(row.token_hash);
  const b = Buffer.from(hashToken(raw));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

  return { email: normalizeEmail(row.email) };
}

export async function destroyCustomerSession() {
  const jar = await cookies();
  const raw = jar.get(CUSTOMER_COOKIE)?.value || "";
  if (!raw) return;
  await sql(`delete from customer_sessions where token_hash = $1`, [
    hashToken(raw),
  ]);
}
