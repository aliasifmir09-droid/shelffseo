import { sql } from "@/lib/db";

/**
 * Shared rate limit stored in the database so every server instance
 * counts the same bucket. Falls back to this process only if the
 * database check itself fails.
 */
const ipHits = new Map<string, { count: number; resetAt: number }>();

const MAX_TRACKED_IPS = 5_000;

function checkMemoryRateLimit(ip: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();

  if (ipHits.size > MAX_TRACKED_IPS) {
    for (const [key, value] of ipHits) {
      if (value.resetAt < now) ipHits.delete(key);
    }
    if (ipHits.size > MAX_TRACKED_IPS && !ipHits.has(ip)) return false;
  }

  const record = ipHits.get(ip);
  if (!record || record.resetAt < now) {
    ipHits.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (record.count >= maxRequests) return false;
  record.count += 1;
  return true;
}

export async function checkRateLimit(
  ip: string,
  maxRequests = 5,
  windowMs = 60 * 60 * 1000,
): Promise<boolean> {
  const resetAt = new Date(Date.now() + windowMs).toISOString();
  try {
    const rows = await sql<{ hits: number }>(
      `insert into rate_limits (bucket, hits, reset_at)
       values ($1, 1, $2::timestamptz)
       on conflict (bucket) do update set
         hits = case
           when rate_limits.reset_at <= now() then 1
           else rate_limits.hits + 1
         end,
         reset_at = case
           when rate_limits.reset_at <= now() then excluded.reset_at
           else rate_limits.reset_at
         end
       returning hits`,
      [ip, resetAt],
    );
    return (rows[0]?.hits ?? maxRequests + 1) <= maxRequests;
  } catch (error) {
    console.error("[rate-limit]", error instanceof Error ? error.message : error);
    return checkMemoryRateLimit(ip, maxRequests, windowMs);
  }
}

/** Stricter hourly caps for paid-vendor routes. */
export const VENDOR_RATE = {
  freeUrl: { max: 3, windowMs: 60 * 60 * 1000 },
  liveEvidence: { max: 4, windowMs: 60 * 60 * 1000 },
  agentReady: { max: 4, windowMs: 60 * 60 * 1000 },
  aiFeed: { max: 4, windowMs: 60 * 60 * 1000 },
  agentRun: { max: 10, windowMs: 60 * 60 * 1000 },
  rankdiff: { max: 3, windowMs: 60 * 60 * 1000 },
  leads: { max: 6, windowMs: 60 * 60 * 1000 },
  audit: { max: 20, windowMs: 60 * 60 * 1000 },
} as const;
