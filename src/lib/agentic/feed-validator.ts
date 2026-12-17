/** Agentic feed / UCP-ACP catalog attribute audit for free report + tools. */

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
  mode: "sample" | "live";
  readinessScore: number;
  programs: { name: string; score: number }[];
  checks: FeedAttributeCheck[];
};

function hostnameFrom(input: string): string {
  try {
    return new URL(input.includes("://") ? input : `https://${input}`).hostname;
  } catch {
    return input.replace(/^https?:\/\//, "").split("/")[0] || "website";
  }
}

/** Sample / demo feed readiness — SSRF-safe (no visitor URL fetch). */
export function sampleAgenticFeedReport(
  domainOrUrl = "shop.northline.example",
): AgenticFeedReport {
  const domain = hostnameFrom(domainOrUrl);
  const looksCommerce =
    /shop|store|product|cart|commerce|example|northline|meridian/i.test(
      domainOrUrl,
    );

  const checks: FeedAttributeCheck[] = [
    {
      id: "material",
      attribute: "material / membrane",
      program: "ChatGPT Merchant",
      status: looksCommerce ? "warn" : "todo",
      evidence: looksCommerce
        ? "PDP copy mentions materials; Product schema lacks material / additionalProperty."
        : "No commerce material attributes detected in sample scan.",
      fix: "Bind material from catalog metafield → Product additionalProperty (never invent).",
    },
    {
      id: "measurements",
      attribute: "measurements / size chart",
      program: "Shopify Agentic",
      status: looksCommerce ? "fail" : "todo",
      evidence: looksCommerce
        ? "No structured size, weight, or dimensions for AI constraint matching."
        : "Measurement fields not applicable until catalog pages are mapped.",
      fix: "Add sizeChart / dimensions metafields bound to Offer — leave TODO if unknown.",
    },
    {
      id: "shipping",
      attribute: "shipping rules",
      program: "UCP/ACP",
      status: "warn",
      evidence:
        "Shipping estimate copy may exist; OfferShippingDetails incomplete for agents.",
      fix: "Emit OfferShippingDetails from real policy CMS — no invented zones.",
    },
    {
      id: "returns",
      attribute: "return policy",
      program: "Perplexity Buy",
      status: "fail",
      evidence:
        "MerchantReturnPolicy missing; agents cannot state a verified return window.",
      fix: "Publish official return window + MerchantReturnPolicy JSON-LD (never guess days).",
    },
    {
      id: "gtin",
      attribute: "GTIN / MPN",
      program: "ChatGPT Merchant",
      status: "todo",
      evidence: "SKU may be present; GTIN / MPN not confirmed in feed or schema.",
      fix: "Import GTIN from Merchant Center / catalog — never invent barcodes.",
    },
    {
      id: "availability",
      attribute: "availability grounding",
      program: "Shopify Agentic",
      status: looksCommerce ? "pass" : "warn",
      evidence: looksCommerce
        ? "InStock / availability assumed bound to inventory props in sample mode."
        : "Availability not verified for non-commerce templates.",
      fix: "Keep Offer.availability locked to live inventory on deploy.",
    },
    {
      id: "ucp",
      attribute: "/.well-known/ucp discovery",
      program: "UCP/ACP",
      status: "fail",
      evidence: "Store discovery manifest not found in sample scan (agents skip store).",
      fix: "Publish /.well-known/ucp from Agent Readiness (Auto-approve OFF).",
    },
    {
      id: "llms_txt",
      attribute: "/llms.txt for AI crawlers",
      program: "UCP/ACP",
      status: "fail",
      evidence: `No /llms.txt detected for ${domain} in sample AI feed scan.`,
      fix: "Publish /llms.txt with accurate site + product summaries from catalog props.",
    },
    {
      id: "robots_ai_bots",
      attribute: "AI crawler access (robots.txt)",
      program: "ChatGPT Merchant",
      status: "warn",
      evidence:
        "robots.txt not verified for GPTBot / ClaudeBot / PerplexityBot / Google-Extended allow rules.",
      fix: "Allow verified AI shopping and answer crawlers on catalog and policy paths.",
    },
    {
      id: "axp_summary",
      attribute: "AXP / agent product summary",
      program: "Perplexity Buy",
      status: "todo",
      evidence:
        "No machine-readable AXP product summary linked from /llms.txt in sample mode.",
      fix: "Generate AXP summaries bound to name, price, SKU, and policy props only.",
    },
    {
      id: "variants",
      attribute: "nested variants (ACP-style)",
      program: "ChatGPT Merchant",
      status: looksCommerce ? "fail" : "todo",
      evidence: looksCommerce
        ? "Flat SKUs likely; ACP prefers product → variants[] with per-variant price/availability."
        : "Variant arrays not applicable until catalog products are mapped.",
      fix: "Export nested variants (size/color) with per-variant id, price, availability — never invent options.",
    },
    {
      id: "price_minor_units",
      attribute: "price in minor units",
      program: "ChatGPT Merchant",
      status: looksCommerce ? "warn" : "todo",
      evidence: looksCommerce
        ? "Decimal price strings common; ACP expects integer minor units + currency."
        : "Price encoding unchecked for non-catalog pages.",
      fix: "Serialize prices as { amount: cents, currency } in ACP feeds.",
    },
    {
      id: "seller_policies",
      attribute: "seller policy links",
      program: "UCP/ACP",
      status: "fail",
      evidence:
        "refund_policy / shipping_policy / terms / privacy links not confirmed as structured seller.links.",
      fix: "Publish typed seller policy URLs from real policy pages (never invent).",
    },
    {
      id: "feed_freshness",
      attribute: "feed freshness / updated_at",
      program: "Shopify Agentic",
      status: "warn",
      evidence:
        "No updated_at / inventory sync window verified — stale feeds fail agent checkout trust.",
      fix: "Refresh price/availability within ~15–60 minutes for fast movers; expose updated_at.",
    },
    {
      id: "surface_consistency",
      attribute: "feed ↔ schema ↔ page consistency",
      program: "Perplexity Buy",
      status: looksCommerce ? "warn" : "todo",
      evidence:
        "Price/stock/shipping must match across Merchant feed, JSON-LD, and visible PDP.",
      fix: "Single source of truth for price, availability, shipping, and returns across all surfaces.",
    },
    {
      id: "llms_jsonl",
      attribute: "/llms.jsonl product lines",
      program: "UCP/ACP",
      status: "todo",
      evidence: "Optional product JSONL map not detected — useful for crawlers, not a feed replacement.",
      fix: "Publish llms.jsonl lines bound to live catalog props after /llms.txt.",
    },
  ];

  const fails = checks.filter((c) => c.status === "fail").length;
  const warns = checks.filter(
    (c) => c.status === "warn" || c.status === "todo",
  ).length;
  const readinessScore = Math.max(28, 100 - fails * 12 - warns * 5);

  const programBase = readinessScore;
  return {
    domain,
    mode: "sample",
    readinessScore,
    programs: [
      {
        name: "ChatGPT Merchant",
        score: Math.max(28, programBase - 8),
      },
      {
        name: "Perplexity Buy",
        score: Math.max(28, programBase - 16),
      },
      {
        name: "Shopify Agentic",
        score: Math.max(28, programBase - 4),
      },
      {
        name: "UCP/ACP discovery",
        score: Math.max(28, programBase - 22),
      },
    ],
    checks,
  };
}
