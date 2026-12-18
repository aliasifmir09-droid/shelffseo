import { createHash, randomUUID } from "node:crypto";
import { sql } from "@/lib/db";
import { normalizeEmail } from "@/lib/auth/customer";

export const FREE_CHECK_LOCK_DAYS = 30;
const LOCK_MS = FREE_CHECK_LOCK_DAYS * 24 * 60 * 60 * 1000;

function hashIp(ip: string) {
  return createHash("sha256").update(`free-check:${ip}`).digest("hex");
}

export async function isFreeCheckLocked(input: {
  email?: string;
  ip?: string;
}): Promise<{ locked: boolean; until: string | null }> {
  const email = input.email ? normalizeEmail(input.email) : "";
  const ipHash = input.ip ? hashIp(input.ip) : "";
  if (!email && !ipHash) return { locked: false, until: null };

  try {
    const rows = await sql<{ locked_until: string | Date }>(
      `select locked_until from free_check_locks
       where locked_until > now()
         and (
           ($1 <> '' and lower(email) = lower($1))
           or ($2 <> '' and ip_hash = $2)
         )
       order by locked_until desc
       limit 1`,
      [email, ipHash],
    );
    const row = rows[0];
    if (!row) return { locked: false, until: null };
    const until =
      row.locked_until instanceof Date
        ? row.locked_until.toISOString()
        : new Date(row.locked_until).toISOString();
    return { locked: true, until };
  } catch {
    // Store unavailable — fall back to cookie/IP memory quota only.
    return { locked: false, until: null };
  }
}

export async function lockFreeCheck(input: {
  email?: string;
  ip?: string;
  hostname?: string;
}) {
  const email = input.email ? normalizeEmail(input.email) : "";
  const ipHash = input.ip ? hashIp(input.ip) : "";
  if (!email && !ipHash) return;

  const until = new Date(Date.now() + LOCK_MS).toISOString();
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
