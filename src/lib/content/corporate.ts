export const corporate = {
  headline: "Digital growth infrastructure for companies that are ready to scale.",
  positioning: "Search visibility, digital platforms, and software systems for ambitious companies.",
  supporting:
    "ShelfSEO helps companies improve organic growth, modernize digital experiences, and build the websites, applications, and systems their teams depend on.",
  agencyPositioning:
    "SEO, websites, and AI visibility for businesses across the United States. ShelfSEO helps U.S. businesses improve Google visibility, appear in AI answers, build professional websites, and develop the digital products they need to grow.",
  cta: {
    href: "/contact?intent=corporate-assessment",
    label: "Request a corporate growth assessment",
  },
  assessment: {
    name: "Corporate Digital Opportunity Assessment",
    price: "$2,500–$7,500",
    timeline: "1–2 weeks",
    includes: [
      "Website and SEO audit",
      "Technical review",
      "AI visibility review",
      "Competitor analysis",
      "Conversion review",
      "Stakeholder interview",
      "Prioritized roadmap",
      "Budget ranges",
      "90-day plan",
      "Executive presentation",
    ],
    leadsTo: [
      "Enterprise SEO retainer",
      "Website redesign",
      "App development",
      "Custom software",
      "Ongoing support",
    ],
  },
  buyerQuestions: [
    "Who will manage the project?",
    "Can you handle multiple stakeholders?",
    "Do you have documentation?",
    "Is the work secure?",
    "Can you integrate with their systems?",
    "Can you meet deadlines?",
    "Can you support the product after launch?",
    "Can you provide reporting to executives?",
    "Can you work with internal marketing and engineering teams?",
  ],
  services: [
    {
      name: "Enterprise SEO",
      href: "/enterprise-seo",
      summary: "Multi-site SEO programs with governance, reporting, and executive visibility.",
    },
    {
      name: "Multi-location SEO",
      href: "/enterprise-seo",
      summary: "Location and brand architecture for companies with many markets or offices.",
    },
    {
      name: "Corporate website redesign",
      href: "/corporate-website-development",
      summary: "Modern corporate sites with stakeholder process, accessibility, and SEO continuity.",
    },
    {
      name: "Ecommerce platform development",
      href: "/enterprise-ecommerce",
      summary: "Ecommerce rebuilds and growth systems for catalogs, feeds, and conversion.",
    },
    {
      name: "AI search visibility",
      href: "/enterprise-ai-visibility",
      summary: "Programs that measure mentions, citations, gaps, and content readiness across AI surfaces.",
    },
    {
      name: "Custom analytics dashboards",
      href: "/custom-software-development",
      summary: "Executive and marketing dashboards with ownership, exports, and scheduled reporting.",
    },
    {
      name: "Internal business software",
      href: "/custom-software-development",
      summary: "Portals, workflows, and systems that replace brittle spreadsheets and point tools.",
    },
    {
      name: "Mobile apps",
      href: "/custom-software-development",
      summary: "Customer and internal apps scoped for enterprise delivery and support.",
    },
    {
      name: "API and CRM integrations",
      href: "/digital-transformation",
      summary: "Connect marketing, sales, and operations systems with documented integrations.",
    },
    {
      name: "Website and application maintenance",
      href: "/corporate",
      summary: "Ongoing support, releases, monitoring, and SLA-minded care after launch.",
    },
  ],
  pricing: [
    { service: "Enterprise SEO assessment", range: "$2,500–$10,000" },
    { service: "Corporate Digital Opportunity Assessment", range: "$2,500–$7,500" },
    { service: "Corporate website redesign", range: "$15,000–$75,000+" },
    { service: "Ecommerce rebuild", range: "$25,000–$150,000+" },
    { service: "AI visibility program", range: "$3,000–$15,000/month" },
    { service: "Custom dashboard", range: "$15,000–$100,000+" },
    { service: "Mobile app", range: "$30,000–$250,000+" },
    { service: "Enterprise SEO retainer", range: "$3,000–$15,000+/month" },
    { service: "Website support", range: "$2,000–$10,000/month" },
  ],
  industries: [
    "Law firms",
    "Financial services",
    "Real estate companies",
    "Private equity and investment firms",
    "Healthcare groups",
    "Medical practices",
    "Architecture and design firms",
    "Marketing and advertising agencies",
    "SaaS companies",
    "Ecommerce brands",
    "Professional services",
    "Luxury retail",
    "Hospitality groups",
    "Education companies",
    "Logistics companies",
    "Nonprofits and associations",
  ],
  decisionMakers: [
    "Chief Marketing Officer",
    "VP of Marketing",
    "Director of Digital",
    "Head of SEO",
    "Director of Ecommerce",
    "Chief Technology Officer",
    "Chief Information Officer",
    "Operations Director",
    "Managing Partner",
    "Founder",
  ],
  partnerships: [
    "Branding agencies",
    "PR agencies",
    "Advertising agencies",
    "IT consultants",
    "CRM / Salesforce / HubSpot consultants",
    "Shopify agencies",
    "Commercial real estate firms",
    "Chambers of commerce and incubators",
    "VC operating partners",
    "Accountants and law firms serving businesses",
  ],
} as const;

export type CorporatePage = {
  slug: string;
  path: string;
  title: string;
  headline: string;
  description: string;
  audience: string;
  bullets: string[];
  process: string[];
};

export const corporatePages: CorporatePage[] = [
  {
    slug: "enterprise-seo",
    path: "/enterprise-seo",
    title: "Enterprise SEO",
    headline: "Enterprise SEO programs with accountability and executive reporting",
    description:
      "ShelfSEO runs enterprise SEO for companies that need governance, multi-stakeholder delivery, and clear reporting — not a list of 200 unresolved errors.",
    audience: "CMOs, Heads of SEO, digital directors, and marketing ops leaders",
    bullets: [
      "Technical, content, and AI visibility programs",
      "Multi-site and multi-brand governance",
      "Executive, marketing, and technical report layers",
      "Roadmaps with budget ranges and ownership",
    ],
    process: [
      "Discovery and stakeholder interviews",
      "Assessment and opportunity roadmap",
      "Prioritized sprints with approvals",
      "Executive reporting and retainer support",
    ],
  },
  {
    slug: "corporate-website-development",
    path: "/corporate-website-development",
    title: "Corporate website development",
    headline: "Corporate websites built for stakeholders, SEO continuity, and launch risk control",
    description:
      "Redesigns and corporate site builds with documentation, accessibility, integrations, and a clear approval process for marketing and engineering teams.",
    audience: "Directors of digital, brand, and technology leaders",
    bullets: [
      "Discovery, IA, and design systems",
      "CMS structure and editor workflows",
      "SEO migration planning",
      "Security, accessibility, and launch QA",
    ],
    process: [
      "Discovery and requirements",
      "UX, design, and stakeholder reviews",
      "Development and integrations",
      "UAT, launch, and support handoff",
    ],
  },
  {
    slug: "enterprise-ecommerce",
    path: "/enterprise-ecommerce",
    title: "Enterprise ecommerce",
    headline: "Ecommerce platforms that support growth, feeds, and conversion",
    description:
      "Ecommerce rebuilds and growth programs for brands that need catalog SEO, shopping readiness, checkout performance, and operational integrations.",
    audience: "Ecommerce directors and growth leaders",
    bullets: [
      "Platform and UX modernization",
      "Product/collection SEO and schema",
      "Feed and Merchant readiness",
      "Analytics and conversion instrumentation",
    ],
    process: [
      "Commerce audit and opportunity map",
      "Architecture and UX decisions",
      "Build, migrate, and QA",
      "Launch, measurement, and iteration",
    ],
  },
  {
    slug: "enterprise-ai-visibility",
    path: "/enterprise-ai-visibility",
    title: "Enterprise AI visibility",
    headline: "AI search visibility programs with measurable mention and citation tracking",
    description:
      "Track how AI systems mention and cite your brand, identify content gaps, and prioritize work without unsupported ranking promises.",
    audience: "Marketing and digital leadership teams",
    bullets: [
      "Prompt and mention baselines",
      "Competitor citation gaps",
      "Content and entity readiness",
      "Executive AI visibility reporting",
    ],
    process: [
      "Baseline AI visibility review",
      "Opportunity and content roadmap",
      "Implementation sprints",
      "Ongoing monitoring and reporting",
    ],
  },
  {
    slug: "custom-software-development",
    path: "/custom-software-development",
    title: "Custom software development",
    headline: "Dashboards, portals, apps, and internal systems for growing companies",
    description:
      "Custom software delivery with roles, documentation, secure development practices, and post-launch support models.",
    audience: "CTO, CIO, operations, and product leaders",
    bullets: [
      "Custom dashboards and admin tools",
      "Customer portals and workflows",
      "Mobile apps and APIs",
      "CRM and third-party integrations",
    ],
    process: [
      "Discovery and success criteria",
      "Architecture and prototype",
      "Phased delivery with reviews",
      "Deploy, train, and support",
    ],
  },
  {
    slug: "digital-transformation",
    path: "/digital-transformation",
    title: "Digital transformation",
    headline: "Practical digital transformation across search, websites, and business systems",
    description:
      "Help companies modernize customer experiences and internal systems with prioritized roadmaps, integrations, and measurable outcomes.",
    audience: "Operations, marketing, and technology leadership",
    bullets: [
      "Current-state assessment",
      "Roadmap and budget ranges",
      "Website, SEO, and software workstreams",
      "Change management and reporting",
    ],
    process: [
      "Assessment and stakeholder alignment",
      "90-day and 12-month roadmap",
      "Pilot projects",
      "Scale successful workstreams",
    ],
  },
  {
    slug: "manhattan-digital-agency",
    path: "/manhattan-digital-agency",
    title: "Manhattan digital agency",
    headline: "NYC and Manhattan digital growth for companies that need serious delivery",
    description:
      "ShelfSEO serves Manhattan and major U.S. markets with enterprise SEO, corporate websites, AI visibility, and software systems — separate from our local starter packages.",
    audience: "Manhattan companies and multi-market brands",
    bullets: [
      "Enterprise SEO and AI visibility",
      "Corporate website and ecommerce work",
      "Custom software and dashboards",
      "Executive reporting and stakeholder process",
    ],
    process: [
      "Corporate growth assessment",
      "Proposal and commercial terms",
      "Kickoff with RACI and milestones",
      "Delivery, reporting, and support",
    ],
  },
];

export const manhattanPages: CorporatePage[] = [
  {
    slug: "manhattan-seo-agency",
    path: "/manhattan-seo-agency",
    title: "Manhattan SEO agency",
    headline: "Manhattan SEO for companies competing in high-intent, high-competition markets",
    description:
      "Enterprise and professional-services SEO for Manhattan brands that need visibility, technical excellence, and reporting executives can use.",
    audience: "Law, finance, real estate, healthcare, and professional services in Manhattan",
    bullets: [
      "Local and national demand capture",
      "Service-line and location architecture",
      "Technical and content programs",
      "AI visibility alongside classic SEO",
    ],
    process: [
      "Opportunity assessment",
      "Prioritized roadmap",
      "Implementation with approvals",
      "Executive reporting cadence",
    ],
  },
  {
    slug: "manhattan-website-development",
    path: "/manhattan-website-development",
    title: "Manhattan website development",
    headline: "Corporate website development for Manhattan companies",
    description:
      "Stakeholder-ready website redesigns and builds for Manhattan firms that need credibility, speed, SEO continuity, and secure launch process.",
    audience: "Brand, digital, and technology leaders in Manhattan",
    bullets: [
      "Corporate IA and design systems",
      "Accessibility and performance",
      "CMS and integration readiness",
      "Migration and launch risk control",
    ],
    process: [
      "Discovery",
      "Design and reviews",
      "Build and QA",
      "Launch and support",
    ],
  },
  {
    slug: "nyc-enterprise-seo",
    path: "/nyc-enterprise-seo",
    title: "NYC enterprise SEO",
    headline: "NYC enterprise SEO programs with multi-stakeholder delivery",
    description:
      "SEO for NYC companies with complex sites, multiple teams, and the need for documentation, security review, and executive reporting.",
    audience: "Enterprise marketing and SEO leaders in New York",
    bullets: [
      "Governance and backlog management",
      "Technical SEO at scale",
      "Content systems",
      "Layered reporting",
    ],
    process: [
      "Assessment",
      "Operating model",
      "Sprint delivery",
      "Retainer and reporting",
    ],
  },
  {
    slug: "nyc-corporate-website-development",
    path: "/nyc-corporate-website-development",
    title: "NYC corporate website development",
    headline: "NYC corporate websites built for scale and accountability",
    description:
      "Corporate website projects for NYC organizations that need design systems, integrations, SEO migration plans, and post-launch support.",
    audience: "NYC corporate marketing and IT stakeholders",
    bullets: [
      "Multi-stakeholder process",
      "Design systems",
      "Integrations and CMS",
      "Support and SLA options",
    ],
    process: [
      "Requirements and RACI",
      "Design and approvals",
      "Development",
      "Launch and care",
    ],
  },
  {
    slug: "nyc-ecommerce-development",
    path: "/nyc-ecommerce-development",
    title: "NYC ecommerce development",
    headline: "NYC ecommerce development for brands ready to grow",
    description:
      "Ecommerce platform work for NYC and national brands: product UX, SEO, feeds, checkout performance, and operational integrations.",
    audience: "Ecommerce and growth leaders",
    bullets: [
      "Rebuilds and modernization",
      "Catalog SEO",
      "Checkout and conversion",
      "Analytics and feeds",
    ],
    process: [
      "Commerce assessment",
      "Architecture",
      "Build and migrate",
      "Launch and optimize",
    ],
  },
  {
    slug: "nyc-custom-software-development",
    path: "/nyc-custom-software-development",
    title: "NYC custom software development",
    headline: "NYC custom software for internal tools, portals, and growth systems",
    description:
      "Custom software delivery for NYC companies that need dashboards, portals, APIs, and secure development practices with ongoing support.",
    audience: "CTO, CIO, and operations leaders",
    bullets: [
      "Discovery and architecture",
      "Secure delivery practices",
      "Integrations",
      "Support model",
    ],
    process: [
      "Discovery",
      "Prototype",
      "Phased build",
      "Support",
    ],
  },
  {
    slug: "nyc-ai-visibility-consulting",
    path: "/nyc-ai-visibility-consulting",
    title: "NYC AI visibility consulting",
    headline: "NYC AI visibility consulting for brands that need clarity, not hype",
    description:
      "Measure AI mentions and citations, identify gaps versus competitors, and prioritize content and entity work without guaranteed ranking claims.",
    audience: "Marketing and digital leaders in NYC",
    bullets: [
      "AI visibility baselines",
      "Competitor citation analysis",
      "Content readiness",
      "Executive reporting",
    ],
    process: [
      "Baseline",
      "Roadmap",
      "Implementation",
      "Monitor",
    ],
  },
  {
    slug: "nyc-mobile-app-development",
    path: "/nyc-mobile-app-development",
    title: "NYC mobile app development",
    headline: "NYC mobile app development with enterprise delivery discipline",
    description:
      "Mobile apps for NYC companies that need requirements clarity, stakeholder process, store submission support, and post-launch maintenance.",
    audience: "Product and operations leaders",
    bullets: [
      "Discovery and UX",
      "iOS / Android / cross-platform options",
      "QA and release process",
      "Maintenance retainers",
    ],
    process: [
      "Discovery",
      "Design",
      "Build and QA",
      "Launch and support",
    ],
  },
];

export const caseStudies = [
  {
    industry: "Professional services · Manhattan",
    problem: "Fragmented service pages and weak local/national demand capture.",
    scope: "Enterprise SEO assessment + service-line architecture + technical fixes",
    team: "SEO lead, technical SEO, content strategist",
    timeline: "12 weeks illustrative program",
    technology: "Next.js site, analytics, Search Console",
    work: "IA cleanup, technical remediation, content briefs, executive reporting",
    beforeAfter: "Illustrative: clearer service architecture and improved crawl efficiency",
    result: "Illustrative sample project — not an actual customer result",
    quote: null as string | null,
  },
  {
    industry: "Ecommerce brand · U.S.",
    problem: "Product templates underperforming on SEO, schema, and conversion clarity.",
    scope: "Ecommerce SEO + PDP/collection optimization roadmap",
    team: "Ecommerce SEO, developer, analytics",
    timeline: "8 weeks illustrative sprint",
    technology: "Shopify / headless-ready patterns",
    work: "Template SEO, schema plan, feed readiness, conversion notes",
    beforeAfter: "Illustrative: healthier product schema coverage and clearer PDP hierarchy",
    result: "Illustrative sample project — not an actual customer result",
    quote: null as string | null,
  },
  {
    industry: "Healthcare group · NYC",
    problem: "Multiple locations with inconsistent pages and weak AI/local readiness.",
    scope: "Multi-location SEO + corporate site recommendations",
    team: "SEO lead, UX, project manager",
    timeline: "Assessment in 2 weeks; roadmap for 90 days",
    technology: "WordPress/enterprise CMS patterns",
    work: "Location page standards, GBP guidance, accessibility notes",
    beforeAfter: "Illustrative: standardized location templates and prioritized backlog",
    result: "Illustrative sample project — not an actual customer result",
    quote: null as string | null,
  },
] as const;

export const capabilityDeckSections = [
  { title: "Company overview", body: "ShelfSEO is a NYC-based SEO and digital growth agency serving local businesses and growing companies across major U.S. markets." },
  { title: "What ShelfSEO does", body: "Enterprise SEO, AI visibility, corporate websites, ecommerce systems, custom software, and ongoing support — with separate packaging from local starter offers." },
  { title: "Core capabilities", body: "Search visibility programs, digital platform delivery, integrations, dashboards, and measurable reporting for marketing and executive stakeholders." },
  { title: "Delivery process", body: "Discovery → written scope → RACI and milestones → approvals → delivery → verification → support." },
  { title: "Security and privacy", body: "Secure development practices, least-privilege access, and human approval before production deployment. Security controls and compliance requirements are reviewed during project discovery." },
  { title: "Technology experience", body: "React, Next.js, TypeScript, Node.js, Python, PostgreSQL, Supabase, Firebase, Stripe, Shopify, WordPress, Webflow, AWS, Cloudflare, GitHub, Docker — selected per project needs." },
  { title: "SEO methodology", body: "Page-by-page audits, prioritized remediation, AI visibility review, and Detected → Recommended → In progress → Verified reporting." },
  { title: "Website and app methodology", body: "Requirements, UX, design systems, development, QA, launch, and maintenance with change control." },
  { title: "Reporting and dashboards", body: "Executive, marketing, and technical report layers with exportable summaries for internal forwarding." },
  { title: "Example project structure", body: "Assessment, roadmap, sprint backlog, approvals, deployment notes, and support handoff." },
  { title: "Client communication process", body: "Single project owner, scheduled status reviews, written decisions, and stakeholder-friendly updates." },
  { title: "Support model", body: "Post-launch retainers with defined response paths, release windows, and escalation contacts." },
  { title: "Starting engagement sizes", body: "Corporate assessments from $2,500; enterprise retainers and builds scoped from the ranges published on /corporate." },
  { title: "Contact information", body: "Email hello@shelfseo.com · New York, NY · Request a corporate growth assessment at /contact?intent=corporate-assessment" },
] as const;
