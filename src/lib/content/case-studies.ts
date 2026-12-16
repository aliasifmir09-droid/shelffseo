export type CaseStudy = {
  slug: string;
  label: "Sample case study";
  title: string;
  client: string;
  problem: string;
  audited: string[];
  changed: string[];
  timeline: string;
  before: string;
  after: string;
  results: string;
  quote: string;
  quoteRole: string;
  type: "website" | "seo-fix" | "local-nationwide";
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "sample-website-project",
    label: "Sample case study",
    title: "SEO Starter Website for a local service company",
    client: "Sample · U.S. local contractor",
    type: "website",
    problem:
      "No credible website. Leads depended on word of mouth and a Facebook page that did not convert mobile visitors.",
    audited: [
      "No owned domain presence for high-intent service searches",
      "No contact form or click-to-call path",
      "No analytics or Search Console baseline",
      "Competitors ranking for city + service queries",
    ],
    changed: [
      "Launched a five-page SEO Starter Website",
      "Added estimate form and sticky mobile call CTA",
      "Installed analytics and sitemap/metadata foundations",
      "Outlined service-area pages for monthly SEO follow-up",
    ],
    timeline: "9 business days after content received",
    before: "No site · social-only lead path · no measurement",
    after: "Mobile-ready site · lead form live · SEO foundations ready for Fix Sprint",
    results:
      "Sample labeled outcome: professional lead capture live, deposit-to-launch process completed, monthly local SEO offered after launch.",
    quote:
      "The $1,000 website got us online fast. The dashboard made the next SEO work obvious.",
    quoteRole: "Sample · Owner",
  },
  {
    slug: "sample-seo-fix-sprint",
    label: "Sample case study",
    title: "SEO Fix Sprint for an existing professional-services site",
    client: "Sample · Multi-location professional services firm",
    type: "seo-fix",
    problem:
      "The site looked fine but lost visibility to duplicate titles, missing schema, and slow mobile performance on conversion pages.",
    audited: [
      "14 pages with duplicate titles",
      "8 pages missing structured data",
      "Homepage mobile LCP below target",
      "Weak internal links from blog to service hubs",
    ],
    changed: [
      "Prioritized Critical/High issues in the dashboard",
      "Rewrote metadata and added LocalBusiness/Service schema",
      "Fixed internal links and performance blockers",
      "Re-scanned and marked items Verified after deployment",
    ],
    timeline: "12 business days including approvals",
    before: "Detected issues with no owner, no approval trail, no re-scan",
    after: "Approved fixes deployed · verified in dashboard · monthly retainer scoped",
    results:
      "Sample labeled outcome: critical technical issues moved to Verified; team kept a clear remaining backlog.",
    quote:
      "Other agencies sent PDF audits. ShelfSEO showed what shipped and what still needed approval.",
    quoteRole: "Sample · Marketing manager",
  },
  {
    slug: "sample-local-nationwide-growth",
    label: "Sample case study",
    title: "Local-to-nationwide SEO and AI visibility program",
    client: "Sample · Growing multi-state service brand",
    type: "local-nationwide",
    problem:
      "Strong in one metro, invisible in expansion markets, and absent from AI answers competitors already appeared in.",
    audited: [
      "Thin location pages outside the home market",
      "No AI visibility baseline",
      "National commercial pages competing with local boilerplate",
      "No executive reporting for multi-market progress",
    ],
    changed: [
      "Prioritized five expansion metros with unique location content",
      "Built national topic hubs with local supporting pages",
      "Added AI visibility review for category prompts",
      "Connected Detected→Verified reporting for marketing leadership",
    ],
    timeline: "90-day growth plan after assessment",
    before: "One-market site stretched nationally with duplicate location copy",
    after: "Market roadmap · unique local pages · AI visibility baseline · dashboard reporting",
    results:
      "Sample labeled outcome: clearer national/local architecture and a retainable monthly growth process.",
    quote:
      "We finally had a plan that separated local wins from national work — and proof of what changed.",
    quoteRole: "Sample · Head of growth",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
