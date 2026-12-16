/** Execution-dashboard IA — Overview → Workspace (not a research-suite tool dump). */

export type ProductNavLink = {
  href: string;
  label: string;
  badge?: number;
};

export type ProductNavGroup = {
  id: string;
  title: string;
  links: ProductNavLink[];
};

export const productNav: ProductNavGroup[] = [
  {
    id: "overview",
    title: "Overview",
    links: [{ href: "/overview", label: "SEO health report" }],
  },
  {
    id: "pages",
    title: "Pages",
    links: [
      { href: "/pages", label: "Page audit", badge: 6 },
      { href: "/pages?filter=critical", label: "Critical pages" },
      { href: "/pages?filter=high-traffic", label: "High-traffic pages" },
    ],
  },
  {
    id: "visibility",
    title: "Visibility",
    links: [
      { href: "/visibility", label: "Google · AI · Commerce" },
      { href: "/visibility?tab=google", label: "Google rankings" },
      { href: "/visibility?tab=ai", label: "AI answers" },
      { href: "/visibility?tab=commerce", label: "Agentic commerce" },
      { href: "/visibility?tab=competitors", label: "Competitors" },
    ],
  },
  {
    id: "audit",
    title: "Audit",
    links: [
      { href: "/audit", label: "Site health", badge: 16 },
      { href: "/audit?category=crawlability", label: "Crawl issues" },
      { href: "/audit?category=structured-data", label: "Structured data" },
      { href: "/audit?category=performance", label: "Core Web Vitals" },
    ],
  },
  {
    id: "research",
    title: "Research",
    links: [
      { href: "/research", label: "Keywords & SERP" },
      { href: "/research?tab=competitors", label: "Competitors" },
      { href: "/research?tab=gaps", label: "Content gaps" },
      { href: "/research?tab=backlinks", label: "Backlinks" },
    ],
  },
  {
    id: "content",
    title: "Content",
    links: [
      { href: "/content", label: "Briefs & optimizer" },
      { href: "/content?tab=citations", label: "AI citation opportunities" },
    ],
  },
  {
    id: "fixes",
    title: "Fixes",
    links: [
      { href: "/fixes", label: "Recommended fixes", badge: 14 },
      { href: "/fixes?tab=diffs", label: "Code diffs" },
      { href: "/fixes?tab=approvals", label: "Approval queue", badge: 3 },
      { href: "/fixes?tab=history", label: "Deployment history" },
    ],
  },
  {
    id: "commerce",
    title: "Commerce",
    links: [
      { href: "/commerce", label: "Feed & schema health" },
      { href: "/commerce?tab=readiness", label: "Merchant / agent readiness" },
    ],
  },
  {
    id: "reports",
    title: "Reports",
    links: [
      { href: "/reports", label: "Executive & operator" },
      { href: "/reports?type=agency", label: "Agency white-label" },
    ],
  },
  {
    id: "workspace",
    title: "Workspace",
    links: [
      { href: "/workspace", label: "Sites & projects" },
      { href: "/settings", label: "Integrations & settings" },
    ],
  },
];

export const productDateRanges = [
  { id: "7d", label: "Last 7 days" },
  { id: "28d", label: "Last 28 days" },
  { id: "90d", label: "Last 90 days" },
  { id: "custom", label: "Custom" },
] as const;
