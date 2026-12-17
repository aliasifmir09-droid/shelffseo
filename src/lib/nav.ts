export type NavItem = {
  href: string;
  label: string;
  description?: string;
};

/** Simple primary nav — Websites, SEO, Apps first. */
export const primaryNav: NavItem[] = [
  { href: "/websites", label: "Websites", description: "Starter to corporate sites" },
  { href: "/seo", label: "SEO", description: "Audits, local, national, AI visibility" },
  { href: "/tools", label: "Tools", description: "SEO toolkit and free report" },
  {
    href: "/mobile-app-development",
    label: "Apps",
    description: "Mobile apps and digital products",
  },
  { href: "/portfolio", label: "Work", description: "Portfolio and case studies" },
  { href: "/contact", label: "Contact", description: "Start a project" },
];

export const headerCtas = {
  primary: { href: "/free-seo-report", label: "Free full report" },
  secondary: { href: "/websites/starter", label: "Start a website" },
  tertiary: { href: "/contact", label: "Call for solution" },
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
    title: "Services",
    links: [
      { href: "/websites", label: "Websites" },
      { href: "/websites/starter", label: "Starter from $1,000" },
      { href: "/website-cost-estimator", label: "Cost estimator" },
      { href: "/seo", label: "SEO services" },
      { href: "/free-seo-report", label: "Free SEO report" },
      { href: "/free-seo-checker", label: "Free SEO checker" },
      { href: "/learn/free-seo-report", label: "How to read the report" },
      { href: "/learn/website-seo-audit", label: "Website SEO audit guide" },
      { href: "/tools", label: "SEO toolkit" },
      { href: "/seo/local-seo", label: "Local SEO" },
      { href: "/national-seo", label: "National SEO" },
      { href: "/how-we-rank-nationwide", label: "How we rank nationwide" },
      { href: "/google-business-profile-checklist", label: "GBP checklist" },
      { href: "/ai-search-visibility", label: "AI search visibility" },
      { href: "/mobile-app-development", label: "Apps" },
      { href: "/mobile-apps", label: "App packages" },
      { href: "/compare/website-app-agency", label: "Agency checklist" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { href: "/websites/starter", label: "Local businesses" },
      { href: "/national-seo", label: "Growing brands" },
      { href: "/mobile-app-development", label: "Companies building apps" },
      { href: "/seo-for-law-firms", label: "Law firms" },
      { href: "/seo-for-dentists", label: "Dentists" },
      { href: "/nyc-seo-agency", label: "NYC SEO company" },
    ],
  },
  {
    title: "Locations",
    links: [
      { href: "/locations", label: "NYC · NY · Nationwide" },
      { href: "/nyc-seo-agency", label: "NYC SEO company" },
      { href: "/seo/new-york", label: "New York SEO" },
      { href: "/national-seo", label: "Nationwide SEO" },
      { href: "/how-we-rank-nationwide", label: "How we rank nationwide" },
      { href: "/usa-seo-services", label: "USA SEO services" },
      { href: "/usa-website-development", label: "USA website development" },
      { href: "/usa-app-development", label: "USA app development" },
      { href: "/manhattan-seo", label: "Manhattan SEO" },
      { href: "/brooklyn-seo", label: "Brooklyn SEO" },
      { href: "/queens-seo", label: "Queens SEO" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/what-is-shelfseo", label: "What is ShelfSEO?" },
      { href: "/about", label: "About" },
      { href: "/why-shelfseo", label: "Why ShelfSEO" },
      { href: "/portfolio", label: "Portfolio" },
      { href: "/case-studies", label: "Case studies" },
      { href: "/sample-report", label: "Sample report" },
      { href: "/pricing", label: "Pricing" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact" },
    ],
  },
];
