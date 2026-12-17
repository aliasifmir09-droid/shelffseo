import type { ScanIssueItem } from "@/components/url-test/scan-results-panel";
import { merchantCopyFor } from "@/lib/agent-ready/merchant-copy";
import type { AgentReadinessReport } from "@/lib/agent-ready/types";
import type { UrlTestResult } from "@/lib/url-test/analyze";

const RANKING_IMPACT: Record<string, string> = {
  ucp_manifest:
    "AI shopping surfaces and agentic search can’t discover your store cleanly, so products get skipped.",
  ucp_version:
    "Agents may refuse or mis-negotiate checkout if they can’t tell which protocol rules you support.",
  ucp_services:
    "Without declared shopping endpoints, agents can’t continue from product view to cart/checkout.",
  ucp_capabilities:
    "Ambiguous cart vs checkout capabilities lower trust for AI buyers and assistants.",
  ucp_signing_keys:
    "Unverified merchant identity reduces agent willingness to complete purchases.",
  acp_handlers:
    "Missing agentic payment/checkout handlers block AI-assisted conversions.",
  payment_handlers:
    "Payment methods agents can’t see won’t be offered in AI shopping flows.",
  agent_bot_access:
    "If verified AI crawlers are blocked, your products never enter AI search or shopping indexes.",
  shipping_terms:
    "Unclear shipping windows hurt rich results and stop agents from quoting accurate delivery.",
  return_policy:
    "Missing return windows keep MerchantReturnPolicy out of search and agent quotes.",
  product_json_ld_grounding:
    "Incomplete Product/Offer schema weakens Google Shopping eligibility and AI product citations.",
  catalog_prop_alignment:
    "Contradictory schema vs on-page facts can suppress rich results and trust signals.",
  checkout_discoverable:
    "Hidden cart/checkout paths stop agents mid-purchase even when products look available.",
  schema:
    "Missing or weak structured data limits product rich results and AI answer citations.",
  title:
    "Weak titles reduce click-through from organic and shopping-style results.",
  geo: "Thin specs and schema make it harder for AI Overviews to cite your brand.",
  "no-schema":
    "No JSON-LD means search engines and agents guess—or skip—your product facts.",
};

const FIX_PREVIEW: Record<string, string> = {
  ucp_manifest: "Add a store discovery profile agents can read…",
  ucp_version: "Set a supported UCP version in your store profile…",
  ucp_services: "Declare shopping transports from your real store config…",
  ucp_capabilities: "Spell out cart handoff vs native checkout…",
  ucp_signing_keys: "Publish public verification keys when ready…",
  acp_handlers: "Connect real agentic payment handlers…",
  payment_handlers: "List real PSP handler IDs (never invent)…",
  agent_bot_access: "Allowlist verified shopping agents on key paths…",
  shipping_terms: "Publish clear shipping windows in agent-readable markup…",
  return_policy: "Add your official return window to policy settings…",
  product_json_ld_grounding: "Bind Product schema to live catalog fields…",
  catalog_prop_alignment: "Keep schema locked to on-page props…",
  checkout_discoverable: "Advertise cart/checkout paths in your UCP profile…",
  schema: "Ship Product + Offer JSON-LD from live props…",
  title: "Rewrite title with keyword + real product name…",
  geo: "Add citation-ready specs bound to real attributes…",
  "no-schema": "Add Product structured data from catalog props…",
};

function rankingImpactFor(id: string): string {
  return (
    RANKING_IMPACT[id] ||
    "This gap can reduce visibility in search, shopping packs, or AI shopping assistants."
  );
}

function previewFor(id: string): string {
  return FIX_PREVIEW[id] || "Unlock the guided AI fix for this issue…";
}

export type ReportSeverity = "error" | "warning" | "notice";

function toReportSeverity(
  severity: "critical" | "high" | "medium" | "low" | string,
  status?: string,
): ReportSeverity {
  if (status === "warn") return "warning";
  if (severity === "critical" || severity === "high") return "error";
  if (severity === "medium") return "warning";
  return "notice";
}

/** Build free-vs-subscribe scan issues from agent readiness (+ optional SEO). */
export function mapScanIssues(input: {
  agentReady?: AgentReadinessReport | null;
  urlTest?: UrlTestResult | null;
}): ScanIssueItem[] {
  const issues: ScanIssueItem[] = [];

  if (input.agentReady) {
    for (const check of input.agentReady.checks) {
      if (check.status === "pass") continue;
      const copy = merchantCopyFor(check.id);
      issues.push({
        id: check.id,
        title: copy.plainTitle,
        rankingImpact: rankingImpactFor(check.id),
        freeSummary: copy.plainExplanation,
        aiFixPreview: previewFor(check.id),
        unlockedFixText: copy.merchantAction,
        unlockedDevNote: `${check.recommendedFix} Evidence: ${check.evidence}`,
        severity: toReportSeverity(check.severity, check.status),
      });
    }
  }

  if (input.urlTest) {
    for (const issue of input.urlTest.issues) {
      if (issue.severity === "pass") continue;
      if (issues.some((i) => i.id === issue.id)) continue;
      // Skip overlaps that agent readiness already covers more clearly.
      if (
        issue.id === "schema" ||
        issue.id === "no-schema" ||
        issue.id === "geo"
      ) {
        if (issues.some((i) => i.id.startsWith("product_json") || i.id === "ucp_manifest")) {
          continue;
        }
      }
      issues.push({
        id: issue.id,
        title: issue.title,
        rankingImpact: rankingImpactFor(issue.id),
        freeSummary: issue.detail,
        aiFixPreview: previewFor(issue.id),
        unlockedFixText: `Follow ShelfSEO’s guided fix for “${issue.title}” using live product props only—never invent price, SKU, or inventory.`,
        unlockedDevNote: `SEO/GEO issue ${issue.id} (${issue.severity}). Open ShelfSEO workspace patches after subscribe.`,
        severity: toReportSeverity(issue.severity),
      });
    }
  }

  return issues;
}

export function combinedScanScore(input: {
  agentReady?: AgentReadinessReport | null;
  urlTest?: UrlTestResult | null;
}): number {
  if (input.agentReady && input.urlTest) {
    return Math.round(
      (input.agentReady.agentReadinessScore + input.urlTest.score) / 2,
    );
  }
  return (
    input.agentReady?.agentReadinessScore ??
    input.urlTest?.score ??
    0
  );
}
