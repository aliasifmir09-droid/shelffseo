export type NavItem = {
  href: string;
  label: string;
  description?: string;
};

export const primaryNav: NavItem[] = [
  { href: "/services", label: "Services", description: "SEO, web, apps, software, AI" },
  { href: "/seo", label: "SEO", description: "Audits, local, ecommerce, AI search" },
  { href: "/websites", label: "Websites", description: "Design, rebuilds, conversions" },
  { href: "/mobile-apps", label: "Mobile Apps", description: "iOS, Android, cross-platform" },
  {
    href: "/software-development",
    label: "Software Development",
    description: "SaaS, portals, internal tools",
  },
  { href: "/ai-solutions", label: "AI Solutions", description: "Assistants, automation, RAG" },
  { href: "/industries", label: "Industries", description: "NYC and vertical playbooks" },
  { href: "/work", label: "Work", description: "Sample projects and process" },
  { href: "/pricing", label: "Pricing", description: "Starting ranges and scopes" },
  { href: "/resources", label: "Resources", description: "Guides and methodology" },
  { href: "/contact", label: "Contact", description: "Audit, quote, or consultation" },
];

export const headerCtas = {
  primary: { href: "/audit", label: "Get a free audit" },
  secondary: { href: "/start-project", label: "Start a project" },
  tertiary: { href: "/contact?intent=consultation", label: "Book a consultation" },
} as const;

export const footerColumns: { title: string; links: NavItem[] }[] = [
  {
    title: "Services",
    links: [
      { href: "/seo", label: "SEO" },
      { href: "/websites", label: "Websites" },
      { href: "/ecommerce", label: "Ecommerce" },
      { href: "/mobile-apps", label: "Mobile apps" },
      { href: "/software-development", label: "Software" },
      { href: "/ai-solutions", label: "AI solutions" },
      { href: "/branding", label: "Branding" },
      { href: "/maintenance", label: "Maintenance" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/work", label: "Work" },
      { href: "/pricing", label: "Pricing" },
      { href: "/industries", label: "Industries" },
      { href: "/resources", label: "Resources" },
      { href: "/contact", label: "Contact" },
      { href: "/security", label: "Security" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
      { href: "/cookies", label: "Cookies" },
      { href: "/refund-policy", label: "Refunds" },
      { href: "/accessibility", label: "Accessibility" },
      { href: "/service-agreement", label: "Service agreement" },
    ],
  },
];
