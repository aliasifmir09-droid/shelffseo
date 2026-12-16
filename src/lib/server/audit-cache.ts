const auditCache = new Map<string, { expiresAt: number; payload: unknown }>();

export function getCachedAudit<T>(key: string): T | null {
  const cached = auditCache.get(key);
  if (!cached || cached.expiresAt <= Date.now()) return null;
  return cached.payload as T;
}

export function setCachedAudit(key: string, payload: unknown, ttlMs = 24 * 60 * 60 * 1000) {
  auditCache.set(key, { expiresAt: Date.now() + ttlMs, payload });
}
