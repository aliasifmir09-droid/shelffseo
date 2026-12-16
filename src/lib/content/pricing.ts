export const pricingRanges = [
  {
    id: "seo-audit",
    name: "SEO audit",
    range: "$99–$249",
    detail: "Public crawl, page-by-page findings, and prioritized recommendations.",
    href: "/seo/seo-audit",
  },
  {
    id: "seo-fix",
    name: "SEO fix sprint",
    range: "$500–$1,500",
    detail: "Fixed-scope remediation for the highest-impact issues from an audit.",
    href: "/seo/seo-maintenance",
  },
  {
    id: "local-seo",
    name: "Local SEO setup",
    range: "$750–$2,000",
    detail: "GBP foundations, local pages, and citation/NAP hygiene plan.",
    href: "/seo/local-seo",
  },
  {
    id: "business-website",
    name: "Business website",
    range: "$1,500–$5,000",
    detail: "Professional multi-page site with SEO setup and lead capture.",
    href: "/websites/business-websites",
  },
  {
    id: "ecommerce-website",
    name: "Ecommerce website",
    range: "$3,000–$15,000",
    detail: "Storefront build or redesign with conversion and SEO fundamentals.",
    href: "/ecommerce/shopify-stores",
  },
  {
    id: "mobile-mvp",
    name: "Mobile app MVP",
    range: "$8,000–$30,000+",
    detail: "Scoped MVP for iOS, Android, or cross-platform launch.",
    href: "/mobile-apps",
  },
  {
    id: "custom-software",
    name: "Custom software",
    range: "$10,000–$100,000+",
    detail: "Depends on workflows, integrations, roles, and compliance needs.",
    href: "/software-development",
  },
  {
    id: "monthly-seo",
    name: "Monthly SEO",
    range: "$750–$2,500+",
    detail: "Ongoing monitoring, improvements, and reporting.",
    href: "/seo/seo-maintenance",
  },
  {
    id: "maintenance",
    name: "Website maintenance",
    range: "$150–$1,000/month",
    detail: "Updates, backups, small content changes, and care.",
    href: "/maintenance",
  },
] as const;

export const pricingDisclaimer =
  "Prices are starting ranges. Final pricing depends on scope, integrations, content volume, and timeline. Every project includes a written scope before work begins.";
