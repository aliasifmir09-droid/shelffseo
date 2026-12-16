export type ToolCategoryId =
  | "competitive"
  | "keywords"
  | "links"
  | "onpage"
  | "content"
  | "geo"
  | "agentic"
  | "tracking"
  | "ads"
  | "local"
  | "social"
  | "traffic";

export type ShelfSeoTool = {
  slug: string;
  name: string;
  semrushEquivalent: string;
  category: ToolCategoryId;
  summary: string;
  dataforseo: string[];
  codeHook: string;
};

export const toolCategories: {
  id: ToolCategoryId;
  title: string;
  blurb: string;
}[] = [
  {
    id: "competitive",
    title: "Competitive research",
    blurb: "Domain, organic, and gap views vs storefront rivals (Semrush + Ahrefs).",
  },
  {
    id: "keywords",
    title: "Keyword research",
    blurb: "Demand, difficulty, clusters, and PDP keyword maps.",
  },
  {
    id: "tracking",
    title: "Rank & traffic tracking",
    blurb: "Daily positions, SERP features, and estimated organic.",
  },
  {
    id: "links",
    title: "Link building",
    blurb: "Backlink profiles, toxicity, and competitor link gaps (Ahrefs-class).",
  },
  {
    id: "onpage",
    title: "On-page & technical",
    blurb: "Crawl health and page-level SEO/schema fixes (Screaming Frog-class).",
  },
  {
    id: "content",
    title: "Content toolkit",
    blurb: "Topics, briefs, optimizer, and Surfer-style content scores.",
  },
  {
    id: "geo",
    title: "GEO / AI visibility",
    blurb:
      "US Google AI Overviews, ChatGPT, Gemini, Perplexity prompts & citations — plus hallucination guard and persona simulators Semrush doesn’t ship.",
  },
  {
    id: "agentic",
    title: "Agentic commerce",
    blurb:
      "UCP/ACP feeds, constraint titles, /llms.txt, and one-click Shopify/GitHub diffs — the ecom hook Semrush, Ahrefs, and GEO-only tools miss.",
  },
  {
    id: "ads",
    title: "Advertising research",
    blurb: "PPC keywords, ad copies, shopping/PLA, and AI answer ad monitors.",
  },
  {
    id: "local",
    title: "Local SEO",
    blurb: "Map pack, GBP checklist, and review themes (Semrush Local).",
  },
  {
    id: "social",
    title: "Social insights",
    blurb: "Competitor social themes that feed content/code — not a full poster yet.",
  },
  {
    id: "traffic",
    title: "Traffic & market",
    blurb: "Traffic estimates and market share (Similarweb-class).",
  },
];

/** Rough Semrush SEO + AI + Ads + Local + Content toolkit coverage ShelfSEO mirrors. */
export const SEMRUSH_TOOLKIT_SCOPE =
  "Competitive · Keywords · Rank tracking · Backlinks · Site audit · On-page · Content · AI visibility · Agentic commerce · Ads · Local · Social · Traffic · US Google presence";

/** Launch moat vs Semrush / Ahrefs / Profound / Otterly / Scrunch. */
export const LAUNCH_COMPETITIVE_MOAT = [
  {
    title: "12+ AI engines + funnel traps",
    detail:
      "Full-spectrum matrix (Claude, Copilot, AI Mode, DeepSeek, Grok, Meta…) plus XFunnel-style comparison traps that drive orders.",
  },
  {
    title: "Agentic shopping (ShelfSEO exclusive)",
    detail:
      "UCP/ACP feeds, /llms.txt + AXP, info-gain spec enricher, local AI grids — Semrush and GEO-only tools miss the buy path.",
  },
  {
    title: "Agencies switch for execution",
    detail:
      "White-label win digests, prospect pitch, Shopify/GitHub diffs (Auto-approve OFF), sentiment narratives, bot→revenue proof.",
  },
] as const;

/** Semrush SEO Toolkit parity — maps to ShelfSEO + DataForSEO, not Semrush licensing. */
export const tools: ShelfSeoTool[] = [
  {
    slug: "domain-overview",
    name: "Domain Overview",
    semrushEquivalent: "Domain Overview",
    category: "competitive",
    summary:
      "Authority, organic keywords, traffic estimate, and top landing pages for a storefront domain.",
    dataforseo: ["dataforseo_labs/google/domain_rank_overview", "backlinks/summary"],
    codeHook: "Prioritize collection templates that drive the most organic share.",
  },
  {
    slug: "compare-domains",
    name: "Compare Domains",
    semrushEquivalent: "Compare Domains",
    category: "competitive",
    summary: "Side-by-side organic, paid, and backlink metrics for up to four competitors.",
    dataforseo: ["dataforseo_labs/google/competitors_domain", "backlinks/bulk_ranks"],
    codeHook: "Spot which rival PDPs to tear down next in the workspace.",
  },
  {
    slug: "organic-rankings",
    name: "Organic Rankings",
    semrushEquivalent: "Organic Research / Organic Rankings",
    category: "competitive",
    summary: "Keywords a domain ranks for, positions, SERP features, and intent mix.",
    dataforseo: ["dataforseo_labs/google/ranked_keywords"],
    codeHook: "Map ranking URLs to product/collection routes for patch targeting.",
  },
  {
    slug: "top-pages",
    name: "Top Pages",
    semrushEquivalent: "Top Pages",
    category: "competitive",
    summary: "Highest-traffic organic URLs with keyword counts and estimated visits.",
    dataforseo: ["dataforseo_labs/google/relevant_pages"],
    codeHook: "Feed the highest-ROI PDPs into the audit-to-diff loop first.",
  },
  {
    slug: "keyword-gap",
    name: "Keyword Gap",
    semrushEquivalent: "Keyword Gap",
    category: "competitive",
    summary: "Missing, weak, and shared keywords vs competitors — e-commerce intent filtered.",
    dataforseo: ["dataforseo_labs/google/domain_intersection", "keywords_data/google_ads/search_volume"],
    codeHook: "Generate collection hubs and internal links for untapped commercial terms.",
  },
  {
    slug: "backlink-gap",
    name: "Backlink Gap",
    semrushEquivalent: "Backlink Gap",
    category: "links",
    summary: "Domains that link to rivals but not you — prospect list for outreach.",
    dataforseo: ["backlinks/domain_intersection"],
    codeHook: "Pair link targets with publishable PDP/category content diffs.",
  },
  {
    slug: "keyword-overview",
    name: "Keyword Overview",
    semrushEquivalent: "Keyword Overview",
    category: "keywords",
    summary: "Volume, KD, CPC, intent, and SERP snapshot for a seed term.",
    dataforseo: ["keywords_data/google_ads/search_volume", "serp/google/organic/live"],
    codeHook: "Align PDP title/H1/schema to the winning commercial phrasing.",
  },
  {
    slug: "keyword-magic",
    name: "Keyword Magic",
    semrushEquivalent: "Keyword Magic Tool",
    category: "keywords",
    summary: "Thousands of related, question, and long-tail terms from one seed.",
    dataforseo: ["dataforseo_labs/google/keyword_suggestions", "dataforseo_labs/google/related_keywords"],
    codeHook: "Cluster terms into product/FAQ schema patches.",
  },
  {
    slug: "keyword-strategy",
    name: "Keyword Strategy Builder",
    semrushEquivalent: "Keyword Strategy Builder",
    category: "keywords",
    summary: "Pillar + cluster map for categories, buying guides, and PDPs.",
    dataforseo: ["dataforseo_labs/google/keyword_ideas", "content_analysis/search"],
    codeHook: "Scaffold collection templates and internal-link graphs from clusters.",
  },
  {
    slug: "position-tracking",
    name: "Position Tracking",
    semrushEquivalent: "Position Tracking",
    category: "tracking",
    summary: "Daily ranks by location/device with visibility % and SERP features.",
    dataforseo: ["serp/google/organic/live", "dataforseo_labs/google/historical_rank_overview"],
    codeHook: "Re-audit pages that dropped after template changes.",
  },
  {
    slug: "organic-traffic-insights",
    name: "Organic Traffic Insights",
    semrushEquivalent: "Organic Traffic Insights",
    category: "tracking",
    summary: "Estimated organic clicks by landing page and query intent.",
    dataforseo: ["dataforseo_labs/google/relevant_pages", "dataforseo_labs/google/ranked_keywords"],
    codeHook: "Prioritize code patches on pages with declining estimated clicks.",
  },
  {
    slug: "backlinks",
    name: "Backlinks Analytics",
    semrushEquivalent: "Backlinks Tool",
    category: "links",
    summary: "Referring domains, anchors, new/lost links, and authority distribution.",
    dataforseo: ["backlinks/backlinks", "backlinks/referring_domains", "backlinks/anchors"],
    codeHook: "Protect money pages that attract the strongest referring domains.",
  },
  {
    slug: "backlink-audit",
    name: "Backlink Audit",
    semrushEquivalent: "Backlink Audit",
    category: "links",
    summary: "Toxic / spammy link scoring with disavow-ready export shape.",
    dataforseo: ["backlinks/toxic_backlinks", "backlinks/spam_score"],
    codeHook: "Keep remediation off-storefront; flag brand-risk domains only.",
  },
  {
    slug: "site-audit",
    name: "Site Audit",
    semrushEquivalent: "Site Audit",
    category: "onpage",
    summary: "Crawl health: broken links, duplicates, indexability, CWV proxies.",
    dataforseo: ["on_page/task_post", "on_page/summary", "on_page/pages"],
    codeHook: "Open grounded diffs for title, canonical, schema, and link fixes.",
  },
  {
    slug: "on-page-checker",
    name: "On-Page SEO Checker",
    semrushEquivalent: "On Page SEO Checker",
    category: "onpage",
    summary: "Page vs SERP competitors: content, UX, and technical recommendations.",
    dataforseo: ["on_page/instant_pages", "serp/google/organic/live", "content_analysis/search"],
    codeHook: "Direct path into ShelfSEO patch approve/reject for that URL.",
  },
  {
    slug: "topic-research",
    name: "Topic Research",
    semrushEquivalent: "Topic Research",
    category: "content",
    summary: "Headlines, questions, and related topics for category content.",
    dataforseo: ["content_analysis/search", "keywords_data/google_ads/search_volume"],
    codeHook: "Draft FAQPage JSON-LD from real product attributes only.",
  },
  {
    slug: "seo-writing-assistant",
    name: "SEO Writing Assistant",
    semrushEquivalent: "SEO Writing Assistant",
    category: "content",
    summary: "Readability, semantics, and originality checklist for PDP copy.",
    dataforseo: ["content_analysis/summary", "content_analysis/phrase_trends"],
    codeHook: "Suggest copy edits without inventing price, inventory, or reviews.",
  },
  {
    slug: "ai-visibility",
    name: "AI Visibility (GEO)",
    semrushEquivalent: "AI Visibility / Position Tracking AI answers",
    category: "geo",
    summary: "Whether AI Overviews and answer engines cite your brand or rivals.",
    dataforseo: ["serp/google/organic/live", "ai_optimization"],
    codeHook: "Ship Product schema + citation-ready specs into the workspace.",
  },
  {
    slug: "agent-readiness",
    name: "Agent Readiness Scanner",
    semrushEquivalent: "— (ShelfSEO exclusive)",
    category: "geo",
    summary:
      "Can an AI shopping agent buy here? UCP/ACP discovery, payment handlers, policies, bot walls — then Agent-Ready Diffs.",
    dataforseo: ["on_page/instant_pages"],
    codeHook:
      "Generate /.well-known/ucp, MerchantReturnPolicy, OfferShippingDetails, and verified-agent allowlist patches.",
  },
  {
    slug: "serp-sensor",
    name: "SERP Sensor",
    semrushEquivalent: "Sensor",
    category: "tracking",
    summary: "Volatility pulse for your category SERPs — know when to re-audit.",
    dataforseo: ["serp/google/organic/live", "dataforseo_labs/google/serp_competitors"],
    codeHook: "Trigger re-runs when AI Overview or shopping packs reshuffle.",
  },
  {
    slug: "link-building",
    name: "Link Building Prospects",
    semrushEquivalent: "Link Building Tool",
    category: "links",
    summary: "Prospect domains with relevance notes for outreach campaigns.",
    dataforseo: ["backlinks/domain_pages_summary", "backlinks/competitors"],
    codeHook: "Attach prospect notes to the content/PDP you plan to pitch.",
  },
  {
    slug: "content-gap",
    name: "Content Gap",
    semrushEquivalent: "Ahrefs Content Gap / Semrush Keyword Gap",
    category: "competitive",
    summary: "Pages and topics competitors rank for that your catalog lacks.",
    dataforseo: ["dataforseo_labs/google/domain_intersection", "content_analysis/search"],
    codeHook: "Only scaffold routes that match existing taxonomy or CMS entries.",
  },
  {
    slug: "seo-brief",
    name: "SEO Brief Generator",
    semrushEquivalent: "Semrush SEO Brief Generator",
    category: "content",
    summary: "Structured brief: keywords, outline, SERP intent, and schema checklist.",
    dataforseo: ["serp/google/organic/live", "keywords_data/google_ads/search_volume"],
    codeHook: "Turn brief sections into grounded FAQ + Product schema patches.",
  },
  {
    slug: "content-optimizer",
    name: "Content Optimizer",
    semrushEquivalent: "Semrush Content Optimizer / Surfer Content Editor",
    category: "content",
    summary: "Content score vs top SERP + AI-answer facts without inventing product claims.",
    dataforseo: ["content_analysis/summary", "serp/google/organic/live"],
    codeHook: "Apply copy diffs only where props already support the claim.",
  },
  {
    slug: "ai-article-outline",
    name: "AI Article Outline",
    semrushEquivalent: "Semrush AI Article Generator",
    category: "content",
    summary: "Outline for guides that link into live PDPs — not hallucinated prices.",
    dataforseo: ["content_analysis/search", "dataforseo_labs/google/keyword_ideas"],
    codeHook: "Generate MDX/guide templates with internal links to real slugs.",
  },
  {
    slug: "advertising-research",
    name: "Advertising Research",
    semrushEquivalent: "Semrush Advertising Research",
    category: "ads",
    summary: "Competitor paid keywords, ad copies, and landing URLs.",
    dataforseo: ["keywords_data/google_ads/ad_traffic_by_keywords", "dataforseo_labs/google/competitors_domain"],
    codeHook: "Align organic PDP metadata with high-intent paid terms rivals buy.",
  },
  {
    slug: "pla-research",
    name: "Shopping / PLA Research",
    semrushEquivalent: "Semrush PLA Research",
    category: "ads",
    summary: "Shopping pack titles, prices, and merchants for your category.",
    dataforseo: ["serp/google/organic/live", "merchant/google/products/spec"],
    codeHook: "Match Offer schema price/availability to live props for Shopping eligibility.",
  },
  {
    slug: "map-rank-tracker",
    name: "Map Rank Tracker",
    semrushEquivalent: "Semrush Map Rank Tracker",
    category: "local",
    summary: "Local pack positions for store/category queries by geo grid.",
    dataforseo: ["serp/google/organic/live", "serp/google/maps/live"],
    codeHook: "Wire NAP + LocalBusiness schema from store config props only.",
  },
  {
    slug: "gbp-checklist",
    name: "GBP Optimization Checklist",
    semrushEquivalent: "Semrush GBP Optimization",
    category: "local",
    summary: "Google Business Profile completeness and category/product cues.",
    dataforseo: ["business_data/google/my_business_info"],
    codeHook: "Sync store hours/products pages to the same ground-truth config.",
  },
  {
    slug: "review-themes",
    name: "Review Themes",
    semrushEquivalent: "Semrush Review Management",
    category: "local",
    summary: "Theme clusters from store reviews to feed PDP FAQ copy.",
    dataforseo: ["business_data/google/reviews"],
    codeHook: "FAQPage JSON-LD only from real review themes / product attrs.",
  },
  {
    slug: "social-competitors",
    name: "Social Competitor Insights",
    semrushEquivalent: "Semrush Social Tracker",
    category: "social",
    summary: "Themes and CTAs rivals push on social that map to PDP angles.",
    dataforseo: ["content_analysis/search"],
    codeHook: "Reuse winning angles in on-page copy — never invent engagement stats.",
  },
  {
    slug: "traffic-analytics",
    name: "Traffic Analytics",
    semrushEquivalent: "Semrush Traffic Analytics / Similarweb",
    category: "traffic",
    summary: "Estimated visits, channels, and top pages for a domain.",
    dataforseo: ["dataforseo_labs/google/domain_rank_overview", "dataforseo_labs/google/relevant_pages"],
    codeHook: "Prioritize code audits on pages with the largest estimated traffic.",
  },
  {
    slug: "market-overview",
    name: "Market Overview",
    semrushEquivalent: "Semrush Market Overview / Similarweb",
    category: "traffic",
    summary: "Category players, share of voice, and growth direction.",
    dataforseo: ["dataforseo_labs/google/competitors_domain"],
    codeHook: "Pick which competitor PDPs to tear down in the coding agent next.",
  },
  // —— Additional Semrush-class tools (max toolkit coverage) ——
  {
    slug: "organic-research",
    name: "Organic Research",
    semrushEquivalent: "Organic Research",
    category: "competitive",
    summary:
      "Full competitor organic footprint: positions, landing pages, SERP features, and traffic share.",
    dataforseo: [
      "dataforseo_labs/google/ranked_keywords",
      "dataforseo_labs/google/relevant_pages",
    ],
    codeHook: "Clone winning rival URL patterns into ShelfSEO PDP/collection diffs.",
  },
  {
    slug: "authority-score",
    name: "Authority Score",
    semrushEquivalent: "Semrush Rank / Authority Score",
    category: "competitive",
    summary:
      "Domain authority proxy, referring domains, and organic visibility trend for a storefront.",
    dataforseo: ["backlinks/summary", "dataforseo_labs/google/domain_rank_overview"],
    codeHook: "Prioritize schema/GEO wins when authority is mid-pack vs category leaders.",
  },
  {
    slug: "seoquake",
    name: "Page Metrics (SEOquake-class)",
    semrushEquivalent: "SEOquake",
    category: "onpage",
    summary:
      "Quick on-page grade: title, meta, headings, indexability, and density for any URL.",
    dataforseo: ["on_page/instant_pages"],
    codeHook: "Open one-click ShelfSEO patches for weak title/meta/H1 on that URL.",
  },
  {
    slug: "log-file-analyzer",
    name: "Log File Analyzer",
    semrushEquivalent: "Log File Analyzer",
    category: "onpage",
    summary:
      "Crawl-budget view of how bots hit your store (sample patterns until log upload is wired).",
    dataforseo: ["on_page/lighthouse", "on_page/summary"],
    codeHook: "Fix soft-404s and parameter traps that waste crawl budget on PDPs.",
  },
  {
    slug: "bulk-analysis",
    name: "Bulk Analysis",
    semrushEquivalent: "Bulk Analysis",
    category: "competitive",
    summary: "Score many competitor URLs or domains in one pass for quick triage.",
    dataforseo: ["backlinks/bulk_ranks", "dataforseo_labs/google/domain_rank_overview"],
    codeHook: "Queue the weakest high-traffic rival PDPs into the workspace first.",
  },
  {
    slug: "keyword-manager",
    name: "Keyword Manager",
    semrushEquivalent: "Keyword Manager",
    category: "keywords",
    summary: "Saved keyword lists, tags, and volume snapshots for campaigns and PDPs.",
    dataforseo: ["keywords_data/google_ads/search_volume"],
    codeHook: "Attach list tags to collection templates and internal-link targets.",
  },
  {
    slug: "keyword-clustering",
    name: "Keyword Clustering",
    semrushEquivalent: "Keyword Strategy / Clustering",
    category: "keywords",
    summary: "Group related terms into pillar + cluster maps for site architecture.",
    dataforseo: [
      "dataforseo_labs/google/keyword_ideas",
      "dataforseo_labs/google/related_keywords",
    ],
    codeHook: "Scaffold category hubs and FAQ clusters from real taxonomy only.",
  },
  {
    slug: "batch-keyword-analysis",
    name: "Batch Keyword Analysis",
    semrushEquivalent: "Batch Analysis",
    category: "keywords",
    summary: "Volume, KD, and CPC for a pasted list of keywords in one report.",
    dataforseo: ["keywords_data/google_ads/search_volume"],
    codeHook: "Filter commercial terms into Meridian PDP title/H1 experiments.",
  },
  {
    slug: "serp-features",
    name: "SERP Features",
    semrushEquivalent: "SERP Features report",
    category: "tracking",
    summary:
      "Which SERP features (AI Overview, shopping, PAA, video) appear for your keywords.",
    dataforseo: ["serp/google/organic/live"],
    codeHook: "Add FAQPage / Product / HowTo schema only when props support the claim.",
  },
  {
    slug: "historical-rankings",
    name: "Historical Rankings",
    semrushEquivalent: "Position Tracking history",
    category: "tracking",
    summary: "Week-over-week position and visibility trends for tracked keywords.",
    dataforseo: ["dataforseo_labs/google/historical_rank_overview"],
    codeHook: "Re-audit pages that lost positions after a template deploy.",
  },
  {
    slug: "cannibalization",
    name: "Keyword Cannibalization",
    semrushEquivalent: "Cannibalization report",
    category: "onpage",
    summary: "URLs competing for the same keyword and which page should own the intent.",
    dataforseo: [
      "dataforseo_labs/google/ranked_keywords",
      "dataforseo_labs/google/relevant_pages",
    ],
    codeHook: "Consolidate duplicates with canonicals and internal-link diffs.",
  },
  {
    slug: "internal-linking",
    name: "Internal Linking",
    semrushEquivalent: "Site Audit · Internal linking",
    category: "onpage",
    summary: "Orphan pages, thin link equity, and suggested hub→PDP link paths.",
    dataforseo: ["on_page/links", "on_page/pages"],
    codeHook: "Generate reviewable nav/footer/collection link patches.",
  },
  {
    slug: "core-web-vitals",
    name: "Core Web Vitals",
    semrushEquivalent: "Site Audit · CWV / PageSpeed",
    category: "onpage",
    summary: "LCP, INP, CLS proxies and fix cues for slow storefront templates.",
    dataforseo: ["on_page/lighthouse", "on_page/pages"],
    codeHook: "Ship image, font, and hydration diffs without inventing CDN secrets.",
  },
  {
    slug: "sitemap-audit",
    name: "Sitemap Audit",
    semrushEquivalent: "Site Audit · Sitemap",
    category: "onpage",
    summary: "Missing, orphaned, or non-indexable URLs vs your XML sitemap.",
    dataforseo: ["on_page/pages", "on_page/non_indexable"],
    codeHook: "Sync sitemap entries to live product/collection routes only.",
  },
  {
    slug: "robots-checker",
    name: "robots.txt Checker",
    semrushEquivalent: "Site Audit · robots.txt",
    category: "onpage",
    summary: "Detect blocks that hide PDPs, agents, or AI crawlers from critical paths.",
    dataforseo: ["on_page/instant_pages"],
    codeHook: "Patch robots allow rules for agents — keep staging blocks intact.",
  },
  {
    slug: "redirect-checker",
    name: "Redirect Checker",
    semrushEquivalent: "Site Audit · Redirects",
    category: "onpage",
    summary: "Chains, loops, and soft-404 redirects that leak ranking equity.",
    dataforseo: ["on_page/redirect_chains", "on_page/pages"],
    codeHook: "Collapse redirect chains to single 301s for retired SKUs.",
  },
  {
    slug: "hreflang-audit",
    name: "International / hreflang Audit",
    semrushEquivalent: "Site Audit · hreflang",
    category: "onpage",
    summary: "Locale mismatches and missing return tags across language/region storefronts.",
    dataforseo: ["on_page/pages", "on_page/duplicate_tags"],
    codeHook: "Emit hreflang tags from verified locale config — never invent markets.",
  },
  {
    slug: "ai-search-site-health",
    name: "AI Search Site Health",
    semrushEquivalent: "AI Search Site Health / AI-readiness audit",
    category: "geo",
    summary:
      "Bot access, citation readiness, and AI Overview eligibility gaps for modern search.",
    dataforseo: ["on_page/instant_pages", "serp/google/organic/live", "ai_optimization"],
    codeHook: "Pair with Agent Readiness Diffs for UCP + schema + bot allowlists.",
  },
  {
    slug: "brand-monitoring",
    name: "Brand Monitoring",
    semrushEquivalent: "Brand Monitoring / Mentions",
    category: "geo",
    summary: "Brand and product mentions across web and AI answers (sample until live).",
    dataforseo: ["content_analysis/search", "serp/google/organic/live"],
    codeHook: "Turn positive mention themes into grounded FAQ/spec copy.",
  },
  {
    slug: "seo-content-template",
    name: "SEO Content Template",
    semrushEquivalent: "SEO Content Template",
    category: "content",
    summary: "Competitor-based brief: word count, semantics, and SERP intent checklist.",
    dataforseo: ["serp/google/organic/live", "content_analysis/summary"],
    codeHook: "Convert template sections into props-safe Product/FAQ schema patches.",
  },
  {
    slug: "contentshake",
    name: "ContentShake-class Drafts",
    semrushEquivalent: "ContentShake AI",
    category: "content",
    summary:
      "Outline + draft angles for guides that link to live PDPs — no invented prices.",
    dataforseo: ["content_analysis/search", "dataforseo_labs/google/keyword_ideas"],
    codeHook: "Generate MDX with internal links only to real catalog slugs.",
  },
  {
    slug: "ppc-keyword-tool",
    name: "PPC Keyword Tool",
    semrushEquivalent: "PPC Keyword Tool",
    category: "ads",
    summary: "Paid search volume, competition, and suggested bids for commercial terms.",
    dataforseo: [
      "keywords_data/google_ads/search_volume",
      "keywords_data/google_ads/ad_traffic_by_keywords",
    ],
    codeHook: "Mirror high-intent paid terms in organic title/meta where props allow.",
  },
  {
    slug: "display-advertising",
    name: "Display Advertising Research",
    semrushEquivalent: "Display Advertising",
    category: "ads",
    summary: "Display/publisher themes rivals use that can inform on-site merchandising.",
    dataforseo: ["content_analysis/search"],
    codeHook: "Reuse creative angles in hero copy — never invent spend or CTR stats.",
  },
  {
    slug: "listing-management",
    name: "Listing Management",
    semrushEquivalent: "Listing Management",
    category: "local",
    summary: "Directory/NAP consistency checklist for store locations (sample).",
    dataforseo: ["business_data/google/my_business_info"],
    codeHook: "Sync NAP + LocalBusiness schema from a single store config source.",
  },
  {
    slug: "social-poster-calendar",
    name: "Social Calendar Insights",
    semrushEquivalent: "Social Poster",
    category: "social",
    summary: "Theme calendar cues from competitor posts mapped to PDP angles.",
    dataforseo: ["content_analysis/search"],
    codeHook: "Feed winning angles into on-page copy diffs — no fake engagement metrics.",
  },
  {
    slug: "eyeon-alerts",
    name: "EyeOn Alerts",
    semrushEquivalent: "EyeOn",
    category: "tracking",
    summary: "Alert-style digest when rivals gain keywords, links, or AI citations.",
    dataforseo: [
      "dataforseo_labs/google/competitors_domain",
      "backlinks/competitors",
    ],
    codeHook: "Trigger ShelfSEO re-audits when a rival gains a money keyword.",
  },
  {
    slug: "traffic-journey",
    name: "Traffic Journey",
    semrushEquivalent: "Traffic Analytics · Journey",
    category: "traffic",
    summary: "Estimated channel mix and top entry pages for a storefront domain.",
    dataforseo: [
      "dataforseo_labs/google/domain_rank_overview",
      "dataforseo_labs/google/relevant_pages",
    ],
    codeHook: "Fix conversion blockers on the highest-entry PDPs first.",
  },
  // —— Pre-launch: Semrush AI Visibility Toolkit + US Google presence ——
  {
    slug: "ai-visibility-overview",
    name: "AI Visibility Overview",
    semrushEquivalent: "AI Visibility Overview",
    category: "geo",
    summary:
      "Baseline AI Visibility Score across Google AI Overviews, ChatGPT, Gemini, and Perplexity for a US brand.",
    dataforseo: ["serp/google/organic/live", "ai_optimization", "content_analysis/search"],
    codeHook: "Prioritize citation-ready Product/FAQ schema on pages AI already almost cites.",
  },
  {
    slug: "ai-brand-performance",
    name: "AI Brand Performance",
    semrushEquivalent: "AI Brand Performance",
    category: "geo",
    summary:
      "Share of voice, sentiment, and narrative themes when AI answers talk about your brand vs rivals.",
    dataforseo: ["content_analysis/search", "serp/google/organic/live"],
    codeHook: "Turn positive themes into grounded FAQ copy — never invent review counts.",
  },
  {
    slug: "ai-competitor-research",
    name: "AI Competitor Research",
    semrushEquivalent: "AI Competitor Research",
    category: "geo",
    summary:
      "Side-by-side AI mentions/citations vs up to four US competitors — where they win prompts you miss.",
    dataforseo: ["serp/google/organic/live", "content_analysis/search", "ai_optimization"],
    codeHook: "Clone rival citation pages into ShelfSEO patches with live catalog props only.",
  },
  {
    slug: "ai-prompt-research",
    name: "AI Prompt Research",
    semrushEquivalent: "Prompt Research",
    category: "geo",
    summary:
      "Keyword research for AI: prompts and topics shoppers ask ChatGPT / AI Mode / Perplexity in your category.",
    dataforseo: ["dataforseo_labs/google/keyword_ideas", "content_analysis/search"],
    codeHook: "Map high-intent prompts to PDP FAQ blocks and Agent Readiness gaps.",
  },
  {
    slug: "ai-prompt-tracking",
    name: "AI Prompt Tracking",
    semrushEquivalent: "Prompt Tracking / Position Tracking AI",
    category: "geo",
    summary:
      "Daily visibility for custom prompts on Google AI Overviews, AI Mode, and ChatGPT (sample until live).",
    dataforseo: ["serp/google/organic/live", "ai_optimization"],
    codeHook: "Re-run Agent Readiness + schema diffs when a tracked prompt drops citations.",
  },
  {
    slug: "google-ai-overviews",
    name: "Google AI Overviews",
    semrushEquivalent: "AI Overviews in Position Tracking",
    category: "geo",
    summary:
      "US Google AI Overview presence for commercial queries — who gets cited and which URLs feed answers.",
    dataforseo: ["serp/google/organic/live"],
    codeHook: "Ship citation-ready specs and FAQPage JSON-LD for Overview-eligible PDPs.",
  },
  {
    slug: "chatgpt-citations",
    name: "ChatGPT Citations",
    semrushEquivalent: "AI Visibility · ChatGPT",
    category: "geo",
    summary: "Whether ChatGPT-style answers mention your brand/domain for category prompts.",
    dataforseo: ["ai_optimization", "content_analysis/search"],
    codeHook: "Strengthen public product facts agents can quote without inventing prices.",
  },
  {
    slug: "gemini-visibility",
    name: "Gemini Visibility",
    semrushEquivalent: "AI Visibility · Gemini",
    category: "geo",
    summary: "Gemini / Google AI Mode mention and citation gaps for US shopping prompts.",
    dataforseo: ["ai_optimization", "serp/google/organic/live"],
    codeHook: "Align MerchantReturnPolicy + Offer details with what Gemini can safely cite.",
  },
  {
    slug: "perplexity-mentions",
    name: "Perplexity Mentions",
    semrushEquivalent: "AI Visibility · Perplexity",
    category: "geo",
    summary: "Perplexity-style citation opportunities and competitor domains winning answers.",
    dataforseo: ["content_analysis/search", "ai_optimization"],
    codeHook: "Publish verifiable spec pages that earn citations — bind to catalog props.",
  },
  {
    slug: "featured-snippets",
    name: "Featured Snippets",
    semrushEquivalent: "Featured Snippet report / SERP Features",
    category: "tracking",
    summary: "US Google featured snippet ownership and format (paragraph, list, table) by keyword.",
    dataforseo: ["serp/google/organic/live"],
    codeHook: "Structure PDP/FAQ markup to match snippet format without inventing claims.",
  },
  {
    slug: "people-also-ask",
    name: "People Also Ask",
    semrushEquivalent: "PAA / SERP Features",
    category: "keywords",
    summary: "US PAA questions for seed terms — map to FAQ schema and no-code copy.",
    dataforseo: ["serp/google/organic/live", "dataforseo_labs/google/related_keywords"],
    codeHook: "Generate FAQPage JSON-LD only from real product attrs / review themes.",
  },
  {
    slug: "intent-analyzer",
    name: "Search Intent Analyzer",
    semrushEquivalent: "Keyword Overview · Intent",
    category: "keywords",
    summary: "Informational / commercial / transactional mix for US Google keywords.",
    dataforseo: [
      "keywords_data/google_ads/search_volume",
      "serp/google/organic/live",
    ],
    codeHook: "Route transactional intent to PDPs; guides only for informational clusters.",
  },
  {
    slug: "share-of-voice",
    name: "Organic Share of Voice",
    semrushEquivalent: "Position Tracking · Visibility / SoV",
    category: "tracking",
    summary: "Estimated US organic share of voice vs rivals for a tracked keyword set.",
    dataforseo: [
      "dataforseo_labs/google/ranked_keywords",
      "serp/google/organic/live",
    ],
    codeHook: "Attack SoV gaps with collection hubs + internal links into money PDPs.",
  },
  {
    slug: "content-decay",
    name: "Content Decay",
    semrushEquivalent: "Organic Traffic Insights · decay",
    category: "content",
    summary: "Pages losing estimated US organic clicks — refresh or consolidate candidates.",
    dataforseo: [
      "dataforseo_labs/google/relevant_pages",
      "dataforseo_labs/google/historical_rank_overview",
    ],
    codeHook: "Refresh decaying URLs with props-safe copy diffs; no hallucinated claims.",
  },
  {
    slug: "eeat-trust",
    name: "E-E-A-T Trust Signals",
    semrushEquivalent: "On Page · trust / author signals",
    category: "onpage",
    summary:
      "Author, about, policy, and review clarity checks Google quality systems reward for US ecom.",
    dataforseo: ["on_page/instant_pages", "content_analysis/summary"],
    codeHook: "Surface About/policy blocks from real store config — never invent credentials.",
  },
  {
    slug: "merchant-center-readiness",
    name: "Merchant Center Readiness",
    semrushEquivalent: "Shopping / Merchant Center checklist",
    category: "ads",
    summary:
      "Google Shopping / Merchant feed readiness: Offer schema, GTIN gaps, availability grounding.",
    dataforseo: ["on_page/instant_pages", "merchant/google/products/spec"],
    codeHook: "Bind Offer price/availability to live catalog — TODO missing GTINs.",
  },
  {
    slug: "gsc-insights",
    name: "Search Console Insights",
    semrushEquivalent: "Organic Traffic Insights / GSC-style",
    category: "tracking",
    summary:
      "Query × page opportunity shape (sample until GSC OAuth) for US Google Search performance.",
    dataforseo: ["dataforseo_labs/google/ranked_keywords"],
    codeHook: "Patch titles/meta on queries with impressions but weak CTR.",
  },
  {
    slug: "us-local-grid",
    name: "US Local Rank Grid",
    semrushEquivalent: "Map Rank Tracker · geo grid",
    category: "local",
    summary: "Google Maps pack positions across a US city grid for store/category queries.",
    dataforseo: ["serp/google/maps/live", "serp/google/organic/live"],
    codeHook: "Sync NAP + LocalBusiness schema from one ground-truth store config.",
  },
  {
    slug: "mobile-usability",
    name: "Mobile Usability",
    semrushEquivalent: "Site Audit · Mobile usability",
    category: "onpage",
    summary: "Mobile viewport, tap targets, and intrusive-interstitial risks on PDPs.",
    dataforseo: ["on_page/lighthouse", "on_page/pages"],
    codeHook: "Fix mobile layout diffs that block conversion without inventing CDN keys.",
  },
  {
    slug: "index-coverage",
    name: "Index Coverage",
    semrushEquivalent: "Site Audit · Indexability",
    category: "onpage",
    summary: "Indexable vs blocked US storefront URLs — soft 404s, noindex, canonical clashes.",
    dataforseo: ["on_page/non_indexable", "on_page/pages"],
    codeHook: "Repair canonical/noindex mismatches on money PDPs before AI crawlers skip them.",
  },
  {
    slug: "competitor-content-score",
    name: "Competitor Content Score",
    semrushEquivalent: "Surfer / Semrush Content Optimizer vs rivals",
    category: "content",
    summary: "Content score vs top US SERP rivals for a target keyword — props-safe recommendations.",
    dataforseo: ["content_analysis/summary", "serp/google/organic/live"],
    codeHook: "Apply only recommendations supported by live product props.",
  },
  {
    slug: "organic-competitors",
    name: "Organic Competitors",
    semrushEquivalent: "Organic Competitors",
    category: "competitive",
    summary: "Domains competing in US Google for your keyword footprint and overlap strength.",
    dataforseo: ["dataforseo_labs/google/competitors_domain"],
    codeHook: "Queue the closest SERP rivals into Keyword Gap + Agent Readiness scans.",
  },

  // —— Moat vs Semrush/Ahrefs/Profound/Otterly/Scrunch ——
  {
    slug: "agentic-feed-validator",
    name: "Agentic Feed & UCP/ACP Validator",
    semrushEquivalent: "— (ShelfSEO exclusive · ChatGPT Merchant / Perplexity Buy)",
    category: "agentic",
    summary:
      "Audit whether catalog attributes meet OpenAI ChatGPT Merchant, Perplexity Buy, and Shopify Agentic Storefront feed rules — material, measurements, shipping, returns.",
    dataforseo: ["on_page/instant_pages", "merchant/google/products/spec"],
    codeHook:
      "Emit UCP/ACP attribute gaps as Shopify metafield + schema diffs; never invent GTINs or return windows.",
  },
  {
    slug: "constraint-title-rewriter",
    name: "Constraint Title & Attribute Rewriter",
    semrushEquivalent: "— (ShelfSEO exclusive · AI shopping constraints)",
    category: "agentic",
    summary:
      "Bulk-rewrite thin SKU titles/descriptions into multi-constraint buyer language AI shoppers match — then export Shopify CSV / code diff.",
    dataforseo: ["content_analysis/summary", "dataforseo_labs/google/keyword_ideas"],
    codeHook:
      "Rewrite only from live product props (material, fit, use-case); leave TODOs for missing attributes.",
  },
  {
    slug: "llms-txt-generator",
    name: "/llms.txt & Agent-Ready Page (AXP)",
    semrushEquivalent: "— (ShelfSEO exclusive · AXP)",
    category: "agentic",
    summary:
      "Auto-generate /llms.txt plus clean machine-readable product summaries so AI crawlers extract accurate specs and pricing without bloated theme HTML.",
    dataforseo: ["on_page/instant_pages"],
    codeHook: "Create public/llms.txt + AXP product summaries bound to catalog props.",
  },
  {
    slug: "hallucination-guard",
    name: "AI Brand Hallucination Guard",
    semrushEquivalent: "— (beats Profound / Otterly alerts)",
    category: "geo",
    summary:
      "Alert when ChatGPT, Gemini, or Perplexity states wrong prices, discontinued SKUs, fake shipping, or brand claims — then ship the schema/FAQ override.",
    dataforseo: ["content_analysis/search", "ai_optimization"],
    codeHook:
      "Generate FAQPage + Offer schema that corrects the hallucination using live catalog props only.",
  },
  {
    slug: "persona-prompt-simulator",
    name: "Persona & Buyer-Intent Prompt Simulator",
    semrushEquivalent: "— (ShelfSEO exclusive · GEO personas)",
    category: "geo",
    summary:
      "Test how AI engines answer across buyer personas (price-sensitive, gift, B2B bulk) and score citation quality — #1 recommend vs footnote.",
    dataforseo: ["ai_optimization", "serp/google/organic/live"],
    codeHook: "Prioritize persona-winning FAQ and Product facts that lift citation rank.",
  },
  {
    slug: "citation-seeding-finder",
    name: "Off-Site Citation & Review Seeding",
    semrushEquivalent: "— (vs Scrunch / Otterly citation maps)",
    category: "geo",
    summary:
      "Show Reddit threads, YouTube reviews, and comparison listicles LLMs cite in your category — where to earn third-party consensus.",
    dataforseo: ["content_analysis/search", "backlinks/referring_domains"],
    codeHook: "Queue outreach targets; never invent review counts on-site.",
  },
  {
    slug: "ai-answer-ad-monitor",
    name: "ChatGPT & AI Answer Ad Monitor",
    semrushEquivalent: "— (ShelfSEO exclusive · AI answer ads)",
    category: "ads",
    summary:
      "Track when competitors run paid placements or sponsored product cards inside AI answers for your top commercial prompts.",
    dataforseo: ["serp/google/organic/live", "ai_optimization"],
    codeHook: "Pair paid AI placements with organic Agent Readiness so you still win unpaid cites.",
  },
  {
    slug: "prospect-pitch",
    name: "Free Prospect Pitch Workspace",
    semrushEquivalent: "— (agency magnet · Before vs After)",
    category: "competitive",
    summary:
      "Instant shareable Before vs After audit + live diff preview on any prospect domain — viral GEO agency growth engine.",
    dataforseo: ["on_page/instant_pages", "dataforseo_labs/google/domain_rank_overview"],
    codeHook: "Open /prospect-pitch with sample before/after diffs; unlock Autopilot after subscribe.",
  },
  {
    slug: "diff-pusher",
    name: "One-Click Shopify / GitHub Diff Pusher",
    semrushEquivalent: "— (ShelfSEO exclusive · execution)",
    category: "agentic",
    summary:
      "Turn every audit finding into a one-click Shopify theme/metafield patch or GitHub PR — Auto-approve stays OFF.",
    dataforseo: ["on_page/instant_pages"],
    codeHook:
      "Stage Shopify metafield / theme liquid or GitHub PR diffs; never auto-merge without human approve.",
  },
  {
    slug: "bot-revenue-attribution",
    name: "AI Crawler Bot Log + Revenue Attribution",
    semrushEquivalent: "— (ShelfSEO exclusive · proof)",
    category: "traffic",
    summary:
      "Combine GPTBot / ClaudeBot / PerplexityBot crawl tracking with GA4 + Shopify order webhooks to prove revenue after ShelfSEO fixes.",
    dataforseo: ["traffic_analytics/similarweb/desktop_and_mobile"],
    codeHook:
      "Surface crawl → citation → order attribution; TODO real GA4/Shopify webhook binding.",
  },

  // —— Landscape close: Profound 12+ engines, XFunnel, Surfacd, Yext/DBM local ——
  {
    slug: "ai-engine-matrix",
    name: "Full-Spectrum AI Engine Matrix",
    semrushEquivalent: "— (vs Profound 12+ engines)",
    category: "geo",
    summary:
      "Visibility across ChatGPT, Gemini, Perplexity, AI Overviews, Claude, Copilot, Google AI Mode, DeepSeek, Grok, and Meta AI — no agency blind spots.",
    dataforseo: ["serp/google/organic/live", "ai_optimization", "content_analysis/search"],
    codeHook:
      "Prioritize citation-ready Product/FAQ diffs for engines where you are missing entirely.",
  },
  {
    slug: "funnel-stage-visibility",
    name: "Funnel-Stage Visibility & Comparison Trap",
    semrushEquivalent: "— (inspired by XFunnel)",
    category: "geo",
    summary:
      "Map prompts into Discovery → Comparison → Ready-to-Buy; flag every Brand A vs B trap where AI picks a rival; ship comparison table / spec-block diffs.",
    dataforseo: ["ai_optimization", "serp/google/organic/live", "dataforseo_labs/google/keyword_ideas"],
    codeHook:
      "Generate props-safe comparison tables only from live catalog facts — TODO missing specs.",
  },
  {
    slug: "information-gain-enricher",
    name: "Information Gain Gap & Spec Enricher",
    semrushEquivalent: "— (vs Surfer / generic rewriters)",
    category: "content",
    summary:
      "Compare your PDP/category page to top pages cited by Google AI and ChatGPT; highlight missing unique specs and output a ready-to-merge HTML/Liquid diff.",
    dataforseo: ["content_analysis/summary", "serp/google/organic/live", "on_page/instant_pages"],
    codeHook:
      "Merge only enrichments backed by catalog props; leave lab tests / proprietary claims as TODO.",
  },
  {
    slug: "local-ai-grid",
    name: "Local AI & Multi-City Grid Tracker",
    semrushEquivalent: "— (vs Yext Scout / DBM Local Watch)",
    category: "local",
    summary:
      "Track AI answers + Google Local/Map Pack across cities and neighborhoods; flag missing LocalBusiness schema and inconsistent delivery zones.",
    dataforseo: ["serp/google/maps/live", "serp/google/organic/live", "ai_optimization"],
    codeHook:
      "Sync LocalBusiness + delivery-area schema from one ground-truth store config.",
  },
  {
    slug: "ai-sentiment-narrative",
    name: "AI Sentiment & Narrative Monitor",
    semrushEquivalent: "— (vs Surfacd / Bluefish)",
    category: "geo",
    summary:
      "Track themes AI repeats (fast shipping vs expensive), split Owned / Earned / Third-Party citations, and prioritize which review threads need fresh proof.",
    dataforseo: ["content_analysis/search", "content_analysis/summary", "ai_optimization"],
    codeHook:
      "Never invent review counts — queue real Reddit/YouTube/Trustpilot proof targets.",
  },
  {
    slug: "agency-win-digest",
    name: "White-Label Agency Win Digest",
    semrushEquivalent: "— (vs Otterly / Peec / Surfacd portals)",
    category: "competitive",
    summary:
      "Agency logo/domain branding plus automated weekly digest of new AI citations, code diffs shipped, and attributed traffic/orders — sample preview until email binding.",
    dataforseo: ["content_analysis/search", "dataforseo_labs/google/domain_rank_overview"],
    codeHook:
      "Preview white-label HTML digest; TODO bind agency logo + outbound email after secrets.",
  },
];

export function toolCount() {
  return tools.length;
}

export function toolsInCategory(category: ToolCategoryId) {
  return tools.filter((t) => t.category === category);
}

export function getTool(slug: string) {
  return tools.find((t) => t.slug === slug);
}

export function toolsByCategory(category: ToolCategoryId) {
  return tools.filter((t) => t.category === category);
}
