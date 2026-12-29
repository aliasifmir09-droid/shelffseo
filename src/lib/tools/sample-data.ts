import type { ShelfSeoTool } from "@/lib/tools/catalog";
import { getTool, tools } from "@/lib/tools/catalog";
import { meridianTrailShoe } from "@/lib/fixtures/storefront-product";

export type ToolTable = {
  columns: string[];
  rows: (string | number)[][];
};

export type ToolPayload = {
  slug: string;
  source: "sample" | "dataforseo" | "live-crawl";
  title: string;
  subtitle: string;
  metrics: { label: string; value: string; hint?: string }[];
  table: ToolTable;
  insights: string[];
  codeHook: string;
  estimatedCostCents: number;
};

const domain = "shop.northline.example";
const rivals = ["shop.salomon.example", "www.hoka.example", "lasportiva.example"];

function base(
  tool: ShelfSeoTool,
  partial: Omit<ToolPayload, "slug" | "source" | "title" | "codeHook"> & {
    title?: string;
  },
): ToolPayload {
  return {
    slug: tool.slug,
    source: "sample",
    title: partial.title ?? tool.name,
    subtitle: partial.subtitle,
    metrics: partial.metrics,
    table: partial.table,
    insights: partial.insights,
    codeHook: tool.codeHook,
    estimatedCostCents: partial.estimatedCostCents,
  };
}

const builders: Record<string, (tool: ShelfSeoTool) => ToolPayload> = {
  "domain-overview": (tool) =>
    base(tool, {
      subtitle: `Sample overview for ${domain}`,
      estimatedCostCents: 3,
      metrics: [
        { label: "Authority proxy", value: "42", hint: "DataForSEO rank" },
        { label: "Organic keywords", value: "1,284" },
        { label: "Est. organic traffic", value: "18.4k" },
        { label: "Referring domains", value: "312" },
      ],
      table: {
        columns: ["Top page", "Keywords", "Est. traffic", "Intent"],
        rows: [
          ["/products/meridian-trail-running-shoe", 46, 4200, "transactional"],
          ["/collections/trail-running", 88, 3100, "commercial"],
          ["/collections/waterproof", 51, 1900, "commercial"],
          ["/guides/waterproof-trail-shoes", 37, 1600, "informational"],
        ],
      },
      insights: [
        "Trail Running collection outranks several PDPs — strengthen internal links into Meridian.",
        "Authority is mid-pack vs Salomon/Hoka; win with schema + GEO citations first.",
      ],
    }),

  "compare-domains": (tool) =>
    base(tool, {
      subtitle: "Northline vs three outdoor footwear rivals",
      estimatedCostCents: 6,
      metrics: [
        { label: "Domains compared", value: "4" },
        { label: "Your organic KW", value: "1,284" },
        { label: "Best rival KW", value: "48.2k" },
        { label: "Shared KW", value: "186" },
      ],
      table: {
        columns: ["Domain", "Organic KW", "Traffic", "Ref. domains", "AI cites"],
        rows: [
          [domain, 1284, "18.4k", 312, "Low"],
          [rivals[0], 48200, "920k", 8400, "High"],
          [rivals[1], 39100, "780k", 6100, "High"],
          [rivals[2], 12400, "210k", 1900, "Med"],
        ],
      },
      insights: [
        "Gap is widest on brand + model head terms — protect Meridian with Product JSON-LD.",
        "La Sportiva is the closest peer for realistic link and content targets.",
      ],
    }),

  "organic-rankings": (tool) =>
    base(tool, {
      subtitle: `Ranked keywords for ${domain}`,
      estimatedCostCents: 4,
      metrics: [
        { label: "Keywords tracked", value: "1,284" },
        { label: "Top 3", value: "64" },
        { label: "Top 10", value: "218" },
        { label: "Transactional share", value: "41%" },
      ],
      table: {
        columns: ["Keyword", "Pos", "Volume", "URL", "SERP features"],
        rows: [
          ["waterproof trail running shoes", 18, 8100, "/products/meridian-trail-running-shoe", "AI Overview, Shopping"],
          ["northline meridian trail shoe", 2, 320, "/products/meridian-trail-running-shoe", "Sitelnks"],
          ["trail shoes for wet weather", 11, 880, "/guides/waterproof-trail-shoes", "PAA"],
          ["best waterproof trail runners", 27, 2900, "/guides/waterproof-trail-shoes", "AI Overview"],
        ],
      },
      insights: [
        "Primary commercial term sits outside page 1 — metadata + schema patch is highest leverage.",
      ],
    }),

  "top-pages": (tool) =>
    base(tool, {
      subtitle: "Organic landing pages by estimated traffic",
      estimatedCostCents: 3,
      metrics: [
        { label: "Pages with traffic", value: "96" },
        { label: "PDP share", value: "38%" },
        { label: "Collection share", value: "29%" },
        { label: "Guide share", value: "22%" },
      ],
      table: {
        columns: ["URL", "Est. traffic", "Keywords", "Avg pos"],
        rows: [
          ["/products/meridian-trail-running-shoe", 4200, 46, 14.2],
          ["/collections/trail-running", 3100, 88, 11.8],
          ["/collections/waterproof", 1900, 51, 16.4],
          ["/guides/waterproof-trail-shoes", 1600, 37, 9.1],
        ],
      },
      insights: [
        "Guides convert into AI citations more often than PDPs — link Meridian from the guide CTA.",
      ],
    }),

  "keyword-gap": (tool) =>
    base(tool, {
      subtitle: "Untapped / weak commercial keywords vs rivals",
      estimatedCostCents: 5,
      metrics: [
        { label: "Missing", value: "842" },
        { label: "Weak", value: "126" },
        { label: "Untapped commercial", value: "214" },
        { label: "Shared", value: "186" },
      ],
      table: {
        columns: ["Keyword", "You", "Salomon", "Hoka", "Volume", "Intent"],
        rows: [
          ["gore-tex trail running shoes", "-", 4, 6, 5400, "commercial"],
          ["waterproof trail runners women", 42, 8, 5, 1600, "commercial"],
          ["best shoes for muddy trails", "-", 12, 9, 1200, "commercial"],
          ["vibram megagrip trail shoes", 19, 7, 15, 720, "transactional"],
        ],
      },
      insights: [
        "Gore-Tex cluster is a missing collection opportunity — only invent pages if taxonomy exists.",
        "Vibram Megagrip is already in Meridian props — use it in schema/description patches.",
      ],
    }),

  "backlink-gap": (tool) =>
    base(tool, {
      subtitle: "Referring domains linking to rivals, not Northline",
      estimatedCostCents: 5,
      metrics: [
        { label: "Gap domains", value: "1,104" },
        { label: "High relevance", value: "86" },
        { label: "Outdoor pubs", value: "41" },
        { label: "Review sites", value: "22" },
      ],
      table: {
        columns: ["Domain", "Links to rivals", "AS proxy", "Topic", "Intersect"],
        rows: [
          ["runnersedge.example", 3, 58, "Gear reviews", "Salomon, Hoka"],
          ["trailfaq.example", 2, 44, "Trail tips", "Salomon"],
          ["outdoorlab.example", 4, 51, "Product tests", "Hoka, La Sportiva"],
          ["gearwire.example", 1, 39, "Roundups", "Hoka"],
        ],
      },
      insights: [
        "Pitch Meridian teardown diffs + unique waterproof specs to review publishers.",
      ],
    }),

  "keyword-overview": (tool) =>
    base(tool, {
      subtitle: 'Seed: "waterproof trail running shoes"',
      estimatedCostCents: 2,
      metrics: [
        { label: "Volume", value: "8,100" },
        { label: "KD", value: "42" },
        { label: "CPC", value: "$1.85" },
        { label: "Intent", value: "Commercial" },
      ],
      table: {
        columns: ["SERP item", "Type", "Domain", "Notes"],
        rows: [
          ["AI Overview", "ai", "google", "Cites Salomon & Hoka"],
          ["Best Waterproof Trail Running Shoes", "organic", "runnersedge.example", "Pos 1"],
          ["XA Pro 3D GTX", "organic", "shop.salomon.example", "Pos 2"],
          ["Speedgoat 6 GTX", "shopping", "www.hoka.example", "Product pack"],
        ],
      },
      insights: [
        "Winning titles include year + waterproof + trail running shoes — keep product.name from props.",
      ],
    }),

  "keyword-magic": (tool) =>
    base(tool, {
      subtitle: "Related + question expansions from Meridian seed",
      estimatedCostCents: 4,
      metrics: [
        { label: "Ideas", value: "2,416" },
        { label: "Questions", value: "318" },
        { label: "KD ≤ 30", value: "640" },
        { label: "Transactional", value: "512" },
      ],
      table: {
        columns: ["Keyword", "Volume", "KD", "Intent", "Match"],
        rows: [
          ["waterproof trail running shoes men", 2400, 36, "commercial", "phrase"],
          ["are waterproof trail shoes worth it", 880, 18, "informational", "question"],
          ["trail runners for rain", 720, 22, "commercial", "related"],
          ["best gtx trail shoes under 150", 590, 28, "commercial", "long-tail"],
        ],
      },
      insights: [
        `$${meridianTrailShoe.price} Meridian fits "under 150" long-tails — price must stay prop-bound.`,
      ],
    }),

  "keyword-strategy": (tool) =>
    base(tool, {
      subtitle: "Pillar clusters for outdoor footwear storefront",
      estimatedCostCents: 5,
      metrics: [
        { label: "Pillars", value: "4" },
        { label: "Clusters", value: "18" },
        { label: "PDP mapped", value: "6" },
        { label: "Missing hubs", value: "2" },
      ],
      table: {
        columns: ["Pillar", "Cluster", "Primary URL", "Status"],
        rows: [
          ["Waterproof trail", "GTX / membrane", "/collections/waterproof", "Thin links"],
          ["Waterproof trail", "Mud / wet weather", "/guides/waterproof-trail-shoes", "Live"],
          ["Trail running shoes", "Vibram Megagrip", "/products/meridian-trail-running-shoe", "Needs schema"],
          ["Women's trail", "Waterproof women", "—", "Missing taxonomy"],
        ],
      },
      insights: [
        "Do not create Women's hub in code until categoryPath includes it — ground-truth rule.",
      ],
    }),

  "position-tracking": (tool) =>
    base(tool, {
      subtitle: "14-day visibility for Meridian keyword set (US desktop)",
      estimatedCostCents: 3,
      metrics: [
        { label: "Visibility", value: "12.4%" },
        { label: "Avg position", value: "18.6" },
        { label: "Improved", value: "9" },
        { label: "Declined", value: "4" },
      ],
      table: {
        columns: ["Keyword", "Pos", "Δ", "URL", "SERP"],
        rows: [
          ["waterproof trail running shoes", 18, -2, "/products/meridian-trail-running-shoe", "AI Overview"],
          ["northline meridian trail shoe", 2, 0, "/products/meridian-trail-running-shoe", "Organic"],
          ["trail shoes for wet weather", 11, "+3", "/guides/waterproof-trail-shoes", "PAA"],
          ["vibram megagrip trail shoes", 19, "+1", "/products/meridian-trail-running-shoe", "Organic"],
        ],
      },
      insights: [
        "Primary head term slipped after AI Overview expansion — prioritize GEO + schema patches.",
      ],
    }),

  "organic-traffic-insights": (tool) =>
    base(tool, {
      subtitle: "Estimated clicks by landing page (sample model)",
      estimatedCostCents: 3,
      metrics: [
        { label: "Est. clicks / mo", value: "18.4k" },
        { label: "Branded share", value: "27%" },
        { label: "Non-brand commercial", value: "44%" },
        { label: "Mom Δ", value: "-6%" },
      ],
      table: {
        columns: ["Landing page", "Clicks", "Brand %", "Trend", "Priority"],
        rows: [
          ["/products/meridian-trail-running-shoe", 4200, "61%", "↓", "High"],
          ["/collections/trail-running", 3100, "12%", "→", "Med"],
          ["/guides/waterproof-trail-shoes", 1600, "8%", "↑", "Med"],
          ["/products/ridge-gaiters-pro", 410, "22%", "↓", "Low"],
        ],
      },
      insights: [
        "Meridian branded demand is healthy; non-brand head terms are the leak.",
      ],
    }),

  backlinks: (tool) =>
    base(tool, {
      subtitle: `Backlink profile · ${domain}`,
      estimatedCostCents: 4,
      metrics: [
        { label: "Backlinks", value: "4,820" },
        { label: "Ref. domains", value: "312" },
        { label: "DoFollow %", value: "71%" },
        { label: "New (30d)", value: "28" },
      ],
      table: {
        columns: ["Referring domain", "Links", "AS proxy", "Anchor", "Target"],
        rows: [
          ["outdoorlab.example", 3, 51, "Meridian Trail", "/products/meridian-trail-running-shoe"],
          ["gearwire.example", 1, 39, "waterproof trail shoes", "/guides/waterproof-trail-shoes"],
          ["trailfaq.example", 2, 44, "northline", "/"],
          ["runnersedge.example", 1, 58, "click here", "/products/meridian-trail-running-shoe"],
        ],
      },
      insights: [
        "Generic anchors on the PDP should be replaced in outreach — keep on-page anchors descriptive.",
      ],
    }),

  "backlink-audit": (tool) =>
    base(tool, {
      subtitle: "Toxicity sample — review before any disavow",
      estimatedCostCents: 4,
      metrics: [
        { label: "Toxic score", value: "8%" },
        { label: "Flagged links", value: "37" },
        { label: "Lost links 30d", value: "14" },
        { label: "Spammy domains", value: "11" },
      ],
      table: {
        columns: ["Domain", "Risk", "Links", "Reason", "Action"],
        rows: [
          ["cheap-pills-rank.example", "High", 6, "Irrelevant pharma", "Review / disavow"],
          ["auto-seo-blast.example", "High", 4, "PBNs", "Review / disavow"],
          ["forum-dump.example", "Med", 9, "User-gen spam", "Monitor"],
          ["outdoorlab.example", "Low", 3, "Editorial", "Keep"],
        ],
      },
      insights: [
        "ShelfSEO does not auto-disavow — export candidates for human review only.",
      ],
    }),

  "site-audit": (tool) =>
    base(tool, {
      subtitle: "Crawl health for sample storefront (96 URLs)",
      estimatedCostCents: 8,
      metrics: [
        { label: "Health", value: "78/100" },
        { label: "Errors", value: "12" },
        { label: "Warnings", value: "34" },
        { label: "Notices", value: "51" },
      ],
      table: {
        columns: ["Issue", "Severity", "Count", "Example URL", "Code hook"],
        rows: [
          ["Missing Product JSON-LD", "Error", 18, "/products/meridian-trail-running-shoe", "Schema patch"],
          ["Thin meta description", "Warning", 22, "/products/*", "Metadata patch"],
          ["Orphan collection links", "Warning", 6, "/collections/waterproof", "Internal links"],
          ["Slow LCP proxy", "Notice", 9, "/collections/trail-running", "Template perf"],
        ],
      },
      insights: [
        "Schema gaps on product pages are a common fix. Call ShelfSEO if you want them done.",
      ],
    }),

  "on-page-checker": (tool) =>
    base(tool, {
      subtitle: `Page check · /products/${meridianTrailShoe.slug}`,
      estimatedCostCents: 4,
      metrics: [
        { label: "Page score", value: "62/100" },
        { label: "Content", value: "58" },
        { label: "Technical", value: "71" },
        { label: "UX proxy", value: "66" },
      ],
      table: {
        columns: ["Recommendation", "Category", "Priority", "Grounded?"],
        rows: [
          ["Add Product + Offer JSON-LD", "Technical", "Critical", "Yes — props"],
          ["Include waterproof + trail in title", "Strategy", "High", "Yes — keyword + name"],
          ["Link Trail Running + Waterproof collections", "Content", "Med", "Yes — categoryPath"],
          ["Invent award badges in copy", "Content", "—", "Blocked by rules"],
        ],
      },
      insights: [
        "These sample rows are not your website. The free checker reads your own pages.",
      ],
    }),

  "topic-research": (tool) =>
    base(tool, {
      subtitle: "Content angles around waterproof trail footwear",
      estimatedCostCents: 3,
      metrics: [
        { label: "Topics", value: "42" },
        { label: "Questions", value: "128" },
        { label: "Headline ideas", value: "36" },
        { label: "Difficulty ≤ 25", value: "19" },
      ],
      table: {
        columns: ["Topic / question", "Volume", "Difficulty", "Content type"],
        rows: [
          ["Are waterproof trail shoes worth it?", 880, 18, "FAQ / guide"],
          ["Gore-Tex vs membrane uppers", 540, 21, "Comparison"],
          ["How to dry trail runners after rain", 390, 12, "Care guide"],
          ["Best mud outsoles for trails", 310, 24, "Roundup"],
        ],
      },
      insights: [
        "FAQ answers must use Meridian attributes (Vibram, rock plate) — never fabricate lab tests.",
      ],
    }),

  "seo-writing-assistant": (tool) =>
    base(tool, {
      subtitle: "Copy checklist for Meridian PDP",
      estimatedCostCents: 2,
      metrics: [
        { label: "SEO score", value: "64" },
        { label: "Readability", value: "Good" },
        { label: "Originality", value: "High" },
        { label: "Semantics coverage", value: "71%" },
      ],
      table: {
        columns: ["Check", "Status", "Suggestion", "Ground-truth"],
        rows: [
          ["Primary keyword in title", "Fail", "Add waterproof trail framing", "Keep product.name"],
          ["Spec list present", "Pass", "Megagrip + rock plate mentioned", "From description"],
          ["Price claims", "Pass", "Uses live price prop", `$${meridianTrailShoe.price}`],
          ["Awards / certifications", "Blocked", "Do not invent GTX cert", "Not in props"],
        ],
      },
      insights: [
        "Writing assistant never invents commercial facts — it only scores against live props.",
      ],
    }),

  "ai-visibility": (tool) =>
    base(tool, {
      subtitle: "GEO citations for Meridian / Northline",
      estimatedCostCents: 4,
      metrics: [
        { label: "Engines checked", value: "3" },
        { label: "Cited", value: "1/3" },
        { label: "Rival share", value: "High" },
        { label: "Schema ready", value: "No" },
      ],
      table: {
        columns: ["Engine", "Cited?", "Who is cited", "Gap"],
        rows: [
          ["Google AI Overview", "No", "Salomon, Hoka", "Missing Product schema"],
          ["ChatGPT Shopping", "No", "GTX trail runners <$160", "Offer markup"],
          ["Perplexity", "Yes", "Northline blog", "PDP not quoted"],
        ],
      },
      insights: [
        "Clear product facts help search and AI answers. Call ShelfSEO if you want the fixes.",
      ],
    }),

  "agent-readiness": (tool) =>
    base(tool, {
      subtitle: `Can an AI agent buy on ${domain}?`,
      estimatedCostCents: 0,
      metrics: [
        { label: "agentReadinessScore", value: "64" },
        { label: "agentCanBuy", value: "false" },
        { label: "Protocols", value: "UCP + ACP" },
        { label: "Patches", value: "2+" },
      ],
      table: {
        columns: ["Check", "Pillar", "Status", "Severity"],
        rows: [
          ["ucp_manifest", "protocol_discovery", "fail", "high"],
          ["product_json_ld_grounding", "catalog_schema", "warn", "medium"],
          ["agent_bot_access", "bot_access", "pass", "low"],
          ["return_policy", "policies", "fail", "high"],
          ["payment_handlers", "payments", "fail", "high"],
        ],
      },
      insights: [
        "POST /api/agent-ready returns the canonical JSON (checks + patches with boundProps / missingDataTodos).",
        "UCP patch uses version 2026-01-11 shopping REST endpoint — confirm base URL before live checkout.",
        `ShippingEstimate "${meridianTrailShoe.shippingEstimate}" can bind; returnWindowDays stays TODO.`,
      ],
    }),

  "serp-sensor": (tool) =>
    base(tool, {
      subtitle: "Category volatility · trail footwear (7-day)",
      estimatedCostCents: 2,
      metrics: [
        { label: "Volatility", value: "High" },
        { label: "AI Overview rate", value: "68%" },
        { label: "Shopping pack", value: "54%" },
        { label: "Avg churn top 10", value: "3.2" },
      ],
      table: {
        columns: ["Day", "Volatility", "AI Overview", "Notable change"],
        rows: [
          ["Mon", "Med", "Yes", "Hoka entered shopping"],
          ["Wed", "High", "Yes", "AI Overview reshuffle"],
          ["Fri", "High", "Yes", "New roundup at #1"],
          ["Sun", "Med", "Yes", "Stable brand terms"],
        ],
      },
      insights: [
        "Re-run Meridian audit after high-volatility days before shipping template changes.",
      ],
    }),

  "link-building": (tool) =>
    base(tool, {
      subtitle: "Outreach prospects for Meridian teardown",
      estimatedCostCents: 3,
      metrics: [
        { label: "Prospects", value: "64" },
        { label: "Contactable", value: "29" },
        { label: "Relevant", value: "41" },
        { label: "In progress", value: "0" },
      ],
      table: {
        columns: ["Prospect", "Type", "AS proxy", "Angle", "Status"],
        rows: [
          ["runnersedge.example", "Review", 58, "Waterproof lab-style teardown", "Queued"],
          ["trailfaq.example", "FAQ hub", 44, "Expert answer citation", "Queued"],
          ["outdoorlab.example", "Test lab", 51, "Megagrip wet grip story", "Queued"],
          ["gearwire.example", "Roundup", 39, "Under $150 waterproof pick", "Queued"],
        ],
      },
      insights: [
        "Attach the approved schema diff URL when pitching — proof beats screenshots.",
      ],
    }),

  "organic-research": (tool) =>
    base(tool, {
      subtitle: `Competitor organic footprint · ${rivals[0]}`,
      estimatedCostCents: 4,
      metrics: [
        { label: "Organic KW", value: "48.2k" },
        { label: "Traffic share", value: "31%" },
        { label: "Top 3 positions", value: "1,104" },
        { label: "Shopping SERPs", value: "22%" },
      ],
      table: {
        columns: ["Keyword", "Pos", "Volume", "URL", "Feature"],
        rows: [
          ["waterproof trail shoes", 2, 8100, "/products/…", "Shopping"],
          ["best trail runners", 4, 12100, "/guides/…", "AI Overview"],
          ["gore-tex trail shoe", 6, 2900, "/collections/…", "PAA"],
        ],
      },
      insights: [
        "Rivals win with guide→PDP internal links — mirror that graph in ShelfSEO diffs.",
      ],
    }),

  "authority-score": (tool) =>
    base(tool, {
      subtitle: `Authority proxy · ${domain}`,
      estimatedCostCents: 2,
      metrics: [
        { label: "Authority proxy", value: "42" },
        { label: "Ref. domains", value: "312" },
        { label: "Organic visibility", value: "18%" },
        { label: "Trend (90d)", value: "+3" },
      ],
      table: {
        columns: ["Domain", "AS proxy", "Organic KW", "Ref. domains"],
        rows: [
          [domain, 42, "1,284", 312],
          [rivals[0], 71, "48.2k", 4200],
          [rivals[1], 68, "39.1k", 3800],
        ],
      },
      insights: [
        "Mid-pack authority: win with schema, GEO citations, and Agent Readiness first.",
      ],
    }),

  "page-metrics": (tool) =>
    base(tool, {
      subtitle: `On-page grade · /products/${meridianTrailShoe.slug}`,
      estimatedCostCents: 1,
      metrics: [
        { label: "Page grade", value: "B-" },
        { label: "Title", value: "Weak" },
        { label: "Schema", value: "Partial" },
        { label: "Indexable", value: "Yes" },
      ],
      table: {
        columns: ["Check", "Status", "Fix"],
        rows: [
          ["Title length", "Fail", "Use commercial seed + brand"],
          ["H1 match", "Warn", "Align H1 to keyword overview"],
          ["Product JSON-LD", "Warn", "Bind price/SKU props"],
          ["Internal links", "Pass", "Keep collection → PDP"],
        ],
      },
      insights: ["Open On-Page Checker → ShelfSEO patches for this URL next."],
    }),

  "ai-search-site-health": (tool) =>
    base(tool, {
      subtitle: `AI search readiness · ${domain}`,
      estimatedCostCents: 3,
      metrics: [
        { label: "AI health", value: "61/100" },
        { label: "Bot access", value: "Pass" },
        { label: "Citations", value: "Low" },
        { label: "UCP signal", value: "Missing" },
      ],
      table: {
        columns: ["Issue", "Impact", "Owner action"],
        rows: [
          ["No /.well-known/ucp", "High", "Send to Code Studio"],
          ["Thin product facts", "High", "Paste no-code key facts"],
          ["AI Overview rare", "Med", "Ship FAQ + specs schema"],
        ],
      },
      insights: [
        "Pair with Agent Readiness Scanner for UCP/ACP patches and TODO keys.",
      ],
    }),

  "cannibalization": (tool) =>
    base(tool, {
      subtitle: "Same-intent URL collisions (sample)",
      estimatedCostCents: 2,
      metrics: [
        { label: "Conflicts", value: "7" },
        { label: "High severity", value: "2" },
        { label: "Shared KW", value: "14" },
        { label: "Est. lost clicks", value: "1.2k" },
      ],
      table: {
        columns: ["Keyword", "URL A", "URL B", "Winner"],
        rows: [
          [
            "waterproof trail shoes",
            "/products/meridian-…",
            "/collections/waterproof",
            "PDP",
          ],
          [
            "trail running shoes",
            "/collections/trail-running",
            "/guides/trail-shoes",
            "Collection",
          ],
        ],
      },
      insights: ["Canonical + internal-link diffs resolve most collisions safely."],
    }),

  "core-web-vitals": (tool) =>
    base(tool, {
      subtitle: "CWV proxies · PDP template",
      estimatedCostCents: 2,
      metrics: [
        { label: "LCP", value: "3.4s" },
        { label: "INP", value: "220ms" },
        { label: "CLS", value: "0.18" },
        { label: "Pass rate", value: "41%" },
      ],
      table: {
        columns: ["Asset", "Issue", "Suggested fix"],
        rows: [
          ["Hero image", "Large LCP", "Responsive srcset + priority"],
          ["Font kit", "FOIT", "font-display: swap"],
          ["Carousel", "CLS", "Reserve aspect-ratio box"],
        ],
      },
      insights: ["Ship CWV diffs without inventing CDN or image CDN API keys."],
    }),

  "keyword-clustering": (tool) =>
    base(tool, {
      subtitle: "Pillar → cluster map · trail footwear",
      estimatedCostCents: 3,
      metrics: [
        { label: "Clusters", value: "12" },
        { label: "Pillars", value: "3" },
        { label: "PDP fits", value: "28" },
        { label: "Guide fits", value: "9" },
      ],
      table: {
        columns: ["Cluster", "Pillar", "Volume Σ", "Primary URL type"],
        rows: [
          ["Waterproof trail", "Trail shoes", 18200, "PDP / collection"],
          ["Megagrip / wet grip", "Tech specs", 4100, "Guide → PDP"],
          ["Wide fit trail", "Fit & sizing", 2600, "FAQ + PDP"],
        ],
      },
      insights: ["Only scaffold routes that match existing CMS taxonomy."],
    }),

  "brand-monitoring": (tool) =>
    base(tool, {
      subtitle: "Mentions · Northline / Meridian (sample)",
      estimatedCostCents: 2,
      metrics: [
        { label: "Mentions (30d)", value: "86" },
        { label: "AI citations", value: "4" },
        { label: "Sentiment +", value: "71%" },
        { label: "Unlinked", value: "19" },
      ],
      table: {
        columns: ["Source", "Type", "Theme", "Action"],
        rows: [
          ["trailfaq.example", "Review", "Waterproofing", "Outreach + FAQ"],
          ["AI Overview", "Citation", "Best under $150", "Spec schema"],
          ["Reddit-style", "Thread", "Fit sizing", "Size guide FAQ"],
        ],
      },
      insights: ["Turn real themes into FAQPage JSON-LD — never invent review counts."],
    }),

  "ai-visibility-overview": (tool) =>
    base(tool, {
      subtitle: `US AI Visibility Score · ${domain}`,
      estimatedCostCents: 4,
      metrics: [
        { label: "AI Visibility", value: "38/100" },
        { label: "AI Overviews", value: "12%" },
        { label: "ChatGPT mentions", value: "Low" },
        { label: "vs top rival", value: "-24" },
      ],
      table: {
        columns: ["Platform", "Mentions", "Citations", "Top rival"],
        rows: [
          ["Google AI Overviews", "7", "2", rivals[0]],
          ["ChatGPT", "3", "0", rivals[1]],
          ["Gemini / AI Mode", "4", "1", rivals[0]],
          ["Perplexity", "5", "1", rivals[2]],
        ],
      },
      insights: [
        "US commercial prompts cite rivals with clearer specs — ship Product + FAQ schema next.",
        "Pair with Agent Readiness: research-suite charts stop here; ShelfSEO opens UCP diffs.",
      ],
    }),

  "ai-prompt-research": (tool) =>
    base(tool, {
      subtitle: "AI prompts · waterproof trail (US)",
      estimatedCostCents: 3,
      metrics: [
        { label: "Prompts found", value: "146" },
        { label: "High intent", value: "38" },
        { label: "You cited", value: "4" },
        { label: "Rival cited", value: "29" },
      ],
      table: {
        columns: ["Prompt", "Platform", "Intent", "Who wins"],
        rows: [
          ["Best waterproof trail shoe under $150", "ChatGPT", "Commercial", rivals[0]],
          ["Do Meridian shoes work in mud?", "AI Overview", "Transactional", "Gap"],
          ["Waterproof trail runners for wide feet", "Perplexity", "Commercial", rivals[1]],
        ],
      },
      insights: [
        "Target gap prompts with FAQ blocks bound to real fit/waterproof props.",
      ],
    }),

  "ai-prompt-tracking": (tool) =>
    base(tool, {
      subtitle: "Tracked prompts · last 7 days (sample)",
      estimatedCostCents: 3,
      metrics: [
        { label: "Tracked", value: "25" },
        { label: "Visible today", value: "6" },
        { label: "Dropped", value: "2" },
        { label: "New cites", value: "1" },
      ],
      table: {
        columns: ["Prompt", "Mon", "Wed", "Fri", "Platform"],
        rows: [
          ["Best waterproof trail shoe", "—", "Cite", "Cite", "AI Overview"],
          ["Meridian vs Hoka waterproof", "—", "—", "Mention", "ChatGPT"],
          ["Trail shoe returns policy", "—", "—", "—", "Gemini"],
        ],
      },
      insights: [
        "Return-policy prompt never cites you — unlock no-code policy copy + UCP TODOs.",
      ],
    }),

  "google-ai-overviews": (tool) =>
    base(tool, {
      subtitle: "US Google AI Overviews · trail footwear",
      estimatedCostCents: 3,
      metrics: [
        { label: "Queries w/ AIO", value: "64%" },
        { label: "Your cites", value: "2" },
        { label: "Rival cites", value: "18" },
        { label: "Shopping in AIO", value: "41%" },
      ],
      table: {
        columns: ["Query", "AIO?", "Cited domain", "Action"],
        rows: [
          ["waterproof trail running shoes", "Yes", rivals[0], "Spec schema"],
          ["best trail runners 2026", "Yes", "roundup.example", "Guide → PDP"],
          [`${meridianTrailShoe.name}`, "No", "—", "Brand FAQ"],
        ],
      },
      insights: ["Overview-eligible PDPs need citation-ready facts, not keyword stuffing."],
    }),

  "merchant-center-readiness": (tool) =>
    base(tool, {
      subtitle: "Google Shopping / Merchant readiness",
      estimatedCostCents: 2,
      metrics: [
        { label: "Readiness", value: "58/100" },
        { label: "Offer schema", value: "Partial" },
        { label: "GTIN", value: "TODO" },
        { label: "Availability", value: "Boundable" },
      ],
      table: {
        columns: ["Check", "Status", "Fix"],
        rows: [
          ["Offer.price", "Pass", "Bound to catalog"],
          ["GTIN / MPN", "TODO", "Import from feed"],
          ["shippingDetails", "Warn", "Policy CMS"],
          ["returnPolicy", "Fail", "No-code + schema"],
        ],
      },
      insights: ["Never invent GTINs — leave TODO until Merchant feed is connected."],
    }),

  "featured-snippets": (tool) =>
    base(tool, {
      subtitle: "US featured snippets · sample set",
      estimatedCostCents: 2,
      metrics: [
        { label: "Opportunities", value: "22" },
        { label: "You own", value: "1" },
        { label: "List format", value: "9" },
        { label: "Paragraph", value: "11" },
      ],
      table: {
        columns: ["Keyword", "Format", "Owner", "ShelfSEO action"],
        rows: [
          ["how to clean waterproof trail shoes", "List", "rival guide", "HowTo schema"],
          ["waterproof trail shoe returns", "Paragraph", "Gap", "Policy FAQ"],
        ],
      },
      insights: ["Match snippet format with real policy/product copy only."],
    }),

  "share-of-voice": (tool) =>
    base(tool, {
      subtitle: "US organic SoV · tracked KW set",
      estimatedCostCents: 3,
      metrics: [
        { label: "Your SoV", value: "11%" },
        { label: "Leader SoV", value: "34%" },
        { label: "Tracked KW", value: "80" },
        { label: "Top 10 rate", value: "19%" },
      ],
      table: {
        columns: ["Domain", "SoV", "Top 3", "Avg pos"],
        rows: [
          [rivals[0], "34%", 28, 6.2],
          [rivals[1], "27%", 21, 8.1],
          [domain, "11%", 6, 14.4],
        ],
      },
      insights: ["Close SoV with Keyword Gap hubs + Agent Readiness for AI shopping."],
    }),

  "ai-brand-performance": (tool) =>
    base(tool, {
      subtitle: "AI brand narrative · Northline (US)",
      estimatedCostCents: 3,
      metrics: [
        { label: "Brand SoV (AI)", value: "9%" },
        { label: "Sentiment +", value: "68%" },
        { label: "Themes tracked", value: "12" },
        { label: "Negatives", value: "2" },
      ],
      table: {
        columns: ["Theme", "AI mentions", "Tone", "Action"],
        rows: [
          ["Waterproofing", "High", "Mixed", "FAQ + specs"],
          ["Fit / wide feet", "Med", "Positive", "Size guide schema"],
          ["Returns friction", "Low", "Negative", "Policy no-code"],
        ],
      },
      insights: ["Never invent star ratings — ground FAQ answers in real review themes."],
    }),

  "ai-competitor-research": (tool) =>
    base(tool, {
      subtitle: "AI cites · you vs 3 rivals",
      estimatedCostCents: 4,
      metrics: [
        { label: "Prompts compared", value: "40" },
        { label: "You win", value: "3" },
        { label: "Rival wins", value: "28" },
        { label: "Ties / none", value: "9" },
      ],
      table: {
        columns: ["Prompt", "Winner", "Your status", "Fix"],
        rows: [
          ["Best waterproof trail under $150", rivals[0], "Missing", "Offer + FAQ"],
          ["Trail shoe for mud", rivals[1], "Mention only", "Spec schema"],
          ["Meridian waterproof review", domain, "Cited", "Keep fresh"],
        ],
      },
      insights: ["Clone citation patterns into ShelfSEO patches with live catalog props only."],
    }),

  "chatgpt-citations": (tool) =>
    base(tool, {
      subtitle: "ChatGPT-style answers · category prompts",
      estimatedCostCents: 3,
      metrics: [
        { label: "Prompts tested", value: "30" },
        { label: "Brand mentioned", value: "4" },
        { label: "URL cited", value: "0" },
        { label: "Rival cited", value: "19" },
      ],
      table: {
        columns: ["Prompt", "Mention?", "Cited URL", "Gap"],
        rows: [
          ["Best waterproof trail shoe", "No", rivals[0], "Public specs"],
          ["Northline Meridian review", "Yes", "—", "Structured facts"],
          ["Trail shoe return policy", "No", "—", "Policy page"],
        ],
      },
      insights: ["Agents need quoteable public facts — prices must stay catalog-bound."],
    }),

  "gemini-visibility": (tool) =>
    base(tool, {
      subtitle: "Gemini / AI Mode · US shopping",
      estimatedCostCents: 3,
      metrics: [
        { label: "Visibility", value: "Low" },
        { label: "Policy cite-ready", value: "Fail" },
        { label: "Offer clarity", value: "Partial" },
        { label: "vs rival", value: "-18" },
      ],
      table: {
        columns: ["Signal", "You", "Best rival", "ShelfSEO"],
        rows: [
          ["MerchantReturnPolicy", "Missing", "Present", "No-code + schema"],
          ["Offer availability", "Static", "Live", "Catalog bind"],
          ["LocalBusiness NAP", "OK", "OK", "Keep sync"],
        ],
      },
      insights: ["Align return + Offer details with what Gemini can safely cite."],
    }),

  "perplexity-mentions": (tool) =>
    base(tool, {
      subtitle: "Perplexity-style citations · sample",
      estimatedCostCents: 2,
      metrics: [
        { label: "Mentions", value: "5" },
        { label: "Citations", value: "1" },
        { label: "Rival domains", value: "8" },
        { label: "Spec pages", value: "Weak" },
      ],
      table: {
        columns: ["Query cluster", "Cited domain", "Page type", "Action"],
        rows: [
          ["Waterproof trail runners", rivals[0], "Guide", "Spec hub"],
          ["Wide-fit trail shoe", "review.example", "Roundup", "PDP FAQ"],
          ["Meridian trail", domain, "PDP", "Enrich props"],
        ],
      },
      insights: ["Publish verifiable spec pages — bind every claim to catalog props."],
    }),

  "people-also-ask": (tool) =>
    base(tool, {
      subtitle: "US PAA · waterproof trail shoes",
      estimatedCostCents: 2,
      metrics: [
        { label: "Questions", value: "48" },
        { label: "Mapped to FAQ", value: "6" },
        { label: "High commercial", value: "14" },
        { label: "Schema ready", value: "2" },
      ],
      table: {
        columns: ["Question", "Intent", "On site?", "Action"],
        rows: [
          ["Are waterproof trail shoes breathable?", "Info", "Partial", "FAQ block"],
          ["How long do waterproof trail shoes last?", "Info", "No", "Guide FAQ"],
          ["Can I machine wash waterproof shoes?", "Info", "No", "Care HowTo"],
        ],
      },
      insights: ["Generate FAQPage JSON-LD only from real attrs / review themes."],
    }),

  "intent-analyzer": (tool) =>
    base(tool, {
      subtitle: "US Google intent mix · trail footwear",
      estimatedCostCents: 2,
      metrics: [
        { label: "Transactional", value: "31%" },
        { label: "Commercial", value: "44%" },
        { label: "Informational", value: "22%" },
        { label: "Navigational", value: "3%" },
      ],
      table: {
        columns: ["Keyword", "Intent", "Volume", "Landing"],
        rows: [
          ["buy waterproof trail shoes", "Transactional", "1.9k", "Collection"],
          ["best waterproof trail runners", "Commercial", "6.4k", "Guide → PDP"],
          ["how waterproofing works", "Informational", "880", "Guide"],
        ],
      },
      insights: ["Route transactional intent to PDPs; guides only for informational clusters."],
    }),

  "content-decay": (tool) =>
    base(tool, {
      subtitle: "US organic decay · last 90 days",
      estimatedCostCents: 2,
      metrics: [
        { label: "Decaying URLs", value: "11" },
        { label: "Clicks lost (est.)", value: "2.4k" },
        { label: "Refresh candidates", value: "7" },
        { label: "Consolidate", value: "2" },
      ],
      table: {
        columns: ["URL", "Δ clicks", "Cause", "Action"],
        rows: [
          ["/guides/waterproof-trail-shoes", "-38%", "Stale claims", "Refresh props"],
          ["/collections/trail-running", "-12%", "Title CTR", "Meta patch"],
          ["/blog/gore-tex-myths", "-61%", "Thin", "Consolidate"],
        ],
      },
      insights: ["Refresh with props-safe copy diffs — no hallucinated claims."],
    }),

  "eeat-trust": (tool) =>
    base(tool, {
      subtitle: "E-E-A-T trust · storefront sample",
      estimatedCostCents: 2,
      metrics: [
        { label: "Trust score", value: "61/100" },
        { label: "About clarity", value: "Pass" },
        { label: "Policy depth", value: "Warn" },
        { label: "Author signals", value: "Weak" },
      ],
      table: {
        columns: ["Signal", "Status", "Fix"],
        rows: [
          ["About / brand story", "Pass", "Keep"],
          ["Return / shipping policy", "Warn", "No-code expand"],
          ["Review authenticity", "Pass", "No invented counts"],
          ["Expert bylines on guides", "Fail", "Real author TODO"],
        ],
      },
      insights: ["Surface About/policy from real store config — never invent credentials."],
    }),

  "gsc-insights": (tool) =>
    base(tool, {
      subtitle: "GSC-style opportunities (sample until OAuth)",
      estimatedCostCents: 2,
      metrics: [
        { label: "Queries", value: "1,284" },
        { label: "Impr. no click", value: "186" },
        { label: "Pos 8–20", value: "94" },
        { label: "CTR lifts", value: "41" },
      ],
      table: {
        columns: ["Query", "Impr.", "CTR", "Action"],
        rows: [
          ["waterproof trail shoe", "12.4k", "1.8%", "Title/meta"],
          ["meridian trail running", "3.1k", "4.2%", "Keep"],
          ["trail shoe returns", "890", "0.6%", "Policy FAQ"],
        ],
      },
      insights: ["Patch titles/meta on high-impression, weak-CTR queries first."],
    }),

  "us-local-grid": (tool) =>
    base(tool, {
      subtitle: "US Maps grid · Denver metro sample",
      estimatedCostCents: 3,
      metrics: [
        { label: "Avg pack pos", value: "6.8" },
        { label: "Top 3 cells", value: "18%" },
        { label: "NAP consistency", value: "Warn" },
        { label: "GBP completeness", value: "72%" },
      ],
      table: {
        columns: ["Grid cell", "Pack pos", "Category", "Issue"],
        rows: [
          ["Downtown", "3", "Outdoor retail", "OK"],
          ["Suburbs N", "9", "Sporting goods", "NAP mismatch"],
          ["Airport corridor", "—", "—", "Weak GBP photos"],
        ],
      },
      insights: ["Sync NAP + LocalBusiness schema from one ground-truth store config."],
    }),

  "mobile-usability": (tool) =>
    base(tool, {
      subtitle: "Mobile UX · Meridian PDP",
      estimatedCostCents: 2,
      metrics: [
        { label: "Mobile score", value: "74" },
        { label: "Tap targets", value: "Warn" },
        { label: "Viewport", value: "Pass" },
        { label: "Interstitials", value: "Risk" },
      ],
      table: {
        columns: ["Issue", "Severity", "Fix"],
        rows: [
          ["Add-to-cart too close to wishlist", "Med", "Spacing diff"],
          ["Promo modal on load", "High", "Delay / dismiss"],
          ["Font scale on specs", "Low", "Typography"],
        ],
      },
      insights: ["Fix mobile layout diffs that block conversion — no inventing CDN keys."],
    }),

  "index-coverage": (tool) =>
    base(tool, {
      subtitle: "Indexability · US storefront sample",
      estimatedCostCents: 2,
      metrics: [
        { label: "Indexable", value: "842" },
        { label: "Blocked", value: "64" },
        { label: "Soft 404", value: "7" },
        { label: "Canonical clash", value: "11" },
      ],
      table: {
        columns: ["URL pattern", "Issue", "Impact", "Fix"],
        rows: [
          ["/products/*?variant=", "Param indexed", "High", "Canonical"],
          ["/collections/outdated", "Soft 404", "Med", "301 / noindex"],
          ["/cart", "Should noindex", "Low", "Robots"],
        ],
      },
      insights: ["Repair canonical/noindex on money PDPs before AI crawlers skip them."],
    }),

  "competitor-content-score": (tool) =>
    base(tool, {
      subtitle: "Content score vs US SERP rivals",
      estimatedCostCents: 3,
      metrics: [
        { label: "Your score", value: "54" },
        { label: "Top rival", value: "78" },
        { label: "Missing topics", value: "9" },
        { label: "Props-safe fixes", value: "6" },
      ],
      table: {
        columns: ["Topic", "Rival coverage", "You", "Safe?"],
        rows: [
          ["Waterproof membrane type", "Yes", "Partial", "Yes — catalog"],
          ["Grip / outsole rubber", "Yes", "Missing", "Yes — props"],
          ["Lab test scores", "Yes", "Missing", "No — TODO"],
        ],
      },
      insights: ["Apply only recommendations supported by live product props."],
    }),

  "organic-competitors": (tool) =>
    base(tool, {
      subtitle: "US organic competitors · keyword footprint",
      estimatedCostCents: 3,
      metrics: [
        { label: "Competitors", value: "24" },
        { label: "Closest overlap", value: "41%" },
        { label: "Shared KW", value: "186" },
        { label: "You unique", value: "92" },
      ],
      table: {
        columns: ["Domain", "Overlap", "Common KW", "Next"],
        rows: [
          [rivals[0], "41%", 142, "Keyword Gap"],
          [rivals[1], "33%", 118, "AI cites"],
          [rivals[2], "22%", 74, "Agent Ready"],
        ],
      },
      insights: ["Queue closest SERP rivals into Keyword Gap + Agent Readiness scans."],
    }),

  "constraint-title-rewriter": (tool) =>
    base(tool, {
      subtitle: "Constraint titles · Meridian catalog (sample)",
      estimatedCostCents: 3,
      metrics: [
        { label: "SKUs scanned", value: "48" },
        { label: "Thin titles", value: "31" },
        { label: "Props-safe rewrites", value: "27" },
        { label: "TODO attrs", value: "4" },
      ],
      table: {
        columns: ["Before", "After (constraints)", "Export"],
        rows: [
          [
            "Meridian Shoe",
            "Waterproof men's trail running shoe with Vibram traction sole",
            "Shopify CSV",
          ],
          [
            "NL-MTR-42-BLK",
            `${meridianTrailShoe.name} — recycled upper, rock plate, wet ridge runs`,
            "Metafield diff",
          ],
          [
            "Trail runner",
            "TODO: add width + drop mm from catalog before rewrite",
            "Blocked",
          ],
        ],
      },
      insights: [
        "AI shoppers match multi-constraint phrases — rewrite only from live props.",
      ],
    }),

  "hallucination-guard": (tool) =>
    base(tool, {
      subtitle: "AI hallucination alerts · last 7 days (sample)",
      estimatedCostCents: 4,
      metrics: [
        { label: "Open risks", value: "5" },
        { label: "Wrong price", value: "2" },
        { label: "Fake shipping", value: "1" },
        { label: "Dead SKU stated", value: "1" },
      ],
      table: {
        columns: ["Platform", "Claim", "Truth", "Fix"],
        rows: [
          ["ChatGPT", "$99 Meridian", `$${meridianTrailShoe.price} catalog`, "Offer schema"],
          ["Gemini", "Free 1-day ship", "2–4 business days", "Shipping FAQ"],
          ["Perplexity", "NL-OLD-1 in stock", "Discontinued", "Availability FAQ"],
          ["AI Overview", "90-day returns", "TODO policy days", "ReturnPolicy"],
        ],
      },
      insights: [
        "Ship FAQPage + Offer overrides from live props — never invent return windows.",
      ],
    }),

  "persona-prompt-simulator": (tool) =>
    base(tool, {
      subtitle: "Buyer personas × AI answers (sample)",
      estimatedCostCents: 3,
      metrics: [
        { label: "Personas", value: "3" },
        { label: "#1 recommends", value: "1" },
        { label: "Footnote only", value: "4" },
        { label: "Missing", value: "4" },
      ],
      table: {
        columns: ["Persona", "Prompt", "Citation rank", "Action"],
        rows: [
          ["Price-sensitive", "Best waterproof trail under $150", "Footnote", "Offer clarity"],
          ["Gift buyer", "Trail shoe gift for muddy hikes", "#1 rival", "Gift FAQ"],
          ["B2B bulk", "Wholesale waterproof trail shoes", "Missing", "B2B policy TODO"],
        ],
      },
      insights: ["Persona-winning facts lift citation rank — bind to real catalog only."],
    }),

  "citation-seeding-finder": (tool) =>
    base(tool, {
      subtitle: "Off-site sources LLMs cite · trail footwear",
      estimatedCostCents: 3,
      metrics: [
        { label: "Sources found", value: "36" },
        { label: "Reddit threads", value: "11" },
        { label: "YouTube reviews", value: "8" },
        { label: "Listicles", value: "17" },
      ],
      table: {
        columns: ["Source", "Type", "Cited by AI?", "Action"],
        rows: [
          ["r/TrailRunning waterproof picks", "Reddit", "Yes", "Earn mention"],
          ["YouTube: mud test 2026", "Video", "Yes", "Seed product"],
          ["besttrail.example roundup", "Listicle", "Yes", "Outreach"],
          ["Your PDP reviews only", "On-site", "Weak", "Grow off-site"],
        ],
      },
      insights: [
        "Third-party consensus beats 40 on-site reviews — never invent review counts.",
      ],
    }),

  "ai-answer-ad-monitor": (tool) =>
    base(tool, {
      subtitle: "Sponsored cards inside AI answers (sample)",
      estimatedCostCents: 3,
      metrics: [
        { label: "Prompts watched", value: "25" },
        { label: "Rival ads seen", value: "7" },
        { label: "Your ads", value: "0" },
        { label: "Organic cite rate", value: "12%" },
      ],
      table: {
        columns: ["Prompt", "Sponsored", "Advertiser", "Organic winner"],
        rows: [
          ["Best waterproof trail shoe", "Yes", rivals[0], "Listicle"],
          ["Trail runners under $150", "Yes", rivals[1], "Gap"],
          ["Meridian vs Hoka", "No", "—", rivals[1]],
        ],
      },
      insights: [
        "Win unpaid cites with Agent Readiness even when rivals buy AI answer ads.",
      ],
    }),

  "bot-revenue-attribution": (tool) =>
    base(tool, {
      subtitle: "AI crawler → citation → order (sample)",
      estimatedCostCents: 2,
      metrics: [
        { label: "GPTBot hits (7d)", value: "412" },
        { label: "PerplexityBot", value: "186" },
        { label: "Cited after fix", value: "3 prompts" },
        { label: "Attributed revenue", value: "$1,840*" },
      ],
      table: {
        columns: ["Bot", "URLs crawled", "Fix deployed", "Orders*"],
        rows: [
          ["GPTBot", "/products/meridian…", "Offer schema", 4],
          ["ClaudeBot", "/llms.txt", "AXP summary", 1],
          ["PerplexityBot", "/guides/waterproof…", "FAQ override", 2],
        ],
      },
      insights: [
        "*Sample attribution until GA4 + Shopify webhooks are bound — TODOs stay visible.",
      ],
    }),

  "information-gain-enricher": (tool) =>
    base(tool, {
      subtitle: "Info gain vs top AI-cited pages (sample)",
      estimatedCostCents: 3,
      metrics: [
        { label: "Cited rivals", value: "5" },
        { label: "Missing facts", value: "11" },
        { label: "Props-safe adds", value: "7" },
        { label: "TODO blocked", value: "4" },
      ],
      table: {
        columns: ["Data point", "Top cited page", "You", "Diff"],
        rows: [
          ["Sole stack height", "Yes", "Missing", "TODO measure"],
          ["Outsole compound", "Yes", "Partial", "Vibram prop"],
          ["Real-world mud test", "Yes", "Missing", "TODO / no invent"],
          ["Size / width chart", "Yes", "Missing", "Metafield"],
          ["Compatibility (gaiters)", "Yes", "Gap", "Related SKUs"],
        ],
      },
      insights: [
        "AI skips generic rewrites — ship unique specs from catalog only.",
      ],
    }),

  "local-ai-grid": (tool) =>
    base(tool, {
      subtitle: "Local AI + Map Pack · multi-city sample",
      estimatedCostCents: 3,
      metrics: [
        { label: "Cities tracked", value: "8" },
        { label: "AI local mentions", value: "3" },
        { label: "Map Pack top 3", value: "2/8" },
        { label: "NAP issues", value: "4" },
      ],
      table: {
        columns: ["City", "AI recommend?", "Map Pack", "Issue"],
        rows: [
          ["Denver", "Rival", "4", "Delivery zone vague"],
          ["Boulder", "You footnote", "2", "OK"],
          ["Austin", "Missing", "—", "No LocalBusiness"],
          ["Seattle", "Rival", "7", "NAP mismatch"],
        ],
      },
      insights: [
        "Sync LocalBusiness + delivery areas from one store config — no invented NAP.",
      ],
    }),

  "ai-sentiment-narrative": (tool) =>
    base(tool, {
      subtitle: "AI narrative themes · Owned / Earned / Third-party",
      estimatedCostCents: 3,
      metrics: [
        { label: "Themes", value: "14" },
        { label: "Positive", value: "9" },
        { label: "Negative", value: "5" },
        { label: "Third-party weight", value: "High" },
      ],
      table: {
        columns: ["Theme", "Tone", "Source mix", "Priority"],
        rows: [
          ["Fast shipping", "Positive", "Earned + Owned", "Keep FAQ"],
          ["Expensive", "Negative", "Third-party", "Value props"],
          ["Grip in mud", "Mixed", "YouTube / Reddit", "Seed reviews"],
          ["Returns friction", "Negative", "Trustpilot-style", "Policy proof"],
        ],
      },
      insights: [
        "Prioritize fresh social proof on threads AI already cites — never invent stars.",
      ],
    }),

  "content-gap": (tool) =>
    base(tool, {
      subtitle: `Content gap sample · ${domain}`,
      estimatedCostCents: 3,
      metrics: [
        { label: "Missing topics", value: "18" },
        { label: "Rival pages", value: "42" },
        { label: "Quick wins", value: "6" },
        { label: "Catalog fit", value: "High" },
      ],
      table: {
        columns: ["Topic", "Rival", "Your page", "Next step"],
        rows: [
          ["Waterproof trail shoes", "gearwire.example", "Missing", "Add collection guide"],
          ["Gaiter sizing", "outdoorlab.example", "Thin", "Expand PDP FAQ"],
          ["Mud traction test", "runnersedge.example", "Missing", "Write a real test note"],
        ],
      },
      insights: ["Only add pages that match products already in the catalog."],
    }),

  "seo-brief": (tool) =>
    base(tool, {
      subtitle: `SEO brief sample · ${domain}`,
      estimatedCostCents: 2,
      metrics: [
        { label: "Primary intent", value: "Buy" },
        { label: "Outline sections", value: "7" },
        { label: "FAQ items", value: "5" },
        { label: "Schema", value: "Product" },
      ],
      table: {
        columns: ["Section", "What to cover", "Source"],
        rows: [
          ["Title", "Product name, waterproof claim, brand", "Catalog props"],
          ["Intro", "Who the shoe is for and the trail use", "Product description"],
          ["FAQ", "Fit, waterproofing, return window", "Store policy"],
        ],
      },
      insights: ["Keep every claim tied to a catalog field or a published policy."],
    }),

  "content-optimizer": (tool) =>
    base(tool, {
      subtitle: `Content optimizer sample · ${domain}`,
      estimatedCostCents: 2,
      metrics: [
        { label: "Page score", value: "68" },
        { label: "Missing terms", value: "4" },
        { label: "Title length", value: "48" },
        { label: "Readability", value: "OK" },
      ],
      table: {
        columns: ["Check", "Now", "Suggested fix"],
        rows: [
          ["Title", "Meridian Shoe", "Add waterproof and trail use"],
          ["H1", "Matches title", "Keep one H1"],
          ["Body", "No fit notes", "Add sizing from the catalog"],
        ],
      },
      insights: ["Rewrite from product facts already on the page."],
    }),

  "ai-article-outline": (tool) =>
    base(tool, {
      subtitle: `Article outline sample · ${domain}`,
      estimatedCostCents: 2,
      metrics: [
        { label: "Sections", value: "6" },
        { label: "Questions", value: "4" },
        { label: "Internal links", value: "3" },
        { label: "Draft status", value: "Outline" },
      ],
      table: {
        columns: ["Heading", "Purpose", "Link"],
        rows: [
          ["Who this shoe fits", "Match buyer intent", "/collections/trail-running"],
          ["Waterproof care", "Answer a common question", "/guides/waterproof-trail-shoes"],
          ["Compare gaiters", "Help the next click", "/products/ridge-gaiters-pro"],
        ],
      },
      insights: ["Outline first. Write the draft only from verified product details."],
    }),

  "advertising-research": (tool) =>
    base(tool, {
      subtitle: `Ad research sample · ${domain}`,
      estimatedCostCents: 3,
      metrics: [
        { label: "Ad keywords", value: "24" },
        { label: "Rival ads", value: "9" },
        { label: "Avg. CPC", value: "$1.40" },
        { label: "Top intent", value: "Buy" },
      ],
      table: {
        columns: ["Keyword", "CPC", "Rival ad", "Landing page"],
        rows: [
          ["waterproof trail shoes", "$1.80", "gearwire.example", "/collections/trail-running"],
          ["men's trail runners", "$1.20", "runnersedge.example", "/products/meridian-trail-running-shoe"],
          ["hiking gaiters", "$0.90", "outdoorlab.example", "/products/ridge-gaiters-pro"],
        ],
      },
      insights: ["Send paid clicks to the page that already matches the query."],
    }),

  "pla-research": (tool) =>
    base(tool, {
      subtitle: `Shopping ads sample · ${domain}`,
      estimatedCostCents: 3,
      metrics: [
        { label: "Products seen", value: "12" },
        { label: "Missing GTIN", value: "3" },
        { label: "Price shown", value: "Yes" },
        { label: "Feed health", value: "Watch" },
      ],
      table: {
        columns: ["Product", "Shopping title", "Issue", "Fix"],
        rows: [
          ["Meridian Trail", "Trail shoe", "Title too thin", "Add waterproof + brand"],
          ["Ridge Gaiters", "Gaiters", "No size", "Bind size from catalog"],
          ["Storm Shell", "Jacket", "Image crop", "Use the main product photo"],
        ],
      },
      insights: ["Shopping titles should use the real product name and attributes."],
    }),

  "map-rank-tracker": (tool) =>
    base(tool, {
      subtitle: "Map rank sample · Jackson Heights grid",
      estimatedCostCents: 3,
      metrics: [
        { label: "Grid points", value: "9" },
        { label: "Top 3", value: "4" },
        { label: "Not found", value: "2" },
        { label: "Best rank", value: "2" },
      ],
      table: {
        columns: ["Area", "Query", "Map rank", "Note"],
        rows: [
          ["Jackson Heights", "seo agency queens", "2", "Near the office"],
          ["Astoria", "seo agency queens", "6", "Weaker outside the neighborhood"],
          ["Manhattan", "seo agency nyc", "—", "Not in the local pack"],
        ],
      },
      insights: ["Track the neighborhoods you actually serve. Do not invent a second office."],
    }),

  "gbp-checklist": (tool) =>
    base(tool, {
      subtitle: "Google Business Profile checklist sample",
      estimatedCostCents: 1,
      metrics: [
        { label: "Complete", value: "8/12" },
        { label: "Photos", value: "Needed" },
        { label: "Hours", value: "Set" },
        { label: "Categories", value: "2" },
      ],
      table: {
        columns: ["Item", "Status", "Action"],
        rows: [
          ["Name, address, phone", "Match", "Keep the Jackson Heights address"],
          ["Hours", "Set", "Confirm holiday hours"],
          ["Photos", "Few", "Add real storefront photos"],
          ["Services", "Partial", "List SEO, websites, and apps"],
        ],
      },
      insights: ["Use the real business name, address, and phone. Do not add a fake location."],
    }),

  "review-themes": (tool) =>
    base(tool, {
      subtitle: "Review theme sample · public reviews only",
      estimatedCostCents: 2,
      metrics: [
        { label: "Themes", value: "5" },
        { label: "Positive", value: "3" },
        { label: "Needs reply", value: "2" },
        { label: "Rating shown", value: "Sample" },
      ],
      table: {
        columns: ["Theme", "Tone", "What customers mention", "Reply"],
        rows: [
          ["Clear report", "Positive", "Mistakes were easy to see", "Thank them"],
          ["Slow follow-up", "Negative", "Wanted a call back sooner", "Reply with the real timeline"],
          ["Local help", "Positive", "Jackson Heights office", "Keep the address accurate"],
        ],
      },
      insights: ["Reply from real reviews only. Never invent stars or quotes."],
    }),

  "social-competitors": (tool) =>
    base(tool, {
      subtitle: `Social competitor sample · ${domain}`,
      estimatedCostCents: 2,
      metrics: [
        { label: "Rivals watched", value: "3" },
        { label: "Post themes", value: "6" },
        { label: "Your gaps", value: "2" },
        { label: "Best channel", value: "Instagram" },
      ],
      table: {
        columns: ["Rival", "Theme", "Cadence", "Idea to test"],
        rows: [
          ["gearwire.example", "Trail tests", "Weekly", "Show a real product test"],
          ["outdoorlab.example", "Fit guides", "Twice a month", "Publish a sizing guide"],
          ["runnersedge.example", "Customer photos", "Weekly", "Ask for permission first"],
        ],
      },
      insights: ["Use competitor themes as ideas. Do not copy their posts or photos."],
    }),

  "traffic-analytics": (tool) =>
    base(tool, {
      subtitle: `Traffic sample · ${domain}`,
      estimatedCostCents: 3,
      metrics: [
        { label: "Est. visits", value: "18,400" },
        { label: "Organic share", value: "62%" },
        { label: "Top page", value: "PDP" },
        { label: "Change", value: "+4%" },
      ],
      table: {
        columns: ["Page", "Est. visits", "Source", "Note"],
        rows: [
          ["/products/meridian-trail-running-shoe", "4,200", "Organic", "Main product page"],
          ["/collections/trail-running", "3,100", "Organic", "Collection page"],
          ["/guides/waterproof-trail-shoes", "1,600", "Organic", "Guide supports the PDP"],
        ],
      },
      insights: ["These figures are a sample. Live traffic needs the connected analytics account."],
    }),

  "market-overview": (tool) =>
    base(tool, {
      subtitle: `Market sample · trail footwear`,
      estimatedCostCents: 3,
      metrics: [
        { label: "Rivals", value: "4" },
        { label: "Your share", value: "11%" },
        { label: "Leader", value: "22%" },
        { label: "Trend", value: "Flat" },
      ],
      table: {
        columns: ["Domain", "Est. share", "Strong page", "Gap"],
        rows: [
          ["shop.salomon.example", "22%", "Trail collection", "Brand demand"],
          ["www.hoka.example", "18%", "Road-to-trail", "Comfort queries"],
          [domain, "11%", "Meridian PDP", "Non-brand guides"],
        ],
      },
      insights: ["Treat market share as an estimate, then check the pages that win the clicks."],
    }),

  "bulk-analysis": (tool) =>
    base(tool, {
      subtitle: "Bulk analysis sample · rival domains",
      estimatedCostCents: 3,
      metrics: [
        { label: "Domains", value: "4" },
        { label: "Weak pages", value: "7" },
        { label: "Strong pages", value: "5" },
        { label: "Ready to review", value: "3" },
      ],
      table: {
        columns: ["Domain", "Authority", "Organic pages", "Priority"],
        rows: [
          ["shop.salomon.example", "62", "840", "Watch"],
          ["www.hoka.example", "58", "610", "Watch"],
          ["gearwire.example", "41", "190", "Review gaps"],
        ],
      },
      insights: ["Start with the rival pages that already get traffic."],
    }),

  "keyword-manager": (tool) =>
    base(tool, {
      subtitle: `Keyword list sample · ${domain}`,
      estimatedCostCents: 2,
      metrics: [
        { label: "Saved lists", value: "3" },
        { label: "Keywords", value: "46" },
        { label: "Tagged PDPs", value: "12" },
        { label: "Needs volume", value: "8" },
      ],
      table: {
        columns: ["List", "Keyword", "Tag", "Target page"],
        rows: [
          ["Trail PDPs", "waterproof trail shoes", "PDP", "/products/meridian-trail-running-shoe"],
          ["Collections", "trail running shoes", "Collection", "/collections/trail-running"],
          ["Guides", "how to waterproof shoes", "Guide", "/guides/waterproof-trail-shoes"],
        ],
      },
      insights: ["Keep one target page for each keyword list."],
    }),

  "batch-keyword-analysis": (tool) =>
    base(tool, {
      subtitle: "Batch keyword sample",
      estimatedCostCents: 2,
      metrics: [
        { label: "Keywords", value: "20" },
        { label: "With volume", value: "16" },
        { label: "High difficulty", value: "5" },
        { label: "Easy wins", value: "4" },
      ],
      table: {
        columns: ["Keyword", "Volume", "Difficulty", "Intent"],
        rows: [
          ["waterproof trail shoes", "2,400", "38", "Buy"],
          ["trail shoe sizing", "720", "22", "Learn"],
          ["best gaiters for mud", "390", "19", "Compare"],
        ],
      },
      insights: ["Batch the list, then map each keyword to one existing page."],
    }),

  "serp-features": (tool) =>
    base(tool, {
      subtitle: "SERP feature sample",
      estimatedCostCents: 2,
      metrics: [
        { label: "Queries", value: "15" },
        { label: "Snippets", value: "4" },
        { label: "People also ask", value: "9" },
        { label: "Shopping", value: "6" },
      ],
      table: {
        columns: ["Query", "Feature", "Who shows", "Your chance"],
        rows: [
          ["waterproof trail shoes", "Shopping", "Rivals", "Fix product feed"],
          ["how to clean trail shoes", "Featured snippet", "Guide site", "Answer on the guide"],
          ["trail shoes near me", "Map pack", "Local stores", "Keep the real address"],
        ],
      },
      insights: ["Match the page type to the feature Google already shows."],
    }),

  "historical-rankings": (tool) =>
    base(tool, {
      subtitle: `Ranking history sample · ${domain}`,
      estimatedCostCents: 3,
      metrics: [
        { label: "Keywords", value: "40" },
        { label: "Up", value: "11" },
        { label: "Down", value: "6" },
        { label: "Stable", value: "23" },
      ],
      table: {
        columns: ["Keyword", "30 days ago", "Now", "Change"],
        rows: [
          ["northline trail shoes", "4", "3", "Up"],
          ["waterproof trail shoes", "18", "21", "Down"],
          ["meridian trail shoe", "2", "2", "Stable"],
        ],
      },
      insights: ["Review the keywords that dropped before changing the page."],
    }),

  "log-file-analyzer": (tool) =>
    base(tool, {
      subtitle: `Crawl log sample · ${domain}`,
      estimatedCostCents: 2,
      metrics: [
        { label: "Bot hits", value: "12,480" },
        { label: "Wasted URLs", value: "860" },
        { label: "Soft 404s", value: "14" },
        { label: "PDP hits", value: "31%" },
      ],
      table: {
        columns: ["Path", "Bot hits", "Status", "Issue"],
        rows: [
          ["/products/meridian-trail-running-shoe", "920", "200", "Healthy"],
          ["/collections/trail-running?sort=price", "410", "200", "Parameter waste"],
          ["/products/old-sku", "76", "200", "Soft 404"],
        ],
      },
      insights: ["Stop bots from spending time on filter URLs and dead product pages."],
    }),

  "internal-linking": (tool) =>
    base(tool, {
      subtitle: `Internal link sample · ${domain}`,
      estimatedCostCents: 2,
      metrics: [
        { label: "Pages checked", value: "36" },
        { label: "Orphan pages", value: "3" },
        { label: "Weak PDPs", value: "5" },
        { label: "Good hubs", value: "4" },
      ],
      table: {
        columns: ["Page", "Links in", "Links out", "Fix"],
        rows: [
          ["/products/ridge-gaiters-pro", "1", "2", "Link from the trail collection"],
          ["/guides/waterproof-trail-shoes", "2", "4", "Link to the Meridian PDP"],
          ["/collections/trail-running", "8", "12", "Keep as the hub"],
        ],
      },
      insights: ["Link guides and collections to the product pages that should rank."],
    }),

  "sitemap-audit": (tool) =>
    base(tool, {
      subtitle: `Sitemap sample · ${domain}`,
      estimatedCostCents: 2,
      metrics: [
        { label: "URLs in sitemap", value: "128" },
        { label: "Missing", value: "4" },
        { label: "Non-indexable", value: "3" },
        { label: "Orphaned", value: "2" },
      ],
      table: {
        columns: ["URL", "In sitemap", "Indexable", "Issue"],
        rows: [
          ["/products/meridian-trail-running-shoe", "Yes", "Yes", "OK"],
          ["/products/ridge-gaiters-pro", "No", "Yes", "Add to sitemap"],
          ["/collections/sale?sort=price", "Yes", "No", "Remove filter URL"],
        ],
      },
      insights: ["The sitemap should list live product and collection pages only."],
    }),

  "robots-checker": (tool) =>
    base(tool, {
      subtitle: `robots.txt sample · ${domain}`,
      estimatedCostCents: 1,
      metrics: [
        { label: "File found", value: "Yes" },
        { label: "Blocked paths", value: "3" },
        { label: "Sitemap line", value: "Yes" },
        { label: "AI crawlers", value: "Allowed" },
      ],
      table: {
        columns: ["Rule", "Path", "Result", "Note"],
        rows: [
          ["Allow", "/products/", "Open", "Product pages can be crawled"],
          ["Disallow", "/cart", "Blocked", "Keep checkout paths closed"],
          ["Disallow", "/search", "Blocked", "Search results stay out of the index"],
          ["Sitemap", "/sitemap.xml", "Listed", "Crawlers can find the sitemap"],
        ],
      },
      insights: ["Block cart, account, and search paths. Leave product pages open."],
    }),

  "redirect-checker": (tool) =>
    base(tool, {
      subtitle: `Redirect sample · ${domain}`,
      estimatedCostCents: 1,
      metrics: [
        { label: "URLs checked", value: "24" },
        { label: "Clean 301", value: "18" },
        { label: "Chains", value: "2" },
        { label: "Broken", value: "1" },
      ],
      table: {
        columns: ["From", "To", "Status", "Issue"],
        rows: [
          ["/shoe", "/products/meridian-trail-running-shoe", "301", "OK"],
          ["/old-gaiters", "/sale → /products/ridge-gaiters-pro", "301", "Chain"],
          ["/discontinued-sku", "—", "404", "Point to the replacement product"],
        ],
      },
      insights: ["Send each old URL straight to the live replacement page."],
    }),

  "hreflang-audit": (tool) =>
    base(tool, {
      subtitle: `Hreflang sample · ${domain}`,
      estimatedCostCents: 2,
      metrics: [
        { label: "Pages checked", value: "20" },
        { label: "Valid pairs", value: "16" },
        { label: "Missing return", value: "3" },
        { label: "Bad codes", value: "1" },
      ],
      table: {
        columns: ["Page", "Language", "Return tag", "Issue"],
        rows: [
          ["/products/meridian-trail-running-shoe", "en-us", "Yes", "OK"],
          ["/es/products/meridian-trail-running-shoe", "es-us", "No", "Add the return tag"],
          ["/en-uk/collections/trail-running", "en-uk", "Yes", "Confirm the UK page exists"],
        ],
      },
      insights: ["Each language page must point back to the others."],
    }),

  "seo-content-template": (tool) =>
    base(tool, {
      subtitle: "Content template sample · product page",
      estimatedCostCents: 1,
      metrics: [
        { label: "Blocks", value: "6" },
        { label: "Required fields", value: "4" },
        { label: "FAQ slots", value: "3" },
        { label: "Schema", value: "Product" },
      ],
      table: {
        columns: ["Block", "Required", "Example"],
        rows: [
          ["Title", "Yes", "Product name + main use"],
          ["Short description", "Yes", "Catalog description"],
          ["Specs", "Yes", "Weight, drop, waterproof rating"],
          ["FAQ", "Yes", "Fit, care, returns"],
        ],
      },
      insights: ["Use the same blocks on every product page so missing fields are easy to spot."],
    }),

  "ai-content-drafts": (tool) =>
    base(tool, {
      subtitle: "Draft sample · needs a human review",
      estimatedCostCents: 2,
      metrics: [
        { label: "Drafts", value: "3" },
        { label: "Ready to edit", value: "2" },
        { label: "Needs facts", value: "1" },
        { label: "Published", value: "0" },
      ],
      table: {
        columns: ["Draft", "Page", "Status", "Review"],
        rows: [
          ["Meridian PDP intro", "Product", "Ready to edit", "Check waterproof claim"],
          ["Trail collection blurb", "Collection", "Ready to edit", "Check product count"],
          ["Return policy FAQ", "Policy", "Needs facts", "Use the real return window"],
        ],
      },
      insights: ["A draft stays unpublished until someone checks the facts."],
    }),

  "ppc-keyword-tool": (tool) =>
    base(tool, {
      subtitle: "PPC keyword sample",
      estimatedCostCents: 2,
      metrics: [
        { label: "Keywords", value: "30" },
        { label: "Buy intent", value: "14" },
        { label: "Avg. CPC", value: "$1.35" },
        { label: "Negatives", value: "6" },
      ],
      table: {
        columns: ["Keyword", "CPC", "Intent", "Use"],
        rows: [
          ["buy waterproof trail shoes", "$1.90", "Buy", "Product campaign"],
          ["trail shoes vs hiking boots", "$0.80", "Compare", "Guide campaign"],
          ["free trail shoes", "$0.20", "Poor fit", "Add as a negative"],
        ],
      },
      insights: ["Bid on queries that match a page you can actually sell from."],
    }),

  "display-advertising": (tool) =>
    base(tool, {
      subtitle: "Display ad sample",
      estimatedCostCents: 2,
      metrics: [
        { label: "Placements", value: "8" },
        { label: "Rival ads", value: "5" },
        { label: "Brand safe", value: "6" },
        { label: "Skip", value: "2" },
      ],
      table: {
        columns: ["Placement", "Rival", "Fit", "Note"],
        rows: [
          ["outdoorlab.example", "Yes", "Good", "Trail readers"],
          ["gearwire.example", "Yes", "Good", "Gear reviews"],
          ["coupon-spam.example", "No", "Poor", "Skip this placement"],
        ],
      },
      insights: ["Keep display ads on sites that match the product."],
    }),

  "listing-management": (tool) =>
    base(tool, {
      subtitle: "Listing sample · name, address, phone",
      estimatedCostCents: 1,
      metrics: [
        { label: "Listings", value: "6" },
        { label: "Matching", value: "4" },
        { label: "Mismatch", value: "2" },
        { label: "Missing", value: "0" },
      ],
      table: {
        columns: ["Directory", "Name", "Phone", "Status"],
        rows: [
          ["Google", "ShelfSEO", "(917) 460-5550", "Match"],
          ["Bing", "ShelfSEO", "(917) 460-5550", "Match"],
          ["Old directory", "Shelf SEO Inc", "(917) 460-5550", "Name differs"],
        ],
      },
      insights: ["Use one public name, address, and phone on every listing."],
    }),

  "social-poster-calendar": (tool) =>
    base(tool, {
      subtitle: "Social calendar sample · drafts only",
      estimatedCostCents: 1,
      metrics: [
        { label: "Planned posts", value: "8" },
        { label: "This week", value: "2" },
        { label: "Needs photo", value: "3" },
        { label: "Posted", value: "0" },
      ],
      table: {
        columns: ["Day", "Channel", "Post", "Status"],
        rows: [
          ["Monday", "Instagram", "Trail shoe fit tip", "Draft"],
          ["Wednesday", "Facebook", "Guide: waterproof care", "Needs photo"],
          ["Friday", "LinkedIn", "What the free scan checks", "Draft"],
        ],
      },
      insights: ["This calendar is a plan. Nothing posts until a person approves it."],
    }),

  "serp-change-alerts": (tool) =>
    base(tool, {
      subtitle: "SERP change sample",
      estimatedCostCents: 2,
      metrics: [
        { label: "Watched queries", value: "12" },
        { label: "Changes", value: "3" },
        { label: "New rivals", value: "1" },
        { label: "Feature lost", value: "1" },
      ],
      table: {
        columns: ["Query", "Change", "When", "Action"],
        rows: [
          ["waterproof trail shoes", "Shopping pack grew", "This week", "Check the product feed"],
          ["trail shoe sizing", "Snippet changed", "This week", "Update the guide answer"],
          ["northline trail shoes", "New rival ad", "Yesterday", "Review the brand query"],
        ],
      },
      insights: ["Look at the page that lost the feature before rewriting anything else."],
    }),

  "traffic-journey": (tool) =>
    base(tool, {
      subtitle: `Journey sample · ${domain}`,
      estimatedCostCents: 2,
      metrics: [
        { label: "Paths", value: "5" },
        { label: "Start on guide", value: "34%" },
        { label: "Reach PDP", value: "21%" },
        { label: "Drop before cart", value: "High" },
      ],
      table: {
        columns: ["Step", "Page", "Next step", "Drop"],
        rows: [
          ["1", "/guides/waterproof-trail-shoes", "Open the PDP", "28%"],
          ["2", "/products/meridian-trail-running-shoe", "Add to cart", "41%"],
          ["3", "/cart", "Checkout", "18%"],
        ],
      },
      insights: ["Fix the step where the most visitors leave."],
    }),
};

export function buildToolPayload(slug: string): ToolPayload | null {
  const tool = getTool(slug);
  if (!tool) return null;
  const build = builders[slug];
  if (!build) {
    return base(tool, {
      subtitle: tool.summary,
      estimatedCostCents: 2,
      metrics: [
        { label: "Preview", value: "Sample" },
        { label: "Live site", value: "After login" },
      ],
      table: {
        columns: ["Check", "Sample result", "What to do"],
        rows: [[tool.name, "Sample preview", "Log in and open the saved report for a live result"]],
      },
      insights: [tool.summary],
    });
  }
  return build(tool);
}

export function listToolPayloads() {
  return tools.map((t) => buildToolPayload(t.slug)!);
}
