import { patchesForFailedChecks } from "@/lib/agent-ready/patches";
import {
  scanUcpManifest,
  type UcpProfileCandidate,
} from "@/lib/agent-ready/ucp-manifest";
import type {
  AgentCheckStatus,
  AgentReadinessCheck,
  AgentReadinessReport,
} from "@/lib/agent-ready/types";
import { agentReadinessChecklist } from "@/lib/agent-ready/checklist";
import {
  safeOriginPathFetch,
  safeSameHostFetch,
} from "@/lib/server/safe-origin-fetch";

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

function visibleText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function collectJsonLd(html: string): unknown[] {
  const blocks: unknown[] = [];
  const re =
    /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(html))) {
    try {
      blocks.push(JSON.parse(match[1] || ""));
    } catch {
      // Ignore broken JSON-LD; the page check reports absence separately.
    }
  }
  return blocks;
}

function walkNodes(value: unknown, into: Record<string, unknown>[]) {
  if (!value) return;
  if (Array.isArray(value)) {
    for (const item of value) walkNodes(item, into);
    return;
  }
  if (typeof value !== "object") return;
  const node = value as Record<string, unknown>;
  into.push(node);
  if (node["@graph"]) walkNodes(node["@graph"], into);
}

function typeNames(node: Record<string, unknown>): string[] {
  const raw = node["@type"];
  if (typeof raw === "string") return [raw];
  if (Array.isArray(raw)) return raw.filter((item) => typeof item === "string");
  return [];
}

function hasType(nodes: Record<string, unknown>[], name: string): boolean {
  return nodes.some((node) =>
    typeNames(node).some((type) => type.toLowerCase() === name.toLowerCase()),
  );
}

function firstString(node: Record<string, unknown> | undefined, key: string) {
  const value = node?.[key];
  return typeof value === "string" && value.trim() ? value.trim() : "";
}

function robotsBlocksAi(robots: string): string[] {
  const blocked: string[] = [];
  const agents = ["gptbot", "claudebot", "perplexitybot", "google-extended", "chatgpt-user"];
  const lines = robots.split(/\r?\n/);
  let current: string[] = [];
  const flush = () => {
    if (!current.length) return;
    const applies = current.some((agent) => agent === "*" || agents.includes(agent));
    if (!applies) return;
    blocked.push(...current.filter((agent) => agent === "*" || agents.includes(agent)));
  };
  let sawDisallowRoot = false;
  for (const raw of lines) {
    const line = raw.replace(/#.*$/, "").trim();
    if (!line) continue;
    const [key, ...rest] = line.split(":");
    const value = rest.join(":").trim().toLowerCase();
    if (key.toLowerCase() === "user-agent") {
      if (sawDisallowRoot) flush();
      current = [value];
      sawDisallowRoot = false;
      continue;
    }
    if (key.toLowerCase() === "disallow" && (value === "/" || value === "/*")) {
      sawDisallowRoot = true;
    }
  }
  if (sawDisallowRoot) flush();
  return [...new Set(blocked)];
}

function softenNonCommerce(checks: AgentReadinessCheck[]): AgentReadinessCheck[] {
  const commerceIds = new Set([
    "ucp_manifest",
    "ucp_version",
    "ucp_services",
    "ucp_capabilities",
    "ucp_signing_keys",
    "payment_handlers",
    "acp_handlers",
    "shipping_terms",
    "return_policy",
    "product_json_ld_grounding",
    "catalog_prop_alignment",
    "checkout_discoverable",
  ]);
  return checks.map((check) => {
    if (!commerceIds.has(check.id) || check.status === "pass") return check;
    return {
      ...check,
      status: "warn" as const,
      summary: `${check.summary} This page does not look like a product storefront.`,
      recommendedFix:
        "Add shopping markup and policies only if this business sells products online.",
    };
  });
}

export async function scanAgentReadyLive(
  pageUrl: string,
): Promise<AgentReadinessReport> {
  const parsed = new URL(pageUrl);
  let html = "";
  let pageStatus: number | null = null;
  let pageOk = false;

  try {
    const page = await safeSameHostFetch({
      pageUrl: parsed.toString(),
      method: "GET",
      maxBytes: 400_000,
    });
    pageStatus = page.status;
    pageOk = page.ok && page.bodyText.trim().length > 0;
    html = page.bodyText;
  } catch {
    pageOk = false;
  }

  let ucpStatus: number | null = null;
  let profile: UcpProfileCandidate | null = null;
  try {
    const ucp = await safeOriginPathFetch({
      pageUrl: parsed.toString(),
      path: "/.well-known/ucp",
    });
    ucpStatus = ucp.status;
    if (ucp.ok && ucp.bodyText.trim()) {
      try {
        profile = JSON.parse(ucp.bodyText) as UcpProfileCandidate;
      } catch {
        profile = null;
      }
    }
  } catch {
    ucpStatus = null;
  }

  let robotsText = "";
  let robotsOk = false;
  try {
    const robots = await safeOriginPathFetch({
      pageUrl: parsed.toString(),
      path: "/robots.txt",
    });
    robotsOk = robots.ok && robots.bodyText.trim().length > 0;
    robotsText = robots.bodyText;
  } catch {
    robotsOk = false;
  }

  const nodes: Record<string, unknown>[] = [];
  for (const block of collectJsonLd(html)) walkNodes(block, nodes);
  const product = nodes.find((node) =>
    typeNames(node).some((type) => type.toLowerCase() === "product"),
  );
  const hasProduct = Boolean(product);
  const hasShipping = hasType(nodes, "OfferShippingDetails");
  const hasReturn = hasType(nodes, "MerchantReturnPolicy");
  const text = visibleText(html).toLowerCase();
  const productName = firstString(product, "name");
  const productSku = firstString(product, "sku");
  const offers = product?.offers;
  const offerNode = Array.isArray(offers)
    ? (offers[0] as Record<string, unknown> | undefined)
    : offers && typeof offers === "object"
      ? (offers as Record<string, unknown>)
      : undefined;
  const productPrice =
    firstString(offerNode, "price") ||
    (typeof offerNode?.price === "number" ? String(offerNode.price) : "");
  const checkoutLinked = /href=["'][^"']*(cart|checkout|basket)/i.test(html);
  const commerce =
    hasProduct ||
    checkoutLinked ||
    /\/(product|products|shop|store|cart|checkout)\b/i.test(parsed.pathname);

  const ucpScan = scanUcpManifest({
    hostname: parsed.hostname,
    originHint: parsed.origin,
    profile,
    live: true,
    httpStatus: ucpStatus,
  });

  const blockedAgents = robotsOk ? robotsBlocksAi(robotsText) : [];
  const nameOnPage = productName ? text.includes(productName.toLowerCase()) : false;

  const otherChecks: AgentReadinessCheck[] = [
    buildCheck(
      "acp_handlers",
      profile?.ucp?.payment_handlers?.some((handler) => handler.id) ? "pass" : "fail",
      profile?.ucp?.payment_handlers?.some((handler) => handler.id)
        ? "Payment or checkout handlers are declared in the discovery profile."
        : "No checkout payment handlers were declared in /.well-known/ucp.",
      ucpStatus == null
        ? "Could not fetch /.well-known/ucp."
        : `GET /.well-known/ucp HTTP ${ucpStatus}.`,
    ),
    buildCheck(
      "agent_bot_access",
      !pageOk ? "fail" : blockedAgents.length ? "fail" : "pass",
      !pageOk
        ? "The public page could not be fetched for an agent check."
        : blockedAgents.length
          ? "robots.txt blocks agents from the site root."
          : "The public page was fetched and robots.txt does not block the site root for common AI agents.",
      !pageOk
        ? `Page fetch status: ${pageStatus ?? "no response"}.`
        : robotsOk
          ? blockedAgents.length
            ? `Blocked agents: ${blockedAgents.join(", ")}.`
            : `Page HTTP ${pageStatus}. robots.txt fetched.`
          : `Page HTTP ${pageStatus}. robots.txt was not found.`,
      !pageOk || blockedAgents.length ? undefined : "No change required.",
    ),
    buildCheck(
      "shipping_terms",
      hasShipping ? "pass" : "fail",
      hasShipping
        ? "OfferShippingDetails markup is present."
        : "No OfferShippingDetails markup was found on this page.",
      hasShipping
        ? "JSON-LD includes OfferShippingDetails."
        : `Page HTTP ${pageStatus ?? "no response"}. Shipping schema was not present.`,
      hasShipping ? "No change required." : undefined,
    ),
    buildCheck(
      "return_policy",
      hasReturn ? "pass" : "fail",
      hasReturn
        ? "MerchantReturnPolicy markup is present."
        : "No machine-readable return policy was found on this page.",
      hasReturn
        ? "JSON-LD includes MerchantReturnPolicy."
        : `Page HTTP ${pageStatus ?? "no response"}. Return-policy schema was not present.`,
      hasReturn ? "No change required." : undefined,
    ),
    buildCheck(
      "product_json_ld_grounding",
      hasProduct && productName && productPrice ? "pass" : hasProduct ? "warn" : "fail",
      hasProduct && productName && productPrice
        ? "Product JSON-LD includes a name and price."
        : hasProduct
          ? "Product JSON-LD is present but name or price is missing."
          : "No Product JSON-LD was found on this page.",
      hasProduct
        ? `Product name: ${productName || "missing"}. SKU: ${productSku || "missing"}. Price: ${productPrice || "missing"}.`
        : `Page HTTP ${pageStatus ?? "no response"}.`,
      hasProduct && productName && productPrice ? "No change required." : undefined,
    ),
    buildCheck(
      "catalog_prop_alignment",
      !hasProduct ? "warn" : nameOnPage ? "pass" : "fail",
      !hasProduct
        ? "No Product JSON-LD was available to compare with the visible page."
        : nameOnPage
          ? "The Product name in JSON-LD also appears in the visible page text."
          : "The Product name in JSON-LD was not found in the visible page text.",
      !hasProduct
        ? "Alignment needs Product schema and visible product text."
        : `Schema name "${productName}" ${nameOnPage ? "was" : "was not"} found in visible text.`,
      nameOnPage ? "No change required." : undefined,
    ),
    buildCheck(
      "checkout_discoverable",
      checkoutLinked || Boolean(ucpScan.checks.find((c) => c.id === "ucp_services" && c.status === "pass"))
        ? "pass"
        : "fail",
      checkoutLinked
        ? "A cart or checkout link is present on the page."
        : "No cart or checkout link was found on this page.",
      checkoutLinked
        ? "HTML includes a cart, basket, or checkout link."
        : `Page HTTP ${pageStatus ?? "no response"}.`,
      checkoutLinked ? "No change required." : undefined,
    ),
  ];

  let checks: AgentReadinessCheck[] = [
    ...ucpScan.checks,
    ...otherChecks.filter(
      (c) =>
        c.id !== "payment_handlers" &&
        c.id !== "ucp_manifest" &&
        !ucpScan.checks.some((u) => u.id === c.id),
    ),
  ];

  if (!commerce) checks = softenNonCommerce(checks);

  const failedIds = checks
    .filter((c) => c.status === "fail" || c.status === "warn")
    .map((c) => c.id);
  const patches = patchesForFailedChecks(failedIds);
  if (ucpScan.gaps.length > 0 && commerce) {
    const withoutUcp = patches.filter((p) => p.filePath !== "public/.well-known/ucp");
    patches.splice(0, patches.length, ucpScan.patch, ...withoutUcp);
  }

  return {
    url: parsed.toString(),
    mode: "live",
    agentReadinessScore: scoreFromChecks(checks),
    protocolTargets: ["UCP", "ACP"],
    agentCanBuy: commerce ? agentCanBuy(checks) : true,
    checks,
    patches,
  };
}
