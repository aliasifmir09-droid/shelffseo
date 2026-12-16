export type NavItem = {
  href: string;
  label: string;
  description?: string;
};

/** Marketing website navigation — SEO and AI visibility first. */
export const primaryNav: NavItem[] = [
  { href: "/seo", label: "SEO", description: "Audits, fixes, and growth plans" },
  {
    href: "/seo/ai-search-visibility",
    label: "AI Visibility",
    description: "Mentions, citations, and gaps",
  },
  { href: "/seo/local-seo", label: "Local SEO", description: "NYC and local search" },
  {
    href: "/seo/ecommerce-seo",
    label: "Ecommerce SEO",
    description: "Products, collections, feeds",
  },
  { href: "/resources", label: "Reports", description: "How audits and reporting work" },
  {
    href: "/services#development-support",
    label: "Development Support",
    description: "Websites, apps, and software when SEO needs a bigger fix",
  },
  { href: "/pricing", label: "Pricing", description: "Audits, fix sprints, monthly SEO" },
  { href: "/contact", label: "Contact", description: "Consultation or project kickoff" },
];

export const headerCtas = {
  primary: { href: "/audit", label: "Analyze my website" },
  secondary: {
    href: "/contact?intent=seo-consultation",
    label: "Book an SEO consultation",
  },
  tertiary: { href: "/start-project", label: "Start a project" },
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
  { href: "/dashboard?tab=development", label: "Development Support" },
  { href: "/dashboard?tab=settings", label: "Settings" },
];

export const footerColumns: { title: string; links: NavItem[] }[] = [
  {
    title: "SEO & AI",
    links: [
      { href: "/seo", label: "SEO overview" },
      { href: "/seo/seo-audit", label: "SEO audit" },
      { href: "/seo/technical-seo", label: "Technical SEO" },
      { href: "/seo/ai-search-visibility", label: "AI visibility" },
      { href: "/seo/local-seo", label: "Local SEO" },
      { href: "/seo/ecommerce-seo", label: "Ecommerce SEO" },
      { href: "/seo/seo-maintenance", label: "Monthly growth" },
    ],
  },
  {
    title: "Development support",
    links: [
      { href: "/websites/starter", label: "Website Starter from $1,000" },
      { href: "/websites", label: "Websites" },
      { href: "/ecommerce", label: "Ecommerce" },
      { href: "/mobile-apps", label: "Mobile apps" },
      { href: "/software-development", label: "Custom software" },
      { href: "/ai-solutions", label: "AI automation" },
      { href: "/maintenance", label: "Maintenance" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/pricing", label: "Pricing" },
      { href: "/work", label: "Work" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
      { href: "/security", label: "Security" },
    ],
  },
];
