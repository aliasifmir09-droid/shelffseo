export type NavItem = {
  href: string;
  label: string;
  description?: string;
};

/** Marketing website navigation — SEO company maximizing Google + AI reach. */
export const primaryNav: NavItem[] = [
  { href: "/seo", label: "SEO Services", description: "Audits, fixes, growth" },
  { href: "/national-seo", label: "National SEO", description: "U.S. organic growth" },
  { href: "/seo/local-seo", label: "Local SEO", description: "U.S. local search" },
  {
    href: "/ai-search-visibility",
    label: "AI Visibility",
    description: "Max reach in AI answers",
  },
  {
    href: "/corporate",
    label: "Corporate SEO",
    description: "Enterprise SEO, websites, software",
  },
  { href: "/websites", label: "Websites", description: "SEO-first packages" },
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
    title: "SEO",
    links: [
      { href: "/usa-seo-services", label: "USA SEO services" },
      { href: "/national-seo", label: "National SEO" },
      { href: "/seo/local-seo", label: "Local SEO" },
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
      { href: "/nyc-seo-agency", label: "NYC SEO agency" },
      { href: "/seo/new-york", label: "New York SEO" },
      { href: "/seo/los-angeles", label: "Los Angeles SEO" },
      { href: "/seo/chicago", label: "Chicago SEO" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/company", label: "Company knowledge hub" },
      { href: "/about", label: "About" },
      { href: "/company/who-we-are", label: "Who we are" },
      { href: "/company/what-we-do", label: "What we do" },
      { href: "/company/our-goals", label: "Our goals" },
      { href: "/company/how-we-work", label: "How we work" },
      { href: "/team", label: "Team" },
      { href: "/security", label: "Security" },
      { href: "/contact#book", label: "Book a consultation" },
    ],
  },
];
