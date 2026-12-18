/**
 * Best-effort per-instance limiter with fail-closed flood behavior.
 * Shared Redis (e.g. Upstash) can replace this later for multi-instance caps.
 */
const ipHits = new Map<string, { count: number; resetAt: number }>();

const MAX_TRACKED_IPS = 5_000;

export function checkRateLimit(
  ip: string,
  maxRequests = 5,
  windowMs = 60 * 60 * 1000,
): boolean {
  const now = Date.now();

  if (ipHits.size > MAX_TRACKED_IPS) {
    for (const [key, value] of ipHits) {
      if (value.resetAt < now) ipHits.delete(key);
    }
    if (ipHits.size > MAX_TRACKED_IPS) {
      // Under flood, fail closed for new IPs rather than grow unbounded.
      if (!ipHits.has(ip)) return false;
    }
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
