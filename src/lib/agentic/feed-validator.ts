/** Sample Agentic Feed / UCP-ACP catalog attribute audit (no live fetch). */

export type FeedCheckStatus = "pass" | "fail" | "warn" | "todo";

export type FeedAttributeCheck = {
  id: string;
  attribute: string;
  program: "ChatGPT Merchant" | "Perplexity Buy" | "Shopify Agentic" | "UCP/ACP";
  status: FeedCheckStatus;
  evidence: string;
  fix: string;
};

export type AgenticFeedReport = {
  domain: string;
  mode: "sample";
  readinessScore: number;
  programs: { name: string; score: number }[];
  checks: FeedAttributeCheck[];
};

export function sampleAgenticFeedReport(
  domain = "shop.northline.example",
): AgenticFeedReport {
  const checks: FeedAttributeCheck[] = [
    {
      id: "material",
      attribute: "material / membrane",
      program: "ChatGPT Merchant",
      status: "warn",
      evidence: "PDP mentions waterproof but Product schema lacks material prop.",
      fix: "Bind material from catalog metafield → Product additionalProperty.",
    },
    {
      id: "measurements",
      attribute: "measurements / size chart",
      program: "Shopify Agentic",
      status: "fail",
      evidence: "No structured size or sole measurements for AI constraint match.",
      fix: "Add sizeChart metafield + Offer dimensions TODO if missing.",
    },
    {
      id: "shipping",
      attribute: "shipping rules",
      program: "UCP/ACP",
      status: "warn",
      evidence: "shippingEstimate copy exists; OfferShippingDetails incomplete.",
      fix: "Emit OfferShippingDetails from real policy CMS — no invented zones.",
    },
    {
      id: "returns",
      attribute: "return policy",
      program: "Perplexity Buy",
      status: "fail",
      evidence: "MerchantReturnPolicy missing; agents cannot state return window.",
      fix: "No-code policy copy + MerchantReturnPolicy JSON-LD with TODO days.",
    },
    {
      id: "gtin",
      attribute: "GTIN / MPN",
      program: "ChatGPT Merchant",
      status: "todo",
      evidence: "SKU present; GTIN not in feed.",
      fix: "Import GTIN from Merchant feed — never invent barcodes.",
    },
    {
      id: "availability",
      attribute: "availability grounding",
      program: "Shopify Agentic",
      status: "pass",
      evidence: "InStock bound to inventory prop.",
      fix: "Keep catalog binding on deploy.",
    },
    {
      id: "ucp",
      attribute: "/.well-known/ucp",
      program: "UCP/ACP",
      status: "fail",
      evidence: "Discovery manifest 404 in sample mode.",
      fix: "Open Agent Readiness → create UCP patch (Auto-approve OFF).",
    },
  ];

  const fails = checks.filter((c) => c.status === "fail").length;
  const warns = checks.filter((c) => c.status === "warn" || c.status === "todo").length;
  const readinessScore = Math.max(28, 100 - fails * 14 - warns * 6);

  return {
    domain,
    mode: "sample",
    readinessScore,
    programs: [
      { name: "ChatGPT Merchant", score: 52 },
      { name: "Perplexity Buy", score: 41 },
      { name: "Shopify Agentic", score: 58 },
      { name: "UCP/ACP discovery", score: 34 },
    ],
    checks,
  };
}
