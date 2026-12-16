/**
 * Best-effort per-instance limiter.
 * Hosted multi-instance traffic needs a shared store (e.g. Upstash Redis);
 * until then we also refuse unpaid live vendor calls when secrets are unset
 * and keep depth/caps tight in DataForSEO + OpenRouter helpers.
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
