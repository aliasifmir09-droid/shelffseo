/** Sample page-audit rows — labeled demo data. */

export type PageRow = {
  id: string;
  url: string;
  health: number;
  issues: number;
  traffic: "High" | "Medium" | "Low";
  priority: "Critical" | "High" | "Medium" | "Low";
  type: "product" | "blog" | "category" | "other";
  clicks: number;
  keywords: number;
  aiCitations: number;
  issueList: string[];
  filters: string[];
};

export const pageAuditRows: PageRow[] = [
  {
    id: "p1",
    url: "/products/analytics",
    health: 42,
    issues: 8,
    traffic: "High",
    priority: "Critical",
    type: "product",
    clicks: 1248,
    keywords: 86,
    aiCitations: 0,
    issueList: [
      "Missing Product schema",
      "Title is too generic",
      "No FAQ section",
      "Three internal-link opportunities",
      "LCP is above target",
    ],
    filters: [
      "critical",
      "schema",
      "missing-title",
      "slow",
      "product",
      "high-traffic",
      "ai",
    ],
  },
  {
    id: "p2",
    url: "/pricing",
    health: 68,
    issues: 3,
    traffic: "High",
    priority: "High",
    type: "other",
    clicks: 890,
    keywords: 42,
    aiCitations: 1,
    issueList: [
      "Weak meta description",
      "Missing FAQ schema",
      "One canonical warning",
    ],
    filters: ["high-traffic", "weak-meta", "canonical", "schema"],
  },
  {
    id: "p3",
    url: "/blog/shopify-seo",
    health: 91,
    issues: 1,
    traffic: "Medium",
    priority: "Low",
    type: "blog",
    clicks: 410,
    keywords: 28,
    aiCitations: 3,
    issueList: ["One internal-link opportunity"],
    filters: ["blog"],
  },
  {
    id: "p4",
    url: "/collections/shoes",
    health: 55,
    issues: 6,
    traffic: "High",
    priority: "High",
    type: "category",
    clicks: 1560,
    keywords: 64,
    aiCitations: 0,
    issueList: [
      "Duplicate content risk",
      "Thin category copy",
      "Schema incomplete",
      "Slow mobile LCP",
    ],
    filters: [
      "category",
      "high-traffic",
      "duplicate",
      "schema",
      "slow",
      "ai",
    ],
  },
  {
    id: "p5",
    url: "/products/trail-runner",
    health: 61,
    issues: 4,
    traffic: "High",
    priority: "High",
    type: "product",
    clicks: 720,
    keywords: 33,
    aiCitations: 0,
    issueList: ["Missing Offer availability", "No review markup"],
    filters: ["product", "schema", "high-traffic"],
  },
  {
    id: "p6",
    url: "/about",
    health: 78,
    issues: 2,
    traffic: "Low",
    priority: "Medium",
    type: "other",
    clicks: 90,
    keywords: 5,
    aiCitations: 0,
    issueList: ["No internal links to money pages"],
    filters: ["no-links"],
  },
];

export const pageFilters = [
  { id: "all", label: "All pages" },
  { id: "critical", label: "Critical issues" },
  { id: "missing-title", label: "Missing title" },
  { id: "weak-meta", label: "Weak meta description" },
  { id: "duplicate", label: "Duplicate content" },
  { id: "canonical", label: "Canonical problems" },
  { id: "schema", label: "Schema problems" },
  { id: "slow", label: "Slow pages" },
  { id: "no-links", label: "No internal links" },
  { id: "ai", label: "Thin content / weak entities" },
  { id: "product", label: "Product pages" },
  { id: "blog", label: "Blog pages" },
  { id: "category", label: "Category pages" },
  { id: "high-traffic", label: "High-traffic pages" },
] as const;
