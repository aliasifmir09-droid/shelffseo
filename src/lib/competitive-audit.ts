/** Competitive audit of top SEO platforms — what ShelfSEO must cover. */

export type CompetitorRow = {
  name: string;
  strength: string;
  mustHaveParity: string[];
  freeHook: string;
};

export const competitorAudit: CompetitorRow[] = [
  {
    name: "Research SEO suites",
    strength:
      "Broadest suite: SEO + Content + Ads + Social + Local + AI Visibility Toolkit + Traffic/Market",
    mustHaveParity: [
      "Keyword research & magic",
      "Position tracking + share of voice",
      "Site audit / on-page / index coverage",
      "Backlinks & gaps",
      "Competitor / domain overview / organic competitors",
      "Content briefs, optimizer, decay",
      "AI Visibility: overview, brand, competitors, prompt research/tracking",
      "Google AI Overviews + ChatGPT / Gemini / Perplexity",
      "Featured snippets + People Also Ask + intent",
      "PPC ad research + Merchant Center readiness",
      "Local / Maps grid / GBP",
      "Social scheduling analytics",
      "Traffic & market estimates",
    ],
    freeHook: "Limited free reports / trials — ShelfSEO counter: free URL test + prospect pitch",
  },
  {
    name: "backlink research platforms",
    strength: "Best-in-class backlinks, Site Explorer, Content Gap, AI brand monitoring",
    mustHaveParity: [
      "Backlink index depth",
      "Content / keyword gap",
      "Site audit",
      "Rank tracker",
      "AI brand mentions",
    ],
    freeHook:
      "Free tiers that require site verification — ShelfSEO: free URL test without verification friction",
  },
  {
    name: "AI visibility tracker platforms",
    strength:
      "GEO-native: 12+ engines, prompt funnels, citation/sentiment maps, agency portals — thin on ecom execution",
    mustHaveParity: [
      "Full-spectrum AI engine matrix (10+ surfaces)",
      "Funnel-stage visibility & comparison traps",
      "AI sentiment / narrative (Owned vs Earned vs Third-party)",
      "White-label weekly win digests",
      "Brand hallucination / citation seeding",
      "Persona-level answer simulation",
    ],
    freeHook:
      "They charge for GEO charts — ShelfSEO adds agentic feeds, /llms.txt, Shopify/GitHub diffs, and revenue proof",
  },
  {
    name: "authority-focused SEO suites",
    strength: "Approachable suite + Domain Authority + browser SEO bars",
    mustHaveParity: ["DA-style authority proxy", "Crawl", "Rank tracking", "Link metrics"],
    freeHook: "browser SEO bars free metrics — ShelfSEO: free URL on-page score",
  },
  {
    name: "content optimization tools",
    strength: "Content score + AI search citations (ChatGPT, Perplexity, Gemini, AI Overviews)",
    mustHaveParity: [
      "Content editor score",
      "Competitor content score",
      "Topical map / clusters",
      "AI visibility tracking",
      "Internal linking suggestions",
    ],
    freeHook: "Limited trials — ShelfSEO: free URL + agent prompt",
  },
  {
    name: "desktop crawlers",
    strength: "Desktop technical crawl, JS rendering, custom extraction",
    mustHaveParity: [
      "Technical crawl issues",
      "Canonical / indexability",
      "Mobile usability",
      "Custom extraction → code",
    ],
    freeHook: "Free 500 URLs — ShelfSEO: free single-URL deep test in browser",
  },
  {
    name: "traffic-intelligence platforms",
    strength: "Traffic, channel mix, market share beside SEO",
    mustHaveParity: ["Traffic estimates", "Channel mix", "Audience / market overview"],
    freeHook: "Limited free lookups — ShelfSEO sample traffic insights",
  },
];

export const shelfSeoDifferentiators = [
  "Full-Spectrum AI Engine Matrix across 10+ surfaces (multi-engine coverage + execution)",
  "Funnel-Stage Visibility & Comparison Trap Analyzer (funnel-prompt → order prompts)",
  "Information Gain Gap & Spec Enricher with HTML/Liquid diffs",
  "Local AI & Multi-City Grid Tracker (local listing local AI + Map Pack)",
  "AI Sentiment & Narrative Monitor (narrative monitoring-class themes)",
  "White-Label Agency Win Digest (agency AI digests portal alternative)",
  "Agentic Feed & UCP/ACP + /llms.txt/AXP + Shopify/GitHub Diff Pusher",
  "Hallucination guard, prospect pitch, bot→revenue attribution in one product",
] as const;

export const toolkitExpansionPlan = [
  {
    toolkit: "SEO (classic SEO toolkit)",
    status: "shipped",
    notes:
      "Competitive, keywords, tracking, backlinks, site audit, on-page — full /tools catalog",
  },
  {
    toolkit: "AI Visibility / GEO (research and AI-visibility suites/AI mention trackers/funnel-visibility tools/AI narrative tools)",
    status: "shipped",
    notes:
      "10+ engine matrix, funnel traps, sentiment narratives, hallucination guard, personas, citation seeding, AI answer ads",
  },
  {
    toolkit: "Local AI + Information gain",
    status: "shipped",
    notes: "Multi-city AI/Map Pack grid + info-gain spec enricher with Liquid diffs",
  },
  {
    toolkit: "White-label agency digest",
    status: "shipped",
    notes: "Logo/domain preview + weekly win digest HTML (email TODO until secrets)",
  },
  {
    toolkit: "Agentic commerce (ShelfSEO exclusive)",
    status: "shipped",
    notes:
      "UCP/ACP feed validator, constraint title rewriter, /llms.txt + AXP, one-click Shopify/GitHub pusher",
  },
  {
    toolkit: "US Google presence",
    status: "shipped",
    notes:
      "Featured snippets, PAA, intent, SoV, GSC-style insights, index coverage, local grid",
  },
  {
    toolkit: "Prospect pitch + revenue proof",
    status: "shipped",
    notes: "/prospect-pitch Before vs After + bot crawl → revenue attribution samples",
  },
  {
    toolkit: "Content",
    status: "shipped",
    notes: "Briefs, optimizer, decay, competitor content score, topic clusters",
  },
  {
    toolkit: "Advertising / PPC research",
    status: "shipped",
    notes:
      "Ad research, PLA, Merchant Center readiness — research only, not ad account publishing",
  },
  {
    toolkit: "Local",
    status: "shipped",
    notes: "Map pack, US local grid, GBP checklist, review themes",
  },
  {
    toolkit: "Social",
    status: "expanding",
    notes: "Competitor social insights + content hooks (no full poster yet)",
  },
  {
    toolkit: "Traffic & Market",
    status: "shipped",
    notes: "Traffic analytics + market overview samples",
  },
  {
    toolkit: "Free URL Test + Autopilot",
    status: "shipped",
    notes:
      "Public funnel → subscribe unlock → no-code + studio Autopilot (Auto-approve OFF)",
  },
  {
    toolkit: "ShelfSEO compile + coding agent",
    status: "shipped",
    notes: "Prompt → TS/Python diffs; Auto-approve OFF by default",
  },
] as const;
