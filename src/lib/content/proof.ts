/** All entries are sample-labeled until real customer permission exists. */

export const sampleCaseStudies = [
  {
    id: "local-website-seo",
    title: "Sample · Local service website + SEO Fix Sprint",
    industry: "Home services",
    type: "Before-and-after website example",
    challenge:
      "Outdated brochure site with buried mobile CTAs and thin service-area pages.",
    work: [
      "Website Starter rebuild (5 pages)",
      "Click-to-call and estimate form",
      "Service + city page structure",
      "Basic on-page SEO and analytics",
    ],
    result:
      "Sample outcome: clearer mobile lead path and a crawlable local page system ready for monthly SEO.",
  },
  {
    id: "seo-improvement",
    title: "Sample · Technical SEO and ranking recovery sprint",
    industry: "Professional services",
    type: "SEO improvement example",
    challenge:
      "Duplicate titles, missing schema, and slow mobile LCP on priority conversion pages.",
    work: [
      "Page-by-page issue inventory",
      "Metadata and schema remediation",
      "Internal link hub updates",
      "Re-scan and before/after report",
    ],
    result:
      "Sample outcome: critical issues moved from Detected to Verified with documented diffs.",
  },
  {
    id: "technical-fix",
    title: "Sample · Ecommerce schema and PDP remediation",
    industry: "Ecommerce",
    type: "Technical fix example",
    challenge:
      "Product templates missing Offer fields and collection pages competing with filtered URLs.",
    work: [
      "Product/Offer schema updates",
      "Canonical rules on facets",
      "Template SEO priorities",
      "Deployment approval workflow",
    ],
    result:
      "Sample outcome: deployable template fixes with approval history and re-scan verification.",
  },
] as const;

export const sampleTestimonials = [
  {
    quote:
      "The dashboard made it obvious what was wrong, what was approved, and what shipped. We did not need another chart-only tool.",
    role: "Sample · Marketing lead, multi-location clinic",
  },
  {
    quote:
      "We bought the $1,000 website because our old site could not convert mobile traffic. The SEO sprint came next.",
    role: "Sample · Owner, local contractor",
  },
  {
    quote:
      "ShelfSEO did not just list issues. They prioritized fixes, asked for approval, and showed the before-and-after.",
    role: "Sample · Ecommerce operator",
  },
  {
    quote:
      "National SEO with clear Detected → Verified reporting helped our team stop guessing what to do next.",
    role: "Sample · B2B marketing manager",
  },
  {
    quote:
      "The approval and deployment trail is what sold us — especially versus research platforms that stop at the report.",
    role: "Sample · Agency partner evaluating white-label delivery",
  },
] as const;

export const sampleDashboardExample = {
  title: "Sample · Client reporting dashboard",
  detail:
    "Detected issues, recommended work, in-progress tasks, verified fixes, AI mentions, and before/after reporting — clearly labeled Sample until a live project crawl is connected.",
};
