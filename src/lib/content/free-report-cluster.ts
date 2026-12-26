import { companyContact } from "@/lib/content/company-contact";
import { toolCount } from "@/lib/tools/catalog";

const count = toolCount();

/** Shared long-form content for the free SEO report ranking cluster. */
export const freeReportCluster = {
  checks: [
    {
      t: "Site score",
      d: "A 0–100 score from the live page check. It is separate from Google visit estimates.",
    },
    {
      t: "Pages checked",
      d: "The homepage and a sample of other pages, with the title, heading, and picture details found on each page.",
    },
    {
      t: "Titles and descriptions",
      d: "Missing, repeated, or long titles and missing short descriptions on the pages this check opened.",
    },
    {
      t: "Headings and pictures",
      d: "Pages with no main heading, more than one main heading, or pictures with no description.",
    },
    {
      t: "Sitemap and broken links",
      d: "Whether the site has a readable sitemap, and which checked pages or internal links do not open.",
    },
    {
      t: "Phone speed",
      d: "Google’s phone speed score, shown only when PageSpeed returns a live measurement.",
    },
    {
      t: "Google searches and visits",
      d: "Estimated US searches and monthly visits from Google. These are search-data estimates, not Search Console clicks.",
    },
    {
      t: "Top places",
      d: "How many estimated searches sit in the top 3, on the first page, and on page 2.",
    },
    {
      t: "Top searches",
      d: "The searches where this website appears, with the estimated place, monthly searches, and ranking page.",
    },
    {
      t: "Links to the website",
      d: "Estimated referring domains, referring pages, and backlinks.",
    },
    {
      t: "Homepage search preview",
      d: "The title and short description Google can use for the homepage.",
    },
    {
      t: "Problems to fix",
      d: "Serious problems first, then smaller ones, with the pages named in the finding.",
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
      t: "Site score",
      d: "A 0–100 snapshot of the live page check. It is not a Google ranking and it is not the estimated visit count.",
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

  reportIntro: `ShelfSEO’s free SEO report checks one website, lists the site problems, and shows estimated Google searches, visits, and links. For the solution, call ${companyContact.phone}.`,

  checkerIntro: `This SEO checker online reads one website: the homepage and a sample of other pages. It lists site problems, then shows estimated Google searches, visits, and links. Those Google figures are estimates, not Search Console clicks. Speed numbers appear only when Google PageSpeed returns a live result. Log in with one email for one free report, then call ${companyContact.phone} if you want the fixes done.`,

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
    a: "Yes. Paste one public website URL into the SEO checker online. The check reads the homepage and a sample of other pages, lists the site problems, and shows estimated Google figures for that website. One email gets one free report for one website.",
  },
  {
    q: "Can I test a site for SEO before a paid audit?",
    a: "Yes. The free check is a first look at one website. A paid audit goes deeper across the site, priorities, and a fix plan.",
  },
  {
    q: "Is the SEO report really free?",
    a: "Yes. Log in with your email, paste one website, and get one free report: the site score, the problems found, and estimated Google searches, visits, and links.",
  },
  {
    q: "How do I get the solution after the free report?",
    a: `Call ShelfSEO at ${companyContact.phone}, email ${companyContact.email}, or use the contact form. We fix problems with website development and SEO services for NYC, New York, and nationwide businesses.`,
  },
  {
    q: "What does the free website SEO report check?",
    a: "The free report checks titles, headings, picture descriptions, the sitemap, and broken internal links on the homepage and a sample of other pages. It also shows estimated Google searches, visits, and links. Speed numbers appear only when Google PageSpeed returns a live measurement.",
  },
  {
    q: "Is this a free SEO checker for any website?",
    a: "Yes. You can paste any public website URL. Ownership verification is not required. The free check reads the homepage and a sample of other pages on that website.",
  },
  {
    q: "What is the difference between the free SEO report and a paid SEO audit?",
    a: "The free report checks one website and lists the site problems plus estimated Google figures. A paid specialist audit goes deeper across the site, priorities, competitors, and a scoped fix plan. Start free, then call us if you want full execution.",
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
