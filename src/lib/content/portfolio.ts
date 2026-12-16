export type PortfolioProject = {
  slug: string;
  title: string;
  label: "Sample concept" | "Sample case study";
  category: string;
  summary: string;
  challenge: string;
  work: string[];
  seoWork: string[];
  result: string;
  visual: string;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "local-business-website",
    title: "Local service business website",
    label: "Sample concept",
    category: "Local business",
    summary:
      "A clean five-page site with estimate CTAs, service-area structure, and basic SEO foundations.",
    challenge: "Outdated brochure site with buried mobile CTAs and no service-area pages.",
    work: [
      "Mobile-first homepage and services IA",
      "Click-to-call and estimate form",
      "Photo-led proof sections",
      "Fast launch package",
    ],
    seoWork: ["Basic metadata", "LocalBusiness schema plan", "Service + city page outline"],
    result: "Sample outcome: crawlable local structure ready for Maps and monthly SEO.",
    visual: "Warm service-business mockup · navy header · teal CTA · before/after mobile frames",
  },
  {
    slug: "law-firm-website",
    title: "Law firm website",
    label: "Sample concept",
    category: "Law firm",
    summary:
      "Practice-area architecture with intake-focused CTAs and credibility-first presentation.",
    challenge: "Thin practice pages and intake forms that did not capture matter type.",
    work: [
      "Practice-area templates",
      "Attorney profile system",
      "Consultation intake form",
      "Trust and process sections",
    ],
    seoWork: ["Practice keyword map", "Internal linking hubs", "Schema for LegalService"],
    result: "Sample outcome: clearer intake path and SEO-ready practice architecture.",
    visual: "Corporate serif accents · navy authority palette · intake sidebar mockup",
  },
  {
    slug: "medical-website",
    title: "Medical practice website",
    label: "Sample concept",
    category: "Medical",
    summary:
      "Service clarity, location visibility, and appointment CTAs for a multi-location clinic concept.",
    challenge: "Patients could not find services or book on mobile without calling.",
    work: [
      "Service page system",
      "Location pages",
      "Mobile booking CTA",
      "Accessibility-minded layout",
    ],
    seoWork: ["Local SEO foundations", "MedicalBusiness schema plan", "FAQ blocks"],
    result: "Sample outcome: faster path from search intent to appointment request.",
    visual: "Clinical light surfaces · teal accents · location cards · booking bar",
  },
  {
    slug: "ecommerce-website",
    title: "Ecommerce website concept",
    label: "Sample concept",
    category: "Ecommerce",
    summary:
      "Collection and PDP templates with schema readiness and conversion-minded product pages.",
    challenge: "Thin product SEO and weak collection uniqueness.",
    work: [
      "PDP and collection templates",
      "Merchandising blocks",
      "Trust and shipping modules",
      "Checkout friction notes",
    ],
    seoWork: ["Product/Offer schema", "Facet canonical plan", "Internal linking rules"],
    result: "Sample outcome: templates ready for Fix Sprint deployment and re-scan.",
    visual: "Product grid mockup · teal commerce accents · schema callouts",
  },
  {
    slug: "saas-website",
    title: "SaaS marketing website",
    label: "Sample concept",
    category: "SaaS",
    summary:
      "Product-led marketing site with comparison pages, docs/blog architecture, and demo CTAs.",
    challenge: "Vague positioning and weak bottom-funnel pages.",
    work: [
      "Homepage narrative",
      "Feature and comparison pages",
      "Pricing clarity",
      "Demo request path",
    ],
    seoWork: ["Commercial intent map", "Docs/blog linking", "AI visibility readiness notes"],
    result: "Sample outcome: evaluation pages that support SEO and sales conversations.",
    visual: "Product UI frames · blue primary CTAs · violet AI callouts",
  },
  {
    slug: "corporate-website",
    title: "Corporate website concept",
    label: "Sample concept",
    category: "Corporate",
    summary:
      "Stakeholder-ready corporate site with design system, SEO migration notes, and reporting hooks.",
    challenge: "Brochure CMS with poor performance and no SEO migration plan.",
    work: [
      "IA and stakeholder workshops",
      "Design system starter",
      "Template library",
      "Launch and redirect plan",
    ],
    seoWork: ["Migration map", "Core Web Vitals budget", "Executive reporting hooks"],
    result: "Sample outcome: corporate site structure prepared for SEO and ongoing growth.",
    visual: "Enterprise navy system · template gallery · dashboard proof strip",
  },
];

export const flagshipCaseStudy = {
  slug: "sample-local-growth-website",
  label: "Sample case study",
  client: "Sample · Multi-borough NYC local service brand",
  challenge:
    "An outdated New York website generated brand searches but lost high-intent borough queries and mobile leads.",
  found: [
    "14 pages with duplicate titles",
    "Missing LocalBusiness schema",
    "Mobile LCP below target on homepage",
    "No dedicated Brooklyn/Manhattan service pages",
  ],
  strategy:
    "Rebuild on an SEO Starter/Growth hybrid for NYC, prioritize conversion CTAs, run an SEO Fix Sprint, and connect dashboard reporting.",
  design:
    "Clear service hierarchy, borough proof sections, mobile sticky call/estimate bar, and location cards.",
  development:
    "Five core templates, analytics events, form routing, and performance budget for mobile.",
  seoWork: [
    "Metadata system",
    "Schema",
    "Internal links",
    "Borough service-area outline",
    "Re-scan after launch",
  ],
  technology: [
    "Modern responsive frontend",
    "Analytics connection",
    "Search Console setup path",
    "Dashboard issue tracking",
  ],
  beforeAfter: {
    before: "Brochure homepage · buried CTAs · thin service pages · no verification loop",
    after:
      "Service-led IA · mobile CTAs · borough pages · Detected→Verified workflow in dashboard",
  },
  results:
    "Sample labeled outcome: clearer NYC lead path, technical issues moved to verified, and a monthly local SEO retainer started after launch.",
  quote:
    "We did not need another pretty mockup. We needed to see what was wrong, what shipped, and what improved.",
  quoteRole: "Sample · NYC marketing lead",
};

export function getPortfolioProject(slug: string) {
  return portfolioProjects.find((p) => p.slug === slug);
}
