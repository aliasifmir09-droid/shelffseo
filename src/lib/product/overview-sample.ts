/** Sample Overview data — labeled demo; not a verified customer outcome. */

export type KpiDef = {
  id: string;
  label: string;
  value: string;
  delta: string;
  up: boolean;
  href: string;
  spark: number[];
  definition: {
    source: string;
    range: string;
    calculation: string;
    confidence: "high" | "medium" | "modeled";
  };
};

export type PriorityAction = {
  id: string;
  severity: "critical" | "high" | "medium" | "low";
  surface: "Google" | "AI" | "Commerce" | "Performance" | "Local";
  title: string;
  evidence: string;
  impact: string;
  action: string;
  owner: string;
  due: string;
  fixHref: string;
};

export type ActivityItem = {
  id: string;
  kind: "finding" | "approved" | "shipped" | "rescanned";
  label: string;
  at: string;
};

export const overviewSample = {
  site: "Sample Retail Co. (fictional)",
  domain: "sample.example",
  note: "Fictional demo data — not a live customer workspace or verified revenue.",
  lastScan: "Today · 09:14 UTC",
  kpis: [
    {
      id: "visibility",
      label: "Visibility score",
      value: "72",
      suffix: "/100",
      delta: "+8 vs prior 28d",
      up: true,
      href: "/visibility",
      spark: [58, 60, 61, 64, 66, 68, 70, 72],
      definition: {
        source: "ShelfSEO weighted index (sample)",
        range: "Last 28 days",
        calculation:
          "0.35 Google rankings + 0.25 AI mentions/citations + 0.25 technical health + 0.15 commerce readiness",
        confidence: "modeled" as const,
      },
    },
    {
      id: "sov",
      label: "Google share of voice",
      value: "18.4%",
      suffix: "",
      delta: "+2.1 pts",
      up: true,
      href: "/visibility?tab=google",
      spark: [14, 15, 15.5, 16, 16.8, 17.2, 17.9, 18.4],
      definition: {
        source: "Tracked keyword set (sample SERP)",
        range: "Last 28 days · US · Desktop",
        calculation: "Share of tracked SERP visibility across selected keywords",
        confidence: "medium" as const,
      },
    },
    {
      id: "ai-mention",
      label: "AI mention rate",
      value: "41%",
      suffix: "",
      delta: "+9 pts",
      up: true,
      href: "/visibility?tab=ai",
      spark: [28, 30, 31, 33, 35, 37, 39, 41],
      definition: {
        source: "Tracked prompts across selected models (sample)",
        range: "Last 28 days",
        calculation: "% of prompts where brand is mentioned",
        confidence: "medium" as const,
      },
    },
    {
      id: "citation",
      label: "Citation share",
      value: "12.8%",
      suffix: "",
      delta: "+3.4 pts",
      up: true,
      href: "/visibility?tab=ai",
      spark: [8, 8.5, 9, 9.8, 10.5, 11.2, 12, 12.8],
      definition: {
        source: "AI answer citations vs tracked competitors (sample)",
        range: "Last 28 days",
        calculation: "Share of citations earned ÷ competitor set",
        confidence: "modeled" as const,
      },
    },
    {
      id: "opportunities",
      label: "Est. opportunities",
      value: "36",
      suffix: "",
      delta: "12 new",
      up: true,
      href: "/visibility?tab=opportunities",
      spark: [22, 24, 25, 27, 29, 31, 33, 36],
      definition: {
        source: "Ranking + content + product issues (sample)",
        range: "Open findings",
        calculation:
          "Count of high-intent gaps — labeled estimated opportunity, not booked revenue",
        confidence: "modeled" as const,
      },
    },
    {
      id: "fix-impact",
      label: "Fix impact available",
      value: "+23",
      suffix: " pts",
      delta: "14 fixes",
      up: true,
      href: "/fixes",
      spark: [10, 12, 14, 16, 18, 19, 21, 23],
      definition: {
        source: "Approved recommendation models (sample)",
        range: "Open fix queue",
        calculation:
          "Sum of estimated visibility-point impact from actionable fixes",
        confidence: "modeled" as const,
      },
    },
  ],
  trend: {
    labels: ["W1", "W2", "W3", "W4"],
    google: [62, 65, 68, 71],
    ai: [48, 52, 58, 64],
    commerce: [40, 44, 50, 56],
  },
  wins: [
    { topic: "Shopify analytics comparison", surface: "AI", detail: "Cited in 3/5 ChatGPT runs" },
    { topic: "waterproof trail shoes", surface: "Google", detail: "Avg position 8 → 4" },
    { topic: "Product FAQ schema", surface: "Commerce", detail: "12 PDPs now eligible" },
  ],
  competitorWins: [
    {
      competitor: "Northline Gear",
      gap: "Owns “best trail shoes 2026” AI Overview",
      evidence: "Cited on 4/5 prompt runs",
    },
    {
      competitor: "PeakForm",
      gap: "Rich results on category SERP",
      evidence: "Price + rating markup present",
    },
  ],
  priorityActions: [
    {
      id: "schema-products",
      severity: "high" as const,
      surface: "Commerce" as const,
      title: "Product schema incomplete",
      evidence:
        "48 product URLs lack price, availability, and review markup. Three competitors display rich results for the same category.",
      impact: "+6 technical visibility pts (estimated)",
      action: "Preview Product + Offer JSON-LD diff",
      owner: "Unassigned",
      due: "This week",
      fixHref: "/fixes?focus=schema-products",
    },
    {
      id: "ai-comparison",
      severity: "critical" as const,
      surface: "AI" as const,
      title: "Missing comparison page for top prompt",
      evidence:
        "Prompt “Best analytics platform for Shopify” — brand not mentioned; 2 competitors cited.",
      impact: "+9 AI mention pts (estimated)",
      action: "Open brief + citation plan",
      owner: "Content",
      due: "Fri",
      fixHref: "/content?tab=citations",
    },
    {
      id: "canonical-clash",
      severity: "high" as const,
      surface: "Google" as const,
      title: "Canonical clash on money PDPs",
      evidence: "14 URLs self-canonical vs collection; soft-404 risk on 3.",
      impact: "+4 Google health pts (estimated)",
      action: "Preview canonical + redirect diff",
      owner: "Eng",
      due: "Mon",
      fixHref: "/fixes?focus=canonical-clash",
    },
    {
      id: "cwv-lcp",
      severity: "medium" as const,
      surface: "Performance" as const,
      title: "LCP > 2.5s on mobile PDP template",
      evidence: "Field data sample · 62nd percentile mobile LCP 3.1s",
      impact: "+2 performance pts (estimated)",
      action: "Assign image + hero fix",
      owner: "Unassigned",
      due: "Next sprint",
      fixHref: "/audit?category=performance",
    },
  ] satisfies PriorityAction[],
  latestChanges: [
    { label: "New AI mention · “Shopify SEO checklist”", at: "2h ago" },
    { label: "Rank ↑ “trail running shoes women” 11 → 7", at: "Yesterday" },
    { label: "Lost citation · Perplexity shopping prompt", at: "2d ago" },
  ],
  activity: [
    { id: "a1", kind: "finding" as const, label: "Scan found 4 new schema gaps", at: "09:14" },
    { id: "a2", kind: "approved" as const, label: "FAQ schema diff approved", at: "Yesterday" },
    { id: "a3", kind: "shipped" as const, label: "GitHub PR #842 merged (sample)", at: "Mon" },
    { id: "a4", kind: "rescanned" as const, label: "Re-scan confirmed +3 visibility", at: "Mon" },
  ] satisfies ActivityItem[],
  severityCounts: { critical: 1, high: 4, medium: 11, low: 8 },
};

export type AuditIssue = {
  id: string;
  issue: string;
  severity: PriorityAction["severity"];
  urls: number;
  category: string;
  evidence: string;
  firstDetected: string;
  lastDetected: string;
  owner: string;
  status: "open" | "in_progress" | "fixed" | "dismissed";
  fixAvailable: boolean;
  impact: string;
  why: string;
  explanation: string;
};

export const auditIssues: AuditIssue[] = [
  {
    id: "aud-schema",
    issue: "Product schema missing Offer fields",
    severity: "high",
    urls: 48,
    category: "Structured data",
    evidence: "Crawl · JSON-LD Offer.price / availability absent",
    firstDetected: "2026-11-02",
    lastDetected: "2026-12-16",
    owner: "Unassigned",
    status: "open",
    fixAvailable: true,
    impact: "+6 pts estimated",
    explanation:
      "Product pages advertise in Google and AI shopping surfaces more reliably when price and availability are machine-readable.",
    why: "Competitors already show rich results; incomplete Offer data blocks eligibility and agent readiness.",
  },
  {
    id: "aud-canonical",
    issue: "Canonical clashes on PDP vs collection",
    severity: "high",
    urls: 14,
    category: "Canonicals",
    evidence: "On-page · conflicting rel=canonical",
    firstDetected: "2026-10-18",
    lastDetected: "2026-12-15",
    owner: "Eng",
    status: "in_progress",
    fixAvailable: true,
    impact: "+4 pts estimated",
    explanation:
      "Search engines may index the wrong URL when money pages disagree on the preferred canonical.",
    why: "Dilutes rankings and confuses AI crawlers that trust canonical signals.",
  },
  {
    id: "aud-meta",
    issue: "Duplicate meta descriptions",
    severity: "medium",
    urls: 27,
    category: "Metadata",
    evidence: "Crawl · identical description hash",
    firstDetected: "2026-09-01",
    lastDetected: "2026-12-14",
    owner: "Content",
    status: "open",
    fixAvailable: true,
    impact: "+2 pts estimated",
    explanation: "Unique descriptions help CTR and clarify page purpose for retrieval systems.",
    why: "Template reuse left category and PDP copy identical.",
  },
  {
    id: "aud-index",
    issue: "Soft-404 on retired collection",
    severity: "critical",
    urls: 3,
    category: "Indexation",
    evidence: "Fetch · thin 200 with “not found” copy",
    firstDetected: "2026-12-01",
    lastDetected: "2026-12-16",
    owner: "Eng",
    status: "open",
    fixAvailable: true,
    impact: "+3 pts estimated",
    explanation: "Soft-404s waste crawl budget and can suppress related URLs.",
    why: "Retired collections still return HTTP 200 with empty grids.",
  },
  {
    id: "aud-lcp",
    issue: "Mobile LCP above 2.5s on PDP template",
    severity: "medium",
    urls: 1,
    category: "Performance",
    evidence: "CrUX sample · LCP 3.1s",
    firstDetected: "2026-11-20",
    lastDetected: "2026-12-12",
    owner: "Unassigned",
    status: "open",
    fixAvailable: false,
    impact: "+2 pts estimated",
    explanation: "Slow LCP hurts rankings and conversion on product detail pages.",
    why: "Unoptimized hero image and late font swap on mobile template.",
  },
];

export type FixItem = {
  id: string;
  title: string;
  surface: string;
  impact: number;
  confidence: number;
  urgency: number;
  effort: number;
  status: "recommended" | "awaiting_approval" | "approved" | "shipped" | "rolled_back";
  cms: "Shopify" | "GitHub" | "CMS";
  owner: string;
  file: string;
  before: string;
  after: string;
  why: string;
  expected: string;
};

export const fixQueue: FixItem[] = [
  {
    id: "fix-schema",
    title: "Add Product + Offer JSON-LD on PDP template",
    surface: "Commerce",
    impact: 6,
    confidence: 0.85,
    urgency: 0.9,
    effort: 2,
    status: "awaiting_approval",
    cms: "Shopify",
    owner: "Unassigned",
    file: "snippets/product-schema.liquid",
    before: `{% comment %} no Offer fields {% endcomment %}`,
    after: `{
  "@type": "Product",
  "name": {{ product.title | json }},
  "offers": {
    "@type": "Offer",
    "price": {{ product.price | money_without_currency | json }},
    "priceCurrency": {{ cart.currency.iso_code | json }},
    "availability": "https://schema.org/InStock"
  }
}`,
    why: "48 PDPs lack price/availability markup; competitors already win rich results.",
    expected: "+6 technical visibility pts after re-scan (estimated)",
  },
  {
    id: "fix-canonical",
    title: "Align PDP canonicals to money URL",
    surface: "Google",
    impact: 4,
    confidence: 0.8,
    urgency: 0.85,
    effort: 2,
    status: "recommended",
    cms: "GitHub",
    owner: "Eng",
    file: "app/products/[handle]/page.tsx",
    before: `alternates: { canonical: collectionUrl }`,
    after: `alternates: { canonical: productUrl }`,
    why: "14 PDPs point canonical at collection URLs.",
    expected: "+4 Google health pts (estimated)",
  },
  {
    id: "fix-faq",
    title: "Ship FAQPage schema on comparison brief",
    surface: "AI",
    impact: 5,
    confidence: 0.7,
    urgency: 0.95,
    effort: 3,
    status: "approved",
    cms: "GitHub",
    owner: "Content",
    file: "content/compare-shopify-analytics.mdx",
    before: `<!-- no FAQ schema -->`,
    after: `{ "@type": "FAQPage", "mainEntity": [ /* bound Q&A */ ] }`,
    why: "Top AI prompt lacks brand mention; FAQ extractability helps citation.",
    expected: "+9 AI mention pts potential (estimated)",
  },
];

export function fixPriority(f: FixItem): number {
  return (f.impact * f.confidence * f.urgency) / Math.max(0.5, f.effort);
}

export const aiPromptRows = [
  {
    prompt: "Best analytics platform for Shopify",
    model: "ChatGPT",
    mentioned: false,
    citation: false,
    context: "Not present",
    competitors: 3,
    next: "Strengthen comparison page",
  },
  {
    prompt: "How to fix product schema",
    model: "Google AI",
    mentioned: false,
    citation: false,
    context: "Not present",
    competitors: 2,
    next: "Publish implementation guide",
  },
  {
    prompt: "Trail running shoes with waterproof membrane",
    model: "Perplexity",
    mentioned: true,
    citation: true,
    context: "Listed in answer",
    competitors: 2,
    next: "Expand PDP FAQ for citation depth",
  },
];

export const commerceSubscores = [
  { label: "Product data", score: 18, max: 25, warnings: 12 },
  { label: "Offer accuracy", score: 16, max: 20, warnings: 4 },
  { label: "Structured data", score: 11, max: 20, warnings: 9 },
  { label: "Feed freshness", score: 8, max: 15, warnings: 3 },
  { label: "Trust and policy", score: 7, max: 10, warnings: 2 },
  { label: "Transaction path", score: 4, max: 10, warnings: 1, blocker: true },
];
