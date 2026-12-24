import { createHash, randomUUID } from "node:crypto";
import { sql } from "@/lib/db";
import { normalizeEmail } from "@/lib/auth/customer";
import { hasFullPackageAccess } from "@/lib/auth/package-access";

export const FREE_CHECK_LOCK_DAYS = 30;
const ONE_TIME_UNTIL = "9999-12-31T00:00:00.000Z";

function hashIp(ip: string) {
  return createHash("sha256").update(`free-check:${ip}`).digest("hex");
}

export async function isFreeCheckLocked(input: {
  email?: string;
  ip?: string;
}): Promise<{ locked: boolean; until: string | null; hostname: string | null }> {
  const email = input.email ? normalizeEmail(input.email) : "";
  const ipHash = input.ip ? hashIp(input.ip) : "";
  if (email && hasFullPackageAccess(email)) {
    return { locked: false, until: null, hostname: null };
  }
  if (!email && !ipHash) return { locked: false, until: null, hostname: null };

  try {
    const rows = email
      ? await sql<{ locked_until: string | Date; hostname: string | null }>(
          `select locked_until, hostname from free_check_locks
           where lower(email) = lower($1)
           order by locked_until desc
           limit 1`,
          [email],
        )
      : await sql<{ locked_until: string | Date; hostname: string | null }>(
          `select locked_until, hostname from free_check_locks
           where locked_until > now()
             and ip_hash = $1
           order by locked_until desc
           limit 1`,
          [ipHash],
        );
    const row = rows[0];
    if (!row) return { locked: false, until: null, hostname: null };
    const until =
      row.locked_until instanceof Date
        ? row.locked_until.toISOString()
        : new Date(row.locked_until).toISOString();
    return { locked: true, until, hostname: row.hostname || null };
  } catch {
    // Store unavailable — fall back to the signed-in email check only.
    return { locked: false, until: null, hostname: null };
  }
}

export async function lockFreeCheck(input: {
  email?: string;
  ip?: string;
  hostname?: string;
}) {
  const email = input.email ? normalizeEmail(input.email) : "";
  const ipHash = input.ip ? hashIp(input.ip) : "";
  if (email && hasFullPackageAccess(email)) return;
  if (!email && !ipHash) return;

  const until = ONE_TIME_UNTIL;
  try {
    await sql(
      `insert into free_check_locks (id, email, ip_hash, hostname, locked_until)
       values ($1, $2, $3, $4, $5)`,
      [
        `lock_${randomUUID().replace(/-/g, "").slice(0, 16)}`,
        email,
        ipHash,
        input.hostname || "",
        until,
      ],
    );
  } catch (error) {
    console.error(
      "[free-check-lock]",
      error instanceof Error ? error.message : error,
    );
  }
}
