import type { ScanIssueItem } from "@/components/url-test/scan-results-panel";
import { merchantCopyFor } from "@/lib/agent-ready/merchant-copy";
import type { AgentReadinessReport } from "@/lib/agent-ready/types";
import type { AgenticFeedReport } from "@/lib/agentic/feed-validator";
import type { UrlTestResult } from "@/lib/url-test/analyze";
import type { LiveEvidenceReport } from "@/lib/url-test/live-evidence";
import type { MerchantFeedReport } from "@/lib/url-test/merchant-feed";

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
  feed_material:
    "Without material attributes, AI shopping filters cannot match shopper constraints.",
  feed_measurements:
    "Missing size/dimensions blocks agentic constraint matching and size recommendations.",
  feed_shipping:
    "Incomplete OfferShippingDetails stops agents from quoting delivery with confidence.",
  feed_returns:
    "No MerchantReturnPolicy means AI buyers cannot trust return windows.",
  feed_gtin:
    "Missing GTIN/MPN weakens Merchant Center and ChatGPT Merchant product matching.",
  feed_availability:
    "Ungrounded availability risks selling out-of-stock items through AI channels.",
  feed_ucp:
    "Without /.well-known/ucp, agentic storefront discovery fails before browse.",
  feed_llms_txt:
    "No /llms.txt means AI crawlers lack a clean site map of facts to cite.",
  feed_robots_ai_bots:
    "Blocked AI crawlers never index your catalog for answer engines or shopping agents.",
  feed_axp_summary:
    "Without AXP product summaries, agents scrape noisy HTML and miss price/SKU truth.",
  live_robots:
    "Missing robots.txt removes a standard crawl-control signal search engines expect.",
  live_robots_ai_bots:
    "Blocked or unclear AI crawler rules keep pages out of answer engines.",
  live_robots_sitemap_ref:
    "Sitemaps not linked from robots.txt are discovered more slowly.",
  live_sitemap:
    "Without a sitemap, deep and new pages are indexed more slowly.",
  live_llms_txt:
    "No live /llms.txt means AI crawlers lack a clean fact sheet for your site.",
  live_psi_score:
    "Weak mobile performance correlates with poorer engagement and LCP.",
  live_cwv_lcp:
    "Slow Largest Contentful Paint hurts page experience and conversions.",
  live_cwv_cls:
    "Layout shift frustrates users and weakens experience metrics.",
  live_cwv_inp:
    "Slow interaction latency hurts mobile usability and conversions.",
  live_broken_links:
    "Broken internal links waste crawl budget and frustrate visitors.",
  live_image_alt:
    "Missing alt text hurts accessibility and image understanding in search.",
  live_image_lazy_lcp:
    "Lazy-loading the LCP candidate delays paint and hurts experience signals.",
  live_image_dimensions:
    "Images without dimensions often cause CLS when they load.",
  live_security_headers:
    "Weak security headers show up in technical trust audits buyers expect.",
  live_noindex: "noindex blocks search engines from ranking this URL.",
  live_canonical_missing:
    "Missing canonicals can dilute ranking across URL variants.",
  live_canonical_cross_host:
    "Cross-host canonicals may consolidate rankings away from this URL.",
  live_thin_content:
    "Thin pages struggle to rank and rarely earn AI citations.",
  live_mini_crawl:
    "Broken sitemap URLs waste crawl budget across the site, not just one page.",
  feed_variants:
    "Flat feeds force agents to reconstruct variants — nested ACP variants convert better.",
  feed_price_minor_units:
    "Wrong price encoding breaks agent checkout quotes.",
  feed_seller_policies:
    "Without typed policy links, agents cannot state returns/shipping in chat.",
  feed_feed_freshness:
    "Stale inventory causes failed agent purchases and down-ranking.",
  feed_surface_consistency:
    "Mismatched price/stock across feed, schema, and page kills agent trust.",
  feed_llms_jsonl:
    "Optional product JSONL helps crawlers; not a Merchant feed replacement.",
  ai_schema_missing:
    "No JSON-LD means AI systems scrape noisy HTML or skip the page.",
  ai_org_local:
    "Missing Organization/LocalBusiness weakens entity citations.",
  ai_service_schema:
    "Without Service schema, agents struggle to quote what you sell.",
  ai_faq_schema: "FAQ schema improves citation chances for buyer questions.",
  ai_app_schema:
    "Apps need SoftwareApplication / MobileApplication facts for AI recommendations.",
  ai_app_store_links:
    "Store URLs are the install path agents and users need.",
  ai_deep_links:
    "Deep-link files improve web→app handoff for agents and OS.",
  ai_product_schema:
    "Commerce pages need Product+Offer for shopping agents.",
  feed_file_empty: "Unreadable feeds block ChatGPT Shopping / Merchant coverage.",
  feed_file_missing: "Without a feed URL, Merchant/ACP coverage stays unknown.",
  feed_file_unreachable: "Agents cannot ingest an unreachable feed.",
  feed_file_blocked: "Private or invalid feed hosts cannot be audited.",
  feed_file_gtin: "Missing GTINs weaken product matching.",
  feed_file_freshness: "Missing updated_at weakens agent trust in stock/price.",
  feed_page_price_parity:
    "Price mismatches between feed and PDP cause agents to drop products.",
  feed_page_stock_parity:
    "Stock mismatches cause failed agent purchases.",
  feed_page_schema_missing:
    "Parity needs Product/Offer JSON-LD on the page plus a feed file.",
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
  feed_material: "Bind material metafields into Product schema…",
  feed_measurements: "Add size/dimension metafields for agents…",
  feed_shipping: "Complete OfferShippingDetails from real policy…",
  feed_returns: "Publish MerchantReturnPolicy with verified days…",
  feed_gtin: "Import real GTIN/MPN — never invent barcodes…",
  feed_availability: "Lock Offer.availability to live inventory…",
  feed_ucp: "Publish /.well-known/ucp discovery profile…",
  feed_llms_txt: "Generate /llms.txt from accurate site props…",
  feed_robots_ai_bots: "Allowlist verified AI crawlers in robots.txt…",
  feed_axp_summary: "Add AXP summaries linked from /llms.txt…",
  live_robots: "Publish a clear robots.txt with Sitemap…",
  live_robots_ai_bots: "Allowlist verified AI crawlers…",
  live_robots_sitemap_ref: "Add Sitemap: to robots.txt…",
  live_sitemap: "Publish a valid XML sitemap…",
  live_llms_txt: "Publish /llms.txt from accurate props…",
  live_psi_score: "Improve mobile PageSpeed performance…",
  live_cwv_lcp: "Fix LCP image and blocking resources…",
  live_cwv_cls: "Reserve space to stop layout shift…",
  live_cwv_inp: "Reduce long tasks on the main thread…",
  live_broken_links: "Fix or remove 404 internal links…",
  live_image_alt: "Add descriptive alt text on content images…",
  live_image_lazy_lcp: "Remove loading=lazy from the hero/LCP image…",
  live_image_dimensions: "Set width/height (or aspect-ratio) on images…",
  live_security_headers: "Add HSTS, CSP, and related security headers…",
  live_noindex: "Remove noindex on pages you want ranked…",
  live_canonical_missing: "Add a self-referencing rel=canonical…",
  live_canonical_cross_host: "Confirm the canonical host is intentional…",
  live_thin_content: "Add unique, useful copy from real business facts…",
  live_mini_crawl: "Fix or remove broken URLs listed in the sitemap…",
  feed_variants: "Export nested ACP-style variants from live catalog…",
  feed_price_minor_units: "Serialize prices as integer minor units…",
  feed_seller_policies: "Add typed seller.links to real policy URLs…",
  feed_feed_freshness: "Ship updated_at and faster inventory refresh…",
  feed_surface_consistency: "One source of truth for price/stock/policies…",
  feed_llms_jsonl: "Publish llms.jsonl from catalog props after /llms.txt…",
  ai_schema_missing: "Add JSON-LD matched to site type (web / app / store)…",
  ai_org_local: "Add Organization / LocalBusiness schema…",
  ai_service_schema: "Add Service + Offer with real price floors…",
  ai_faq_schema: "Add FAQPage from real buyer questions…",
  ai_app_schema: "Add SoftwareApplication / MobileApplication JSON-LD…",
  ai_app_store_links: "Link App Store and Play listings…",
  ai_deep_links: "Publish apple-app-site-association / assetlinks.json…",
  ai_product_schema: "Emit Product + Offer from live catalog…",
  feed_file_empty: "Ship ACP JSON or Merchant TSV with required columns…",
  feed_file_missing: "Paste a public HTTPS Merchant/ACP feed URL…",
  feed_file_unreachable: "Publish the feed on public HTTPS…",
  feed_file_blocked: "Use a non-private public feed host…",
  feed_file_gtin: "Import real GTINs into the feed…",
  feed_file_freshness: "Add updated_at on ACP products…",
  feed_page_price_parity: "Bind feed and Offer.price to one catalog source…",
  feed_page_stock_parity: "Lock availability to live inventory everywhere…",
  feed_page_schema_missing: "Add Product+Offer JSON-LD on the PDP…",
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
  if (status === "warn" || status === "todo") return "warning";
  if (severity === "critical" || severity === "high") return "error";
  if (severity === "medium") return "warning";
  return "notice";
}

function feedStatusToSeverity(status: string): ReportSeverity {
  if (status === "fail") return "error";
  if (status === "warn" || status === "todo") return "warning";
  return "notice";
}

/** Build free-vs-subscribe scan issues from agent readiness + feed + SEO + live. */
export function mapScanIssues(input: {
  agentReady?: AgentReadinessReport | null;
  urlTest?: UrlTestResult | null;
  feed?: AgenticFeedReport | null;
  liveEvidence?: LiveEvidenceReport | null;
  merchantFeed?: MerchantFeedReport | null;
}): ScanIssueItem[] {
  const issues: ScanIssueItem[] = [];

  if (input.merchantFeed) {
    for (const issue of input.merchantFeed.issues) {
      if (issue.status === "pass") continue;
      if (issues.some((i) => i.id === issue.id)) continue;
      issues.push({
        id: issue.id,
        title: issue.title,
        rankingImpact: rankingImpactFor(issue.id),
        freeSummary: issue.detail,
        aiFixPreview: previewFor(issue.id),
        unlockedFixText: issue.fix,
        unlockedDevNote: `Merchant/ACP feed (${input.merchantFeed.mode})`,
        severity: issue.severity,
      });
    }
  }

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

  if (input.liveEvidence) {
    for (const issue of input.liveEvidence.issues) {
      if (issue.status === "pass") continue;
      if (issues.some((i) => i.id === issue.id)) continue;
      issues.push({
        id: issue.id,
        title: issue.title,
        rankingImpact: rankingImpactFor(issue.id),
        freeSummary: issue.detail,
        aiFixPreview: previewFor(issue.id),
        unlockedFixText: issue.fix,
        unlockedDevNote: `Live evidence ${issue.id} (${input.liveEvidence.mode})`,
        severity: issue.severity,
      });
    }
  }

  if (input.feed) {
    for (const check of input.feed.checks) {
      if (check.status === "pass") continue;
      const id = `feed_${check.id}`;
      // Avoid double-counting UCP when agent readiness already covers discovery.
      if (
        check.id === "ucp" &&
        issues.some((i) => i.id === "ucp_manifest" || i.id.startsWith("ucp_"))
      ) {
        continue;
      }
      if (
        (check.id === "shipping" || check.id === "returns") &&
        issues.some(
          (i) => i.id === "shipping_terms" || i.id === "return_policy",
        )
      ) {
        continue;
      }
      // Prefer live robots/llms issues over sample feed duplicates.
      if (
        check.id === "llms_txt" &&
        issues.some((i) => i.id === "live_llms_txt")
      ) {
        continue;
      }
      if (
        check.id === "robots_ai_bots" &&
        issues.some((i) => i.id === "live_robots_ai_bots" || i.id === "live_robots")
      ) {
        continue;
      }
      if (issues.some((i) => i.id === id)) continue;
      issues.push({
        id,
        title: `AI feed · ${check.attribute}`,
        rankingImpact: rankingImpactFor(id),
        freeSummary: `${check.evidence} (${check.program})`,
        aiFixPreview: previewFor(id),
        unlockedFixText: check.fix,
        unlockedDevNote: `Feed attribute ${check.id} · program ${check.program} · status ${check.status}`,
        severity: feedStatusToSeverity(check.status),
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
        if (
          issues.some(
            (i) => i.id.startsWith("product_json") || i.id === "ucp_manifest",
          )
        ) {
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
  feed?: AgenticFeedReport | null;
  liveEvidence?: LiveEvidenceReport | null;
  merchantFeed?: MerchantFeedReport | null;
}): number {
  const parts: number[] = [];
  if (input.agentReady) parts.push(input.agentReady.agentReadinessScore);
  if (input.urlTest) parts.push(input.urlTest.score);
  if (input.feed) parts.push(input.feed.readinessScore);
  if (input.liveEvidence?.performance.performanceScore != null) {
    parts.push(input.liveEvidence.performance.performanceScore);
  }
  if (input.merchantFeed && input.merchantFeed.format !== "none") {
    parts.push(input.merchantFeed.score);
  }
  if (!parts.length) return 0;
  return Math.round(parts.reduce((a, b) => a + b, 0) / parts.length);
}
