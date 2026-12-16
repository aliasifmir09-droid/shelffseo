export type NavItem = {
  href: string;
  label: string;
  description?: string;
};

/** Marketing website navigation — SEO first, with separate corporate path. */
export const primaryNav: NavItem[] = [
  { href: "/seo", label: "SEO", description: "Audits, fixes, and growth plans" },
  {
    href: "/seo/ai-search-visibility",
    label: "AI Visibility",
    description: "Mentions, citations, and gaps",
  },
  { href: "/national-seo", label: "National SEO", description: "U.S. organic growth" },
  {
    href: "/corporate",
    label: "Corporate",
    description: "Enterprise SEO, websites, software",
  },
  { href: "/websites/starter", label: "Starter Website", description: "From $1,000" },
  { href: "/pricing", label: "Pricing", description: "Local and corporate ranges" },
  { href: "/contact", label: "Contact", description: "Full lead forms" },
];

export const headerCtas = {
  primary: { href: "/audit", label: "Analyze my website" },
  secondary: {
    href: "/contact#corporate-form",
    label: "Corporate assessment",
  },
  tertiary: { href: "/websites/starter", label: "Starter website" },
} as const;

/** Product / customer dashboard navigation. */
export const dashboardNav: NavItem[] = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard?tab=seo-audit", label: "SEO Audit" },
  { href: "/dashboard?tab=pages", label: "Pages" },
  { href: "/dashboard?tab=ai-visibility", label: "AI Visibility" },
  { href: "/dashboard?tab=local-seo", label: "Local SEO" },
  { href: "/dashboard?tab=competitors", label: "Competitors" },
  { href: "/dashboard?tab=content", label: "Content" },
  { href: "/dashboard?tab=fixes", label: "Fixes" },
  { href: "/dashboard?tab=reports", label: "Reports" },
  { href: "/dashboard?tab=development-support", label: "Development Support" },
  { href: "/dashboard?tab=settings", label: "Settings" },
];

export const corporateDashboardNav: NavItem[] = [
  { href: "/corporate-dashboard", label: "Executive summary" },
  { href: "/corporate-dashboard?tab=marketing", label: "Marketing performance" },
  { href: "/corporate-dashboard?tab=seo", label: "SEO performance" },
  { href: "/corporate-dashboard?tab=ai", label: "AI visibility" },
  { href: "/corporate-dashboard?tab=technical", label: "Technical health" },
  { href: "/corporate-dashboard?tab=content", label: "Content performance" },
  { href: "/corporate-dashboard?tab=competitors", label: "Competitor comparison" },
  { href: "/corporate-dashboard?tab=conversion", label: "Conversion results" },
  { href: "/corporate-dashboard?tab=open", label: "Open work" },
  { href: "/corporate-dashboard?tab=completed", label: "Completed work" },
  { href: "/corporate-dashboard?tab=risk", label: "Risk and compliance" },
];

export const footerColumns: { title: string; links: NavItem[] }[] = [
  {
    title: "SEO & AI",
    links: [
      { href: "/seo", label: "SEO overview" },
      { href: "/national-seo", label: "National SEO" },
      { href: "/seo-fix-sprint", label: "SEO Fix Sprint" },
      { href: "/seo/ai-search-visibility", label: "AI visibility" },
      { href: "/websites/starter", label: "Website Starter from $1,000" },
      { href: "/seo-for-law-firms", label: "SEO for law firms" },
      { href: "/seo/new-york", label: "New York SEO" },
    ],
  },
  {
    title: "Corporate",
    links: [
      { href: "/corporate", label: "Corporate overview" },
      { href: "/enterprise-seo", label: "Enterprise SEO" },
      { href: "/corporate-website-development", label: "Corporate websites" },
      { href: "/capability-deck", label: "Capability deck" },
      { href: "/contact#corporate-form", label: "Corporate growth form" },
      { href: "/corporate-dashboard", label: "Corporate dashboard sample" },
    ],
  },
  {
    title: "Trust",
    links: [
      { href: "/security", label: "Security" },
      { href: "/privacy", label: "Privacy" },
      { href: "/sla", label: "SLA" },
      { href: "/support-policy", label: "Support" },
      { href: "/terms", label: "Terms" },
      { href: "/contact", label: "Contact forms" },
    ],
  },
];
