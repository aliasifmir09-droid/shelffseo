import { companyContact } from "@/lib/content/company-contact";
import { toolCount } from "@/lib/tools/catalog";

const count = toolCount();

/** Shared long-form content for the free SEO report ranking cluster. */
export const freeReportCluster = {
  checks: [
    {
      t: "Title tags & meta descriptions",
      d: "Missing, duplicate, or weak titles and descriptions reduce clicks from search results and confuse what the page is about.",
    },
    {
      t: "Headings & page structure",
      d: "Unclear H1–H3 structure makes pages harder for people and search engines to understand.",
    },
    {
      t: "Content depth signals",
      d: "Thin or unclear pages struggle to rank for commercial and local queries that need real answers.",
    },
    {
      t: "Technical crawl access",
      d: "Status codes, redirects, robots cues, and index barriers that can keep important pages out of search.",
    },
    {
      t: "Canonical & duplicate cues",
      d: "Conflicting URL versions can split authority and hide the page you want ranked.",
    },
    {
      t: "Schema & structured data",
      d: "Missing Organization, LocalBusiness, Product, FAQ, or service markup limits rich results and AI understanding.",
    },
    {
      t: "Mobile usability cues",
      d: "Hard-to-tap layouts and mobile friction hurt engagement — and search systems notice experience quality.",
    },
    {
      t: "Performance cues",
      d: "Slow, heavy pages frustrate visitors and can hold back rankings when competitors load faster.",
    },
    {
      t: "Internal linking gaps",
      d: "Important pages that are hard to reach from your own site get less crawl attention and weaker topical strength.",
    },
    {
      t: "AI search readiness",
      d: "Clarity, facts, and structure that help AI answers cite your business instead of a competitor.",
    },
    {
      t: "AI feed readiness",
      d: "UCP/ACP discovery, /llms.txt, AI crawler access, and product feed attributes so shopping agents can find and quote you.",
    },
    {
      t: "Local visibility cues",
      d: "NAP consistency and local relevance signals that matter for NYC, New York, and multi-city businesses.",
    },
    {
      t: "Prioritized action list",
      d: "Errors, warnings, and notices so you know what to fix first — then call ShelfSEO for the solution.",
    },
  ],

  audiences: [
    {
      t: "Local businesses",
      d: "Restaurants, salons, contractors, clinics, and storefronts that need Google visibility and a site that converts callers.",
    },
    {
      t: "Professional services",
      d: "Law firms, medical practices, accountants, and consultants who need trust-building pages and clear service SEO.",
    },
    {
      t: "Ecommerce & brands",
      d: "Product and collection pages that need schema, speed, and AI shopping readiness — not just pretty design.",
    },
    {
      t: "Growing companies",
      d: "Teams expanding beyond one city who need national SEO plus a website that can scale with content and landing pages.",
    },
  ],

  afterCall: [
    {
      t: "We review your free report together",
      d: "You already see the problems. On the call we translate them into a clear fix plan — website, SEO, or both.",
    },
    {
      t: "Website development from $1,000",
      d: "Starter websites from $1,000, redesigns, and corporate builds that are structured for search from day one.",
    },
    {
      t: "SEO execution after the audit",
      d: "Technical fixes, content, local SEO, and AI visibility work so rankings and leads can improve over time.",
    },
    {
      t: "Reporting you can understand",
      d: "Detected → verified style updates so you see what improved — not vanity dashboards with no action.",
    },
  ],

  glossary: [
    {
      t: "SEO score",
      d: "A 0–100 snapshot of how healthy the checked URL looks for search and AI discovery based on the issues found.",
    },
    {
      t: "Errors",
      d: "High-impact problems that often block indexing, trust, or clicks. Fix these first.",
    },
    {
      t: "Warnings",
      d: "Important quality issues that commonly hold rankings and conversions back.",
    },
    {
      t: "Notices",
      d: "Improvements that strengthen pages even when they are not critical blockers.",
    },
    {
      t: "On-page SEO",
      d: "What is on the page: titles, headings, copy clarity, and how well the content matches search intent.",
    },
    {
      t: "Technical SEO",
      d: "How search engines reach and interpret the site: crawl access, status codes, structure, and indexability.",
    },
    {
      t: "Schema",
      d: "Structured data that labels your business, services, products, and FAQs for search engines and AI systems.",
    },
    {
      t: "AI search readiness",
      d: "How clearly your site can be understood and cited when people get answers from AI search experiences.",
    },
    {
      t: "AI feed readiness",
      d: "Whether agents can discover your store (UCP/ACP), read /llms.txt, crawl key paths, and trust product feed attributes like GTIN, shipping, and returns.",
    },
  ],

  industries: [
    { href: "/seo-for-law-firms", label: "Law firms" },
    { href: "/seo-for-dentists", label: "Dentists" },
    { href: "/seo-for-medical-practices", label: "Medical practices" },
    { href: "/seo-for-restaurants", label: "Restaurants" },
    { href: "/seo-for-contractors", label: "Contractors" },
    { href: "/seo-for-real-estate", label: "Real estate" },
    { href: "/seo-for-ecommerce-brands", label: "Ecommerce brands" },
    { href: "/seo-for-salons", label: "Salons" },
  ],

  geoLinks: [
    { href: "/nyc-seo-agency", label: "NYC SEO agency" },
    { href: "/seo-company-nyc", label: "NYC SEO company" },
    { href: "/seo/new-york", label: "New York SEO" },
    { href: "/queens-seo", label: "Queens SEO" },
    { href: "/manhattan-seo", label: "Manhattan SEO" },
    { href: "/midtown-seo", label: "Midtown SEO" },
    { href: "/seo-for-nyc-law-firms", label: "SEO for New York law firms" },
    { href: "/brooklyn-seo", label: "Brooklyn SEO" },
    { href: "/national-seo", label: "Nationwide SEO" },
    { href: "/usa-seo-services", label: "USA SEO services" },
    { href: "/locations", label: "All locations" },
  ],

  relatedGuides: [
    {
      href: "/learn/free-seo-report",
      label: "How to read a free SEO report",
      blurb: "Score, errors, warnings, notices — and what to do next.",
    },
    {
      href: "/learn/website-seo-audit",
      label: "What a website SEO audit should include",
      blurb: "Full audit scope vs a free single-URL problem report.",
    },
    {
      href: "/learn/seo-score-explained",
      label: "SEO score explained",
      blurb: "What the 0–100 score means and when to call for help.",
    },
    {
      href: "/learn/fix-seo-errors",
      label: "How to prioritize SEO errors",
      blurb: "Fix order that protects rankings and leads.",
    },
    {
      href: "/learn/free-website-seo-test",
      label: "Free website SEO test checklist",
      blurb: "Quick checklist before and after you run the free report.",
    },
    {
      href: "/learn/free-seo-checker-comparison",
      label: "Free SEO checker comparison",
      blurb: "What a better free report includes — and our call-for-fix path.",
    },
  ],

  reportIntro: `ShelfSEO’s free full SEO report reads the public page and lists the problems in plain English. You see the score and the issue list for free. For the solution, call ${companyContact.phone}.`,

  checkerIntro: `This SEO checker online reads one public URL and lists the problems on that page: missing or weak titles, headings, index blockers, and other on-page issues. Use it when you want to test a site for SEO before you pay for a larger audit. Speed numbers appear only when Google PageSpeed returns a live result. Log in with one email for one free report, then call ${companyContact.phone} if you want the fixes done.`,

  whyGapsMatter: [
    "Missing titles and weak copy mean people never click — even if you somehow rank.",
    "Technical barriers can keep your best pages out of Google entirely.",
    "Weak schema and unclear facts make it harder for AI search to recommend you.",
    "A slow or confusing mobile site loses leads before SEO work can pay off.",
    "Without a prioritized list, teams fix the wrong things and waste months.",
  ],

  nycBlock: `ShelfSEO is based at ${companyContact.addressLine}. We help New York City businesses — and clients nationwide — turn a free problem report into real website and SEO work. Local shops in Queens, Manhattan, and Brooklyn use the same free report path as national brands.`,
} as const;

export const expandedFreeReportFaqs = [
  {
    q: "Can I run an SEO check online?",
    a: "Yes. Paste one public website URL into the SEO checker online. The check reads that page and lists the problems it finds. One email gets one free report for one website.",
  },
  {
    q: "Can I test a site for SEO before a paid audit?",
    a: "Yes. The free check is a first look at one public URL. A paid audit goes deeper across the site, priorities, and a fix plan.",
  },
  {
    q: "Is the SEO report really free?",
    a: "Yes. Log in with your email, paste one website, and get one free report of the problems found on that public URL — SEO score, errors, warnings, and notices.",
  },
  {
    q: "How do I get the solution after the free report?",
    a: `Call ShelfSEO at ${companyContact.phone}, email ${companyContact.email}, or use the contact form. We fix problems with website development and SEO services for NYC, New York, and nationwide businesses.`,
  },
  {
    q: "What does the free website SEO report check?",
    a: "The free report reads the public page for title, headings, index signals, schema, and visible copy. Speed numbers appear only when Google PageSpeed returns a live measurement.",
  },
  {
    q: "Is this a free SEO checker for any website?",
    a: "Yes. You can paste any public website URL. Ownership verification is not required. The check reads that public URL and does not crawl the rest of the site.",
  },
  {
    q: "What is the difference between the free SEO report and a paid SEO audit?",
    a: "The free report gives you a clear problem list on the URL you submit. A paid specialist audit goes deeper across the site, priorities, competitors, and a scoped fix plan. Start free, then call us if you want full execution.",
  },
  {
    q: "Do I need a new website if the report shows many errors?",
    a: "Not always. Some issues are SEO and content fixes on the current site. When structure, speed, or design blocks growth, a Starter website or redesign may be the faster path. We advise on the call.",
  },
  {
    q: "Can ShelfSEO fix the problems you find?",
    a: "Yes. That is the point of the free report funnel: see problems free, then hire ShelfSEO for website and SEO solutions — not another software subscription.",
  },
  {
    q: "How fast can I get results after calling?",
    a: "Timeline depends on the issues. Technical and on-page fixes can start quickly; rankings compound over time. We set expectations on the first call based on your report.",
  },
  {
    q: "Who should use ShelfSEO’s free SEO report?",
    a: "Local businesses, professional services, ecommerce brands, and growing companies that want a clear list of website problems — then a partner to fix them.",
  },
  {
    q: "Does the free report work for local SEO in New York?",
    a: `Yes. Local businesses use it to spot site issues that hurt Google Maps and local pack visibility, then call ShelfSEO for local SEO and website fixes. HQ: ${companyContact.addressLine}.`,
  },
  {
    q: "Is there a limit to how many free reports I can run?",
    a: "One email gets one free report, one time, for one website. If you need another scan, multi-location audits, or ongoing work, call us for a service plan.",
  },
  {
    q: "Where is ShelfSEO based?",
    a: `ShelfSEO is based at ${companyContact.addressLine}. Phone: ${companyContact.phone}. We serve New York City, New York State, and nationwide.`,
  },
];
