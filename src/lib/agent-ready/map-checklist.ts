import type { ReadinessFinding } from "@/components/agent-ready/merchant-readiness-view";
import type { ReadinessCheckItem } from "@/components/agent-ready/pre-ucp-checklist";
import { merchantCopyFor } from "@/lib/agent-ready/merchant-copy";
import type {
  AgentCheckPillar,
  AgentReadinessCheck,
  AgentReadinessReport,
  AgentReadyPatch,
} from "@/lib/agent-ready/types";

const PILLAR_TO_CATEGORY: Record<
  AgentCheckPillar,
  ReadinessCheckItem["category"]
> = {
  protocol_discovery: "protocol",
  bot_access: "access",
  payments: "payments",
  policies: "policies",
  catalog_schema: "catalog",
  checkout: "checkout",
};

const CHECK_TO_PATCH: Record<string, string> = {
  ucp_manifest: "public/.well-known/ucp",
  ucp_version: "public/.well-known/ucp",
  ucp_services: "public/.well-known/ucp",
  ucp_capabilities: "public/.well-known/ucp",
  ucp_signing_keys: "public/.well-known/ucp",
  acp_handlers: "public/.well-known/ucp",
  payment_handlers: "public/.well-known/ucp",
  checkout_discoverable: "public/.well-known/ucp",
  product_json_ld_grounding: "app/products/[slug]/page.tsx",
  catalog_prop_alignment: "app/products/[slug]/page.tsx",
  shipping_terms: "app/policies/shipping/page.tsx",
  return_policy: "app/policies/shipping/page.tsx",
  agent_bot_access: "middleware.ts",
};

function severityForUi(
  severity: AgentReadinessCheck["severity"],
): ReadinessCheckItem["severity"] {
  if (severity === "critical") return "high";
  return severity;
}

function patchIdFor(check: AgentReadinessCheck): string | null {
  if (check.status === "pass") return null;
  return CHECK_TO_PATCH[check.id] ?? null;
}

export function toReadinessCheckItems(
  checks: AgentReadinessCheck[],
): ReadinessCheckItem[] {
  return checks.map((c) => ({
    id: c.id,
    category: PILLAR_TO_CATEGORY[c.pillar] ?? "protocol",
    status: c.status,
    severity: severityForUi(c.severity),
    detail: c.summary,
    evidence: c.evidence,
    remediation: c.recommendedFix,
    patchId: patchIdFor(c),
  }));
}

/** Merchant no-code findings — plain English + collapsible tech notes. */
export function toReadinessFindings(
  checks: AgentReadinessCheck[],
): ReadinessFinding[] {
  return checks.map((c) => {
    const copy = merchantCopyFor(c.id);
    return {
      id: c.id,
      category: PILLAR_TO_CATEGORY[c.pillar] ?? "protocol",
      status: c.status,
      severity: severityForUi(c.severity),
      plainTitle: copy.plainTitle,
      plainExplanation: copy.plainExplanation,
      merchantAction: copy.merchantAction,
      technicalEvidence: c.evidence,
      technicalFix: c.recommendedFix,
      patchId: patchIdFor(c),
    };
  });
}

export function reportToChecklistProps(report: AgentReadinessReport) {
  return {
    url: report.url,
    score: report.agentReadinessScore,
    agentCanBuy: report.agentCanBuy,
    checks: toReadinessCheckItems(report.checks),
    findings: toReadinessFindings(report.checks),
    patches: report.patches,
  };
}

export function findPatchById(
  patches: AgentReadyPatch[],
  patchId: string,
): AgentReadyPatch | undefined {
  return patches.find((p) => p.filePath === patchId);
}
