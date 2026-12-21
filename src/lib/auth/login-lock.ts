import { sql } from "@/lib/db";

export const LOGIN_LOCK_AFTER = 5;
export const LOGIN_IP_LOCK_AFTER = 10;
export const LOGIN_LOCK_MS = 30 * 60 * 1000;

type LockRow = {
  failures: number;
  locked_until: string | Date | null;
};

function lockedUntilMs(value: string | Date | null) {
  if (!value) return 0;
  return new Date(value).getTime();
}

export function loginLockError(lockedUntil: number) {
  const minutes = Math.max(1, Math.ceil((lockedUntil - Date.now()) / 60000));
  return `Too many wrong login tries. This login is blocked for ${minutes} more minute${minutes === 1 ? "" : "s"}.`;
}

async function readLock(scope: string, key: string) {
  const rows = await sql<LockRow>(
    `select failures, locked_until from login_locks where scope = $1 and lock_key = $2`,
    [scope, key],
  );
  return rows[0] || null;
}

export async function readLoginLock(scope: string, key: string) {
  const row = await readLock(scope, key);
  if (!row) return null;
  const until = lockedUntilMs(row.locked_until);
  if (until > Date.now()) return until;
  return null;
}

export async function assertLoginOpen(checks: Array<{ scope: string; key: string }>) {
  for (const check of checks) {
    if (!check.key) continue;
    const until = await readLoginLock(check.scope, check.key);
    if (until) return { locked: true as const, error: loginLockError(until), until };
  }
  return { locked: false as const };
}

export async function recordLoginFailure(
  scope: string,
  key: string,
  maxFailures = LOGIN_LOCK_AFTER,
) {
  if (!key) return null;
  const rows = await sql<LockRow>(
    `insert into login_locks (scope, lock_key, failures, locked_until, updated_at)
     values (
       $1,
       $2,
       1,
       case when 1 >= $3 then now() + ($4::text || ' milliseconds')::interval else null end,
       now()
     )
     on conflict (scope, lock_key) do update set
       failures = case
         when login_locks.locked_until is not null and login_locks.locked_until <= now() then 1
         else login_locks.failures + 1
       end,
       locked_until = case
         when (
           case
             when login_locks.locked_until is not null and login_locks.locked_until <= now() then 1
             else login_locks.failures + 1
           end
         ) >= $3 then now() + ($4::text || ' milliseconds')::interval
         else null
       end,
       updated_at = now()
     returning failures, locked_until`,
    [scope, key, maxFailures, String(LOGIN_LOCK_MS)],
  );
  const until = lockedUntilMs(rows[0]?.locked_until ?? null);
  return until > Date.now() ? until : null;
}

export async function clearLoginFailures(scope: string, key: string) {
  if (!key) return;
  await sql(`delete from login_locks where scope = $1 and lock_key = $2`, [scope, key]);
}

export async function recordLoginFailures(
  checks: Array<{ scope: string; key: string; maxFailures?: number }>,
) {
  let lockedUntil: number | null = null;
  for (const check of checks) {
    const until = await recordLoginFailure(check.scope, check.key, check.maxFailures);
    if (until) lockedUntil = until;
  }
  return lockedUntil;
}
