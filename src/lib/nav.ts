export type NavItem = {
  href: string;
  label: string;
  description?: string;
};

/** Marketing website navigation — nationwide U.S. first. */
export const primaryNav: NavItem[] = [
  { href: "/national-seo", label: "National SEO", description: "U.S. organic growth" },
  {
    href: "/ai-search-visibility",
    label: "AI Visibility",
    description: "Mentions, citations, and gaps",
  },
  { href: "/seo/local-seo", label: "Local SEO", description: "U.S. local search" },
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
    href: "/start-project",
    label: "Start a project",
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
      { href: "/usa-seo-services", label: "USA SEO services" },
      { href: "/national-seo", label: "National SEO" },
      { href: "/ai-search-visibility", label: "AI search visibility" },
      { href: "/seo-fix-sprint", label: "SEO Fix Sprint" },
      { href: "/multi-location-seo", label: "Multi-location SEO" },
      { href: "/websites/starter", label: "Website Starter from $1,000" },
    ],
  },
  {
    title: "Industries & cities",
    links: [
      { href: "/industries/law-firms", label: "Law firms" },
      { href: "/industries/dentists", label: "Dentists" },
      { href: "/industries/ecommerce", label: "Ecommerce" },
      { href: "/seo/new-york", label: "New York SEO" },
      { href: "/seo/los-angeles", label: "Los Angeles SEO" },
      { href: "/seo/chicago", label: "Chicago SEO" },
    ],
  },
  {
    title: "Corporate & trust",
    links: [
      { href: "/corporate", label: "Corporate overview" },
      { href: "/enterprise-seo", label: "Enterprise SEO" },
      { href: "/contact#corporate-form", label: "Corporate growth form" },
      { href: "/security", label: "Security" },
      { href: "/sla", label: "SLA" },
      { href: "/contact", label: "Contact forms" },
    ],
  },
];
