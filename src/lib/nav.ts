export type NavItem = {
  href: string;
  label: string;
  description?: string;
};

export const primaryNav: NavItem[] = [
  { href: "/seo", label: "SEO", description: "Audits, local, national, AI visibility" },
  { href: "/growth", label: "Growth", description: "Connect a website, fix mistakes, watch the changes" },
  { href: "/nyc-seo-agency", label: "SEO in NYC", description: "NYC SEO company & agency" },
  { href: "/national-seo", label: "Nationwide", description: "National SEO company from NYC" },
  { href: "/tools", label: "Tools", description: "Every SEO tool, ready to open" },
  { href: "/websites", label: "Websites", description: "Website development from $1,000" },
  { href: "/mobile-app-development", label: "Apps", description: "Mobile apps and custom software" },
  { href: "/portfolio", label: "Work", description: "Portfolio and case studies" },
  { href: "/contact", label: "Contact", description: "Start a project" },
];

export const headerCtas = {
  primary: { href: "/free-seo-checker", label: "Free SEO checker" },
  secondary: { href: "/nyc-seo-agency", label: "SEO in NYC" },
  tertiary: { href: "/contact", label: "Call for solution" },
  login: { href: "/login", label: "Log in" },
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
      { href: "/seo", label: "SEO services" },
      { href: "/national-seo", label: "Nationwide SEO" },
      { href: "/usa-seo-services", label: "USA SEO services" },
      { href: "/how-we-rank-nationwide", label: "How we rank nationwide" },
      { href: "/nyc-seo-agency", label: "SEO in NYC" },
      { href: "/seo/new-york", label: "New York SEO" },
      { href: "/free-seo-checker", label: "Free SEO checker" },
      { href: "/seo-fix-sprint", label: "SEO Fix Sprint" },
      { href: "/multi-location-seo", label: "Multi-location SEO" },
      { href: "/hire-seo-agency", label: "Hire SEO agency" },
      { href: "/seo/local-seo", label: "Local SEO" },
      { href: "/ai-search-visibility", label: "AI search visibility" },
      { href: "/tools", label: "SEO toolkit" },
      { href: "/websites", label: "Website development" },
      { href: "/mobile-app-development", label: "App development" },
      { href: "/google-business-profile-checklist", label: "GBP checklist" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { href: "/national-seo", label: "Nationwide SEO" },
      { href: "/nyc-seo-agency", label: "SEO in NYC" },
      { href: "/multi-location-seo", label: "Multi-location brands" },
      { href: "/seo-for-law-firms", label: "Law firms" },
      { href: "/seo-for-dentists", label: "Dentists" },
      { href: "/ecommerce-seo", label: "Ecommerce SEO" },
      { href: "/websites/starter", label: "Website from $1,000" },
      { href: "/mobile-app-development", label: "Apps from $8,000" },
    ],
  },
  {
    title: "Locations",
    links: [
      { href: "/locations", label: "NYC · NY · Nationwide" },
      { href: "/national-seo", label: "Nationwide SEO" },
      { href: "/usa-seo-services", label: "USA SEO services" },
      { href: "/how-we-rank-nationwide", label: "How we rank nationwide" },
      { href: "/nyc-seo-agency", label: "SEO in NYC" },
      { href: "/seo/new-york", label: "New York SEO" },
      { href: "/seo/los-angeles", label: "Los Angeles SEO" },
      { href: "/seo/chicago", label: "Chicago SEO" },
      { href: "/seo/houston", label: "Houston SEO" },
      { href: "/seo/miami", label: "Miami SEO" },
      { href: "/manhattan-seo", label: "Manhattan SEO" },
      { href: "/queens-seo", label: "Queens SEO" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/what-is-shelfseo", label: "What is ShelfSEO?" },
      { href: "/company-facts", label: "Company facts" },
      { href: "/about", label: "About" },
      { href: "/team", label: "Team" },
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
