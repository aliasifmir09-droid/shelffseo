import { patchesForFailedChecks } from "@/lib/agent-ready/patches";
import { sampleUcpManifestScan } from "@/lib/agent-ready/ucp-manifest";
import type {
  AgentReadinessCheck,
  AgentReadinessReport,
  AgentCheckStatus,
} from "@/lib/agent-ready/types";
import { agentReadinessChecklist } from "@/lib/agent-ready/checklist";
import { meridianTrailShoe } from "@/lib/fixtures/storefront-product";

function isValidHttpUrl(raw: string): URL | null {
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    if (!u.hostname.includes(".")) return null;
    return u;
  } catch {
    return null;
  }
}

function scoreFromChecks(checks: AgentReadinessCheck[]): number {
  let score = 100;
  for (const c of checks) {
    if (c.status === "pass") continue;
    const weight =
      c.severity === "critical"
        ? 18
        : c.severity === "high"
          ? 10
          : c.severity === "medium"
            ? 5
            : 2;
    if (c.status === "fail") score -= weight;
    else if (c.status === "warn") score -= Math.round(weight / 2);
  }
  return Math.max(0, Math.min(100, score));
}

function agentCanBuy(checks: AgentReadinessCheck[]): boolean {
  return !checks.some(
    (c) =>
      (c.severity === "critical" || c.severity === "high") && c.status === "fail",
  );
}

function buildCheck(
  id: string,
  status: AgentCheckStatus,
  summary: string,
  evidence: string,
  recommendedFixOverride?: string,
): AgentReadinessCheck {
  const item = agentReadinessChecklist.find((c) => c.id === id);
  if (!item) throw new Error(`Unknown checklist id: ${id}`);
  return {
    id: item.id,
    pillar: item.pillar,
    status,
    severity: item.severity,
    summary,
    evidence,
    recommendedFix: recommendedFixOverride ?? item.recommendedFix,
  };
}

/**
 * Demo Agent Readiness scan — never fetches the visitor URL (SSRF-safe).
 * UCP /.well-known structural checks run in sample mode via scanUcpManifest.
 */
export function scanAgentReadyDemo(rawUrl: string): AgentReadinessReport {
  const parsed = isValidHttpUrl(rawUrl);
  const url = parsed?.toString() || rawUrl.trim();
  const hostname = parsed?.hostname || "";
  const path = (parsed?.pathname || "").toLowerCase();
  const isPdp = path.includes("/product") || path.includes("/p/");
  const looksNorthline =
    hostname.includes("northline") ||
    hostname.includes("example") ||
    url.includes(meridianTrailShoe.slug) ||
    url.includes("meridian-trail");

  const ucpScan = sampleUcpManifestScan(url);

  const otherChecks: AgentReadinessCheck[] = [
    buildCheck(
      "acp_handlers",
      "fail",
      "No Agentic Commerce Protocol payment/checkout handlers declared.",
      "ACP handlers absent from discovery profile (sample heuristic).",
    ),
    buildCheck(
      "agent_bot_access",
      looksNorthline ? "fail" : "pass",
      looksNorthline
        ? "Bot challenge likely blocks verified shopping agents before cart."
        : "Public product HTML assumed reachable without blocking agent crawlers.",
      looksNorthline
        ? "Sample middleware challenges bot UAs on product/cart paths."
        : "Demo mode — HTTP 200 assumed for public PDP HTML (no direct fetch).",
      looksNorthline ? undefined : "No change required.",
    ),
    buildCheck(
      "shipping_terms",
      looksNorthline ? "warn" : "fail",
      looksNorthline
        ? `Shipping estimate "${meridianTrailShoe.shippingEstimate}" exists on props but OfferShippingDetails markup is incomplete.`
        : "Shipping terms buried in footer/checkout copy — agents cannot quote exact windows.",
      looksNorthline
        ? `Bound prop: product.shippingEstimate = "${meridianTrailShoe.shippingEstimate}"`
        : "Evidence: demo heuristic — no OfferShippingDetails JSON-LD.",
    ),
    buildCheck(
      "return_policy",
      "fail",
      "Return window not declared — agents must not guess return days.",
      "Found product.name and product.price in props; missing verified returnPolicy / returnWindowDays prop.",
    ),
    buildCheck(
      "product_json_ld_grounding",
      isPdp || looksNorthline ? "warn" : "fail",
      "Product JSON-LD omits shipping/return terms and SKU binding.",
      looksNorthline
        ? `Found product.name and product.price in props (sku=${meridianTrailShoe.sku}); missing verified returnPolicy prop.`
        : "Demo: Product/Offer schema incomplete on commerce templates.",
    ),
    buildCheck(
      "catalog_prop_alignment",
      looksNorthline ? "pass" : "warn",
      looksNorthline
        ? "Visible Meridian sample props are consistent ground-truth — schema must bind to the same fields."
        : "Cannot fully compare schema vs visible props without a live page parse.",
      looksNorthline
        ? `sku=${meridianTrailShoe.sku} price=${meridianTrailShoe.price} ${meridianTrailShoe.currency} availability=${meridianTrailShoe.availability}`
        : "Evidence: demo — alignment unknown until live On-Page parse.",
      looksNorthline ? "No change required." : undefined,
    ),
    buildCheck(
      "checkout_discoverable",
      "warn",
      "Cart/checkout paths not declared in a UCP profile.",
      "Confirm production REST/MCP/A2A base URL before enabling live checkout.",
    ),
  ];

  // Prefer UCP structural checks for protocol/payments; drop duplicates from otherChecks.
  const checks: AgentReadinessCheck[] = [
    ...ucpScan.checks,
    ...otherChecks.filter(
      (c) =>
        c.id !== "payment_handlers" &&
        c.id !== "ucp_manifest" &&
        !ucpScan.checks.some((u) => u.id === c.id),
    ),
  ];

  const failedIds = checks
    .filter((c) => c.status === "fail" || c.status === "warn")
    .map((c) => c.id);

  const patches = patchesForFailedChecks(failedIds);
  // Ensure UCP structural patch (with null endpoints/keys) is first when gaps exist.
  if (ucpScan.gaps.length > 0) {
    const withoutUcp = patches.filter(
      (p) => p.filePath !== "public/.well-known/ucp",
    );
    patches.splice(0, patches.length, ucpScan.patch, ...withoutUcp);
  }

  return {
    url,
    mode: "demo",
    agentReadinessScore: scoreFromChecks(checks),
    protocolTargets: ["UCP", "ACP"],
    agentCanBuy: agentCanBuy(checks),
    checks,
    patches,
  };
}

/** Overlay live On-Page micromarkup evidence onto a demo report. */
export function applyLiveMicromarkup(
  report: AgentReadinessReport,
  hasMicromarkup: boolean | null,
): AgentReadinessReport {
  if (hasMicromarkup === null) return report;

  const checks = report.checks.map((c) => {
    if (c.id !== "product_json_ld_grounding") return c;
    if (hasMicromarkup) {
      return {
        ...c,
        status: "pass" as const,
        severity: "low" as const,
        summary: "Structured data / micromarkup detected on the page.",
        evidence: "DataForSEO checks.has_micromarkup = true",
        recommendedFix: "No change required.",
      };
    }
    return {
      ...c,
      status: "fail" as const,
      severity: "high" as const,
      summary: "Live crawl found no Product JSON-LD / micromarkup.",
      evidence: "DataForSEO checks.has_micromarkup = false",
      recommendedFix:
        "Bind product.sku and product.price from live props; omit unverified returnPolicy or flag TODO.",
    };
  });

  const failedIds = checks
    .filter((c) => c.status === "fail" || c.status === "warn")
    .map((c) => c.id);

  return {
    ...report,
    mode: "live",
    checks,
    patches: patchesForFailedChecks(failedIds),
    agentReadinessScore: scoreFromChecks(checks),
    agentCanBuy: agentCanBuy(checks),
  };
}

export async function scanAgentReady(
  rawUrl: string,
): Promise<AgentReadinessReport> {
  const parsed = isValidHttpUrl(rawUrl);
  if (!parsed) return scanAgentReadyDemo(rawUrl);

  const { isFictionalOrDemoHost } = await import("@/lib/server/safe-origin-fetch");
  if (isFictionalOrDemoHost(parsed.hostname)) {
    return scanAgentReadyDemo(parsed.toString());
  }

  const { scanAgentReadyLive } = await import("@/lib/agent-ready/scan-live");
  let report = await scanAgentReadyLive(parsed.toString());

  try {
    const { hasDataForSeoSecrets, fetchOnPageInstant } = await import(
      "@/lib/server/dataforseo"
    );
    if (!hasDataForSeoSecrets()) return report;

    const live = await fetchOnPageInstant(parsed.toString());
    const hasMarkup = Boolean(live.item.checks?.has_micromarkup);
    report = applyLiveMicromarkup(report, hasMarkup);
  } catch {
    return report;
  }

  return report;
}
