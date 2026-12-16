import { buildSampleAudit } from "@/lib/fixtures/audit-sample";
import type { AuditResult } from "@/lib/audit/types";

/**
 * Phase-1 audit runner. Uses sample SERP/GEO payloads by default.
 * When DATAFORSEO_LOGIN + DATAFORSEO_PASSWORD are set, a live client can
 * replace the sample source — until then we keep the end-to-end loop offline.
 */
export async function runAudit(input?: {
  productSlug?: string;
}): Promise<AuditResult> {
  const hasLiveKeys =
    Boolean(process.env.DATAFORSEO_LOGIN) &&
    Boolean(process.env.DATAFORSEO_PASSWORD);

  // Live DataForSEO wiring lands with spend caps + caching (Week 4).
  // For Day-1 proof we always return the grounded sample audit.
  void hasLiveKeys;
  void input;

  return buildSampleAudit({
    id: `audit_${Date.now().toString(36)}`,
    createdAt: new Date().toISOString(),
  });
}
