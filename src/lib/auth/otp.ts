import { createHmac, randomInt, randomUUID, timingSafeEqual } from "node:crypto";
import { sql } from "@/lib/db";
import { normalizeEmail } from "@/lib/auth/customer";

const OTP_TTL_MS = 1000 * 60 * 10;
const OTP_RESEND_MS = 1000 * 30;
const OTP_MAX_ATTEMPTS = 5;

function otpSecret() {
  return (
    process.env.OTP_PEPPER?.trim() ||
    process.env.OPS_DASHBOARD_KEY?.trim() ||
    process.env.DATABASE_URL?.trim() ||
    "local-dev-otp"
  );
}

function hashCode(email: string, code: string) {
  return createHmac("sha256", otpSecret())
    .update(`${normalizeEmail(email)}:${code}`)
    .digest("hex");
}

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function createOtpCode() {
  return String(randomInt(0, 1_000_000)).padStart(6, "0");
}

export async function issueLoginOtp(email: string) {
  const normalized = normalizeEmail(email);
  const recent = await sql<{ created_at: string | Date }>(
    `select created_at
     from customer_login_otps
     where email = $1
     order by created_at desc
     limit 1`,
    [normalized],
  );
  const last = recent[0];
  if (last && Date.now() - new Date(last.created_at).getTime() < OTP_RESEND_MS) {
    const waitMs =
      OTP_RESEND_MS - (Date.now() - new Date(last.created_at).getTime());
    return { ok: false as const, retryAfter: Math.ceil(waitMs / 1000) };
  }

  await sql(
    `update customer_login_otps
     set used_at = now()
     where email = $1 and used_at is null`,
    [normalized],
  );

  const code = createOtpCode();
  const id = `otp_${randomUUID().replace(/-/g, "").slice(0, 16)}`;
  const expires = new Date(Date.now() + OTP_TTL_MS);
  await sql(
    `insert into customer_login_otps (id, email, code_hash, expires_at)
     values ($1, $2, $3, $4)`,
    [id, normalized, hashCode(normalized, code), expires.toISOString()],
  );
  return {
    ok: true as const,
    code,
    expiresAt: expires.toISOString(),
    retryAfter: Math.ceil(OTP_RESEND_MS / 1000),
  };
}

export async function consumeLoginOtp(email: string, code: string) {
  const normalized = normalizeEmail(email);
  const clean = code.replace(/\D/g, "");
  if (clean.length !== 6) return { ok: false as const, error: "Enter the 6-digit code." };

  const rows = await sql<{
    id: string;
    code_hash: string;
    expires_at: string | Date;
    attempts: number;
    used_at: string | Date | null;
  }>(
    `select id, code_hash, expires_at, attempts, used_at
     from customer_login_otps
     where email = $1
     order by created_at desc
     limit 1`,
    [normalized],
  );
  const row = rows[0];
  if (!row || row.used_at) {
    return { ok: false as const, error: "That code isn't right." };
  }
  if (new Date(row.expires_at).getTime() < Date.now()) {
    return { ok: false as const, error: "That code expired. Send a new one." };
  }
  if (row.attempts >= OTP_MAX_ATTEMPTS) {
    await sql(`update customer_login_otps set used_at = now() where id = $1`, [
      row.id,
    ]);
    return { ok: false as const, error: "Too many tries. Send a new code." };
  }

  const matches = safeEqual(row.code_hash, hashCode(normalized, clean));
  if (!matches) {
    const attempts = row.attempts + 1;
    await sql(
      `update customer_login_otps
       set attempts = $2::int,
           used_at = case when $2::int >= $3::int then now() else used_at end
       where id = $1`,
      [row.id, attempts, OTP_MAX_ATTEMPTS],
    );
    return {
      ok: false as const,
      error:
        attempts >= OTP_MAX_ATTEMPTS
          ? "Too many tries. Send a new code."
          : "That code isn't right.",
    };
  }

  await sql(`update customer_login_otps set used_at = now() where id = $1`, [
    row.id,
  ]);
  return { ok: true as const, email: normalized };
}

export async function isFirstTimeEmail(email: string) {
  const normalized = normalizeEmail(email);
  const accounts = await sql<{ id: string }>(
    `select id from customer_accounts where email = $1 limit 1`,
    [normalized],
  );
  if (accounts[0]) return false;
  const sessions = await sql<{ id: string }>(
    `select id from customer_sessions where email = $1 limit 1`,
    [normalized],
  );
  return !sessions[0];
}
