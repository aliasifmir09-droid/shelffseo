export type CommercialLanding = {
  path: string;
  title: string;
  headline: string;
  description: string;
  eyebrow: string;
  bullets: string[];
  context: string;
  pricing: string;
  examples: string[];
  faqs: { q: string; a: string }[];
  related: string[];
  intent: "seo" | "websites" | "local" | "ecommerce" | "apps";
};

/**
 * High-intent commercial landings for Google competition.
 * Each page targets a distinct hire / cost / location query — not clones.
 */
export const commercialLandings: CommercialLanding[] = [
  {
    path: "/web-design-agency",
    title: "Web design agency · SEO-ready websites",
    headline: "Web design agency that builds sites Google can rank",
    description:
      "ShelfSEO is a web design agency based in NYC. We design and ship SEO-ready websites for U.S. businesses — clear structure, fast pages, and conversion paths — from our Jackson Heights headquarters.",
    eyebrow: "Web design agency · NYC HQ · nationwide",
    bullets: [
      "SEO-ready information architecture",
      "Mobile-first layouts and Core Web Vitals focus",
      "Service, location, and conversion pages",
      "Launch QA with analytics and search console setup",
      "Optional SEO Fix Sprint after launch",
    ],
    context:
      "Most web design agencies stop at visuals. Buyers searching “web design agency” also need crawlable structure, titles, and lead paths. We design for both brand and organic demand.",
    pricing: "Website Starter from $1,000 · Growth and Corporate scoped after a call.",
    examples: [
      "Brochure sites with no indexable service pages",
      "Beautiful themes with buried phone CTAs on mobile",
      "Launches without sitemap, schema, or measurement",
    ],
    faqs: [
      {
        q: "Do you only design, or also build?",
        a: "We design and build. Starter, Growth, and Corporate packages include launch-ready pages—not mockups alone.",
      },
      {
        q: "Can you redesign an existing site?",
        a: "Yes. Redesigns keep what ranks when it helps, then rebuild templates that block leads or crawl.",
      },
    ],
    related: ["/website-design-nyc", "/websites/starter", "/hire-seo-agency"],
    intent: "websites",
  },
  {
    path: "/website-design-nyc",
    title: "Website design NYC — SEO-ready sites from $1,000",
    headline: "Website design in NYC for businesses that need leads",
    description:
      "NYC website design from ShelfSEO in Jackson Heights. We build fast, SEO-ready sites for local businesses, professional firms, and brands selling across New York and the U.S.",
    eyebrow: "Website design NYC · Queens HQ",
    bullets: [
      "NYC-aware service and neighborhood pages",
      "Mobile booking and call CTAs",
      "LocalBusiness schema and NAP consistency",
      "Starter websites from $1,000",
      "Same-day call-back during business hours",
    ],
    context:
      "“Website design NYC” buyers want a local team that understands borough search and Google Business Profile alignment—not a generic template mill.",
    pricing: "Starter from $1,000 · Growth packages for multi-service NYC firms.",
    examples: [
      "Manhattan firm with a Flash-era brochure site",
      "Brooklyn clinic with no treatment landing pages",
      "Queens contractor ranking for brand only",
    ],
    faqs: [
      {
        q: "Do you meet in person in NYC?",
        a: "We work primarily by phone and video from Jackson Heights. On-site visits can be scoped for Corporate engagements.",
      },
      {
        q: "Do you serve clients outside NYC?",
        a: "Yes. NYC HQ with nationwide delivery across the United States.",
      },
    ],
    related: ["/nyc-website-development", "/manhattan-website-design", "/websites/starter"],
    intent: "websites",
  },
  {
    path: "/hire-seo-agency",
    title: "Hire an SEO Agency · Nationwide from NYC · ShelfSEO",
    headline: "Hire an SEO agency that ships fixes for New York and U.S. businesses",
    description:
      "Hire ShelfSEO for prioritized SEO work with clear reporting. We also develop websites from $1,000 and applications from $8,000 for New York and U.S. businesses.",
    eyebrow: "Hire SEO agency · NYC HQ · nationwide",
    bullets: [
      "Free SEO report to see gaps before you hire",
      "SEO Fix Sprint for urgent technical issues",
      "NYC / New York programs and nationwide retainers",
      "Detected → Verified reporting after each sprint",
      "Call-back—usually within minutes on weekdays",
    ],
    context:
      "People searching “hire SEO agency” compare process, price floors, and proof. We lead with a free report and fixed-scope sprints — for New York buyers and U.S. brands that need national rollout.",
    pricing:
      "Free report · Fix Sprint $500–$1,500 · Local SEO $750–$2,000/mo · National retainers after market map.",
    examples: [
      "Agencies that only deliver monthly PDFs",
      "Sites with index bloat and ignored Search Console",
      "Local businesses with strong reviews but weak pages",
      "Multi-state brands needing one SEO operating system",
    ],
    faqs: [
      {
        q: "How fast can you start?",
        a: "After a short call we can start a Fix Sprint or audit within days, depending on access and scope.",
      },
      {
        q: "Do you only work in New York?",
        a: "No. NYC is headquarters and proof market. We run nationwide SEO programs across priority U.S. metros.",
      },
      {
        q: "Do you guarantee rankings?",
        a: "No honest agency can. We guarantee clear prioritization, shipped work, and re-measurement—not fabricated #1 promises.",
      },
    ],
    related: ["/national-seo", "/usa-seo-services", "/how-we-rank-nationwide", "/nyc-seo-agency", "/free-seo-checker"],
    intent: "seo",
  },
  {
    path: "/google-business-profile",
    title: "Google Business Profile SEO & setup",
    headline: "Google Business Profile support that matches your website",
    description:
      "ShelfSEO helps U.S. businesses align Google Business Profile categories, services, photos, and NAP with SEO-ready website pages—so Maps and organic search reinforce each other.",
    eyebrow: "Google Business Profile · local SEO",
    bullets: [
      "Category and service alignment",
      "NAP consistency across site and directories",
      "Photo and post guidance",
      "Landing pages that match GBP services",
      "Review response and Q&A hygiene coaching",
    ],
    context:
      "GBP alone does not fix a thin website. We connect profile fields to real service and location pages so Google sees one coherent local business.",
    pricing: "Often bundled with Local SEO retainers or a Fix Sprint after audit.",
    examples: [
      "Wrong primary categories hiding the business",
      "Website phone number that does not match GBP",
      "Service-area businesses with no supporting pages",
    ],
    faqs: [
      {
        q: "Do you manage GBP day-to-day for us?",
        a: "We set structure and coaching; ongoing posting can be included in monthly local retainers.",
      },
      {
        q: "Can you help if the listing is suspended?",
        a: "We can advise on reinstatement paths. Outcomes depend on Google’s review of your documentation.",
      },
    ],
    related: [
      "/google-business-profile-checklist",
      "/seo/local-seo",
      "/local-seo-nyc",
      "/hire-seo-agency",
    ],
    intent: "local",
  },
  {
    path: "/shopify-seo",
    title: "Shopify SEO · product & collection visibility",
    headline: "Shopify SEO for products, collections, and shopping visibility",
    description:
      "Improve Shopify SEO with template titles, collection content, product schema, crawl hygiene, and speed—so your catalog can compete in Google and shopping surfaces.",
    eyebrow: "Shopify SEO · ecommerce",
    bullets: [
      "Product and collection template SEO",
      "JSON-LD product schema checks",
      "Indexation and faceted navigation guidance",
      "Core Web Vitals on theme templates",
      "Optional feed / AI shopping readiness",
    ],
    context:
      "Shopify SEO fails when every product shares thin titles or filters create crawl traps. We prioritize templates that affect the most revenue URLs first.",
    pricing: "Ecommerce SEO programs often start $3,000–$15,000 depending on catalog size.",
    examples: [
      "Duplicate titles across variant-heavy catalogs",
      "Collections with no unique copy",
      "Apps injecting slow scripts on every PDP",
    ],
    faqs: [
      {
        q: "Do you rebuild the whole theme?",
        a: "Only when needed. Many wins come from template SEO, schema, and speed fixes inside your current theme.",
      },
      {
        q: "Do you also build Shopify stores?",
        a: "Yes—see our Shopify store packages. SEO can start on a store you already run.",
      },
    ],
    related: ["/ecommerce/shopify-stores", "/ecommerce-seo", "/hire-seo-agency"],
    intent: "ecommerce",
  },
  {
    path: "/wordpress-website",
    title: "WordPress website design & SEO",
    headline: "WordPress websites built to rank and convert",
    description:
      "ShelfSEO designs and launches WordPress sites with clean structure, performance hygiene, and SEO foundations—for small businesses and professional firms across the U.S.",
    eyebrow: "WordPress website · SEO-ready",
    bullets: [
      "Custom or carefully configured themes",
      "Editor-friendly page templates",
      "Technical SEO basics at launch",
      "Security and update guidance",
      "Optional ongoing SEO after launch",
    ],
    context:
      "WordPress is flexible—and easy to bloat. We ship lean builds with a clear page model so editors can publish without breaking SEO.",
    pricing: "Comparable to Website Starter/Growth ranges; complexity depends on plugins and migrations.",
    examples: [
      "Page builders creating thousands of DOM nodes",
      "Plugin stacks blocking Core Web Vitals",
      "Blog-only sites with no commercial service pages",
    ],
    faqs: [
      {
        q: "Do you migrate from Wix or Squarespace?",
        a: "Yes. We plan redirects and content mapping so rankings are not wiped on cutover.",
      },
      {
        q: "Do you only work in WordPress?",
        a: "No. We also ship Next.js and Shopify when those fit better. WordPress remains a strong fit for many editor-led sites.",
      },
    ],
    related: ["/websites/starter", "/website-design-nyc", "/web-design-agency"],
    intent: "websites",
  },
  {
    path: "/website-design-cost",
    title: "Website design cost · U.S. pricing guidance",
    headline: "Website design cost: what U.S. businesses actually pay",
    description:
      "Clear website design cost ranges from ShelfSEO: Starter sites from $1,000, Growth builds for multi-service firms, and Corporate scopes for larger teams—plus what drives price up or down.",
    eyebrow: "Website design cost · transparent floors",
    bullets: [
      "Starter website from $1,000",
      "What is included vs add-ons",
      "Cost drivers: pages, integrations, content",
      "SEO foundations in every build",
      "Free estimate call—we call you back",
    ],
    context:
      "Searchers for “website design cost” want honest floors—not “contact us for pricing” fog. We publish starting ranges and scope what changes the number.",
    pricing: "Starter from $1,000 · Growth and Corporate quoted after a short call.",
    examples: [
      "Five-page brochure vs multi-location service architecture",
      "Stock content vs client-provided photography",
      "Simple contact form vs booking or ecommerce",
    ],
    faqs: [
      {
        q: "Is $1,000 a full custom design system?",
        a: "Starter is a focused launch package with SEO foundations. Larger brands use Growth or Corporate for deeper design systems.",
      },
      {
        q: "Are there monthly fees?",
        a: "Hosting/maintenance and SEO retainers are optional and scoped separately after launch.",
      },
    ],
    related: ["/website-cost-estimator", "/websites/starter", "/pricing"],
    intent: "websites",
  },
  {
    path: "/local-seo-nyc",
    title: "Local SEO NYC for Maps and search",
    headline: "Local SEO in NYC for Maps, neighborhoods, and calls",
    description:
      "Local SEO for New York City businesses: Google Business Profile alignment, borough and neighborhood pages, on-page fixes, and measurement—from ShelfSEO in Jackson Heights.",
    eyebrow: "Local SEO NYC · Jackson Heights HQ",
    bullets: [
      "GBP + website NAP alignment",
      "Borough and service-area pages",
      "On-page and technical fixes",
      "Review and citation guidance",
      "Monthly local reporting",
    ],
    context:
      "NYC local SEO is neighborhood-specific. Generic citywide copy loses to pages that match how people search by borough and service.",
    pricing: "Local SEO retainers commonly start $750–$2,000/mo depending on locations and competition.",
    examples: [
      "Clinic ranking for brand but invisible for treatments",
      "Contractor with one thin homepage",
      "Restaurant with great reviews and a slow mobile site",
    ],
    faqs: [
      {
        q: "Do you cover all five boroughs?",
        a: "Yes—Manhattan, Brooklyn, Queens, Bronx, and Staten Island—plus nearby New York markets.",
      },
      {
        q: "Is local SEO the same as national SEO?",
        a: "No. Local SEO prioritizes Maps, proximity, and service-area intent. National SEO targets broader U.S. demand.",
      },
    ],
    related: ["/nyc-local-seo", "/google-business-profile", "/nyc-seo-agency"],
    intent: "local",
  },
  {
    path: "/manhattan-website-design",
    title: "Manhattan website design — Midtown and nearby neighborhoods",
    headline: "Manhattan website design for firms that need a clear site and a way to call",
    description:
      "Manhattan website design from ShelfSEO in Jackson Heights. Sites for Midtown, the Upper East Side, the Upper West Side, Tribeca, SoHo, Chelsea, the West Village, and the Financial District. Starter sites from $1,000.",
    eyebrow: "Manhattan website design · Jackson Heights office",
    bullets: [
      "Service and practice pages that match what a Manhattan buyer searches",
      "Call and contact paths above the fold on mobile",
      "The firm’s own address, not a made-up Manhattan office",
      "Technical SEO at launch",
      "Starter from $1,000 · Growth when the firm needs more pages",
    ],
    context:
      "Manhattan website searches often name a neighborhood or a practice. A Midtown law firm, an Upper East Side clinic, and a SoHo shop do not need the same pages. ShelfSEO designs those sites from 37-68 74th St, Jackson Heights. We do not list a Manhattan storefront.",
    pricing: "Starter from $1,000. Professional firms often need Growth scope. No ranking guarantee.",
    examples: [
      "A Midtown law firm with PDF-only practice descriptions",
      "An Upper East Side clinic that hides booking below a long essay",
      "A SoHo shop whose mobile site never says what a visitor can buy",
    ],
    faqs: [
      {
        q: "Are you based in Manhattan?",
        a: "No. The office is 37-68 74th St, Jackson Heights, NY 11372. Phone (917) 460-5550. We design Manhattan websites from that New York office.",
      },
      {
        q: "Do you build a separate page for each Manhattan neighborhood?",
        a: "Only when the page can say something true about that neighborhood and that business. A page that only swaps the neighborhood name is not useful.",
      },
    ],
    related: ["/manhattan-seo", "/manhattan-website-development", "/websites", "/website-design-nyc"],
    intent: "websites",
  },
  {
    path: "/brooklyn-website-design",
    title: "Brooklyn website design",
    headline: "Brooklyn website design for local brands and service businesses",
    description:
      "Build a Brooklyn-ready website with neighborhood context, mobile call CTAs, and SEO structure—from ShelfSEO in NYC.",
    eyebrow: "Brooklyn website design",
    bullets: [
      "Neighborhood and service landing pages",
      "Mobile-first lead capture",
      "GBP-aligned NAP",
      "Fast templates",
      "Launch with analytics",
    ],
    context:
      "Brooklyn search often includes neighborhood modifiers. Sites that only say “Brooklyn” once rarely win those queries.",
    pricing: "Starter from $1,000 · scoped Growth for multi-location Brooklyn brands.",
    examples: [
      "Restaurant with Instagram-only presence",
      "Contractor missing neighborhood pages",
      "Studio with a gallery and no services index",
    ],
    faqs: [
      {
        q: "Can you highlight specific Brooklyn neighborhoods?",
        a: "Yes—when you actually serve them. We avoid doorway spam and write real service-area pages.",
      },
    ],
    related: ["/brooklyn-seo", "/brooklyn-heights-website-design", "/website-design-nyc", "/websites/starter"],
    intent: "websites",
  },
  {
    path: "/queens-website-design",
    title: "Queens website design",
    headline: "Queens website design from a Jackson Heights team",
    description:
      "Website design for Queens businesses—built locally by ShelfSEO in Jackson Heights with SEO foundations and clear call-back paths.",
    eyebrow: "Queens website design · local HQ",
    bullets: [
      "Local service pages",
      "Bilingual content guidance when needed",
      "Mobile call CTAs",
      "SEO-ready launch",
      "Same-day weekday call-backs",
    ],
    context:
      "We are headquartered in Jackson Heights. Queens businesses get a team that understands the borough’s search patterns and service-area reality.",
    pricing: "Starter from $1,000.",
    examples: [
      "Multi-language audience with English-only thin site",
      "Medical office with no location clarity",
      "Retailer with outdated hours and NAP",
    ],
    faqs: [
      {
        q: "Can we meet near Jackson Heights?",
        a: "Calls come first. In-person meetings can be arranged for larger scopes.",
      },
    ],
    related: ["/queens-seo", "/website-design-nyc", "/contact"],
    intent: "websites",
  },
  {
    path: "/seo-agency-near-me",
    title: "SEO agency near me · NYC & nationwide",
    headline: "Looking for an SEO agency near you? Start with NYC-based ShelfSEO",
    description:
      "“SEO agency near me” often means a responsive local team. ShelfSEO is based in Jackson Heights, NYC, and serves businesses across New York and nationwide with call-backs, audits, and shipped fixes.",
    eyebrow: "SEO agency near me · NYC response",
    bullets: [
      "Local presence with nationwide delivery",
      "Free SEO report before you commit",
      "Phone call-back—usually within minutes on weekdays",
      "Fix Sprints for urgent issues",
      "Clear pricing floors",
    ],
    context:
      "Near-me searches reward relevance and responsiveness. We answer quickly, show gaps in a free report, then propose fixed-scope work.",
    pricing: "Audit and Fix Sprint options before retainers.",
    examples: [
      "National agencies that never pick up the phone",
      "Freelancers with no reporting cadence",
      "Tool-only vendors with no implementation",
    ],
    faqs: [
      {
        q: "I am not in NYC—can you still help?",
        a: "Yes. Near-me intent often means “reachable.” We serve U.S. clients remotely from NYC HQ.",
      },
    ],
    related: ["/hire-seo-agency", "/nyc-seo-agency", "/contact"],
    intent: "seo",
  },
  {
    path: "/seo-company-nyc",
    title: "SEO company NYC — Jackson Heights office",
    headline: "SEO company NYC, working from Jackson Heights",
    description:
      "ShelfSEO is an SEO company in NYC. The office is 37-68 74th St, Jackson Heights, NY 11372. We fix titles, pages, and technical issues for New York businesses, then track the work. Rankings are not guaranteed.",
    eyebrow: "SEO company NYC · Jackson Heights office",
    bullets: [
      "NYC service pages that name the borough or neighborhood the business actually serves",
      "Free SEO checker for one website before paid work",
      "Technical fixes and Fix Sprints",
      "Google Business Profile details that match the website",
      "Jackson Heights headquarters for SEO, websites, and apps",
    ],
    context:
      "People searching for an SEO company in NYC need a real office, a clear offer, and a way to start. ShelfSEO works from Jackson Heights and serves Manhattan, Queens, Brooklyn, and the rest of New York City. The first step is a free SEO checker on one website. Borough pages cover Queens, Manhattan, and Brooklyn. Neighborhood pages cover places such as Midtown and Jackson Heights.",
    pricing: "Free SEO checker · Fix Sprint $500–$1,500 · Local SEO $750–$2,000 · websites from $1,000 · apps from $8,000. No ranking guarantee.",
    examples: [
      "An NYC site whose homepage never says the borough or the service",
      "A Google Business Profile with a phone number that does not match the website",
      "A law firm or clinic with one services page and no practice page",
    ],
    faqs: [
      {
        q: "Where is the ShelfSEO office?",
        a: "37-68 74th St, Jackson Heights, NY 11372. Phone (917) 460-5550. We do not list a separate Manhattan office.",
      },
      {
        q: "Are you an SEO company or a web design shop?",
        a: "ShelfSEO provides SEO, website development, and application development. You can hire SEO, a website, or an app on its own.",
      },
      {
        q: "Do you guarantee NYC rankings?",
        a: "No. We fix the pages and technical issues we can verify. Rankings depend on Google and on the competition.",
      },
      {
        q: "How does an NYC business start?",
        a: "Run the free SEO checker on one website. One email covers one website and 4 free checks in 30 days. Then call (917) 460-5550 if you want the fixes.",
      },
      {
        q: "Are you an SEO company in NYC?",
        a: "Yes. ShelfSEO is an SEO company in NYC, working from 37-68 74th St, Jackson Heights, NY 11372. Phone (917) 460-5550. We serve Manhattan, Queens, Brooklyn, and the rest of New York City.",
      },
    ],
    related: [
      "/nyc-seo-agency",
      "/queens-seo",
      "/manhattan-seo",
      "/brooklyn-seo",
      "/seo-for-nyc-law-firms",
      "/local-seo-nyc",
      "/free-seo-checker",
    ],
    intent: "seo",
  },
  {
    path: "/affordable-seo-services",
    title: "Affordable SEO services · clear starting prices",
    headline: "Affordable SEO services with honest scope—not cheap gimmicks",
    description:
      "Affordable SEO from ShelfSEO means published floors, Fix Sprints, and Starter websites—not ranking guarantees or link schemes. NYC-based, serving the U.S.",
    eyebrow: "Affordable SEO · scoped work",
    bullets: [
      "Fix Sprint $500–$1,500",
      "Local SEO starting ranges published",
      "Website Starter from $1,000 with SEO foundations",
      "Free report before you buy",
      "No fake #1 guarantees",
    ],
    context:
      "“Affordable SEO” attracts risky vendors. We keep prices clear and refuse tactics that can get a domain penalized.",
    pricing: "Start with a free report + optional Fix Sprint before monthly retainers.",
    examples: [
      "Unlimited submission spam packages",
      "Guaranteed rankings offers",
      "Private blog network pitches",
    ],
    faqs: [
      {
        q: "What is the cheapest useful start?",
        a: "Run the free SEO report, then a Fix Sprint for the highest-impact technical issues.",
      },
    ],
    related: ["/seo-fix-sprint", "/pricing", "/hire-seo-agency"],
    intent: "seo",
  },
  {
    path: "/seo-for-small-business",
    title: "SEO for small business",
    headline: "SEO for small businesses that need calls—not vanity traffic",
    description:
      "Practical SEO for small businesses: service pages, Google Business Profile alignment, technical fixes, and simple reporting—from ShelfSEO.",
    eyebrow: "SEO for small business",
    bullets: [
      "Prioritized fix list",
      "Service page structure",
      "Local visibility basics",
      "Starter website option from $1,000",
      "Plain-language reporting",
    ],
    context:
      "Small businesses do not need enterprise theater. They need the next ten fixes that create calls.",
    pricing: "Fix Sprints and local retainers sized to one-location businesses.",
    examples: [
      "Homepage-only sites",
      "Inconsistent NAP",
      "No tracking on phone clicks",
    ],
    faqs: [
      {
        q: "Do I need a new website first?",
        a: "Not always. If the site is unfixable, we may recommend Starter or redesign alongside SEO.",
      },
    ],
    related: ["/website-design-for-small-business", "/affordable-seo-services", "/websites/starter"],
    intent: "seo",
  },
  {
    path: "/technical-seo-agency",
    title: "Technical SEO agency",
    headline: "Technical SEO agency for crawl, index, and speed issues",
    description:
      "ShelfSEO runs technical SEO: crawl budget, indexation, Core Web Vitals, schema, and template fixes—with human approval before deploy.",
    eyebrow: "Technical SEO agency",
    bullets: [
      "Crawl and index diagnostics",
      "CWV and template performance",
      "Schema and canonical hygiene",
      "Log-informed prioritization when available",
      "Re-scan after fixes",
    ],
    context:
      "Technical SEO is where many retainers stall. We ship Fix Sprints so issues move from Detected to Verified.",
    pricing: "Fix Sprint $500–$1,500 for focused technical scopes.",
    examples: [
      "Soft 404s eating crawl budget",
      "Blocked resources hurting rendering",
      "Duplicate canonical clusters",
    ],
    faqs: [
      {
        q: "Do you need repo access?",
        a: "For implementation, yes—or we partner with your developers with a clear patch list.",
      },
    ],
    related: ["/seo-fix-sprint", "/hire-seo-agency", "/performance"],
    intent: "seo",
  },
  {
    path: "/ecommerce-seo-agency",
    title: "Ecommerce SEO agency",
    headline: "Ecommerce SEO agency for catalogs that need organic revenue",
    description:
      "Ecommerce SEO agency services from ShelfSEO: product/collection templates, schema, indexation, and conversion-minded recommendations for U.S. stores.",
    eyebrow: "Ecommerce SEO agency",
    bullets: [
      "Template SEO at scale",
      "Product schema and rich-result readiness",
      "Faceted navigation strategy",
      "Shopify and custom stack experience",
      "Revenue-aware prioritization",
    ],
    context:
      "Catalog SEO is a systems problem. We fix templates and governance—not one product page at a time forever.",
    pricing: "Programs often start $3,000–$15,000 based on catalog complexity.",
    examples: [
      "Thin manufacturer descriptions copied to every PDP",
      "Filtered URLs indexed en masse",
      "Missing availability/price in structured data",
    ],
    faqs: [
      {
        q: "Shopify only?",
        a: "Shopify is common, but we also support custom and other platforms after a stack review.",
      },
    ],
    related: ["/ecommerce-seo", "/shopify-seo", "/hire-seo-agency"],
    intent: "ecommerce",
  },
  {
    path: "/nyc-web-design",
    title: "NYC web design",
    headline: "NYC web design for businesses that need a site that works hard",
    description:
      "NYC web design from ShelfSEO: modern layouts, SEO structure, and conversion paths for New York businesses—Starter from $1,000.",
    eyebrow: "NYC web design",
    bullets: [
      "Design + build + SEO foundations",
      "Mobile call-first UX",
      "Service page systems",
      "Launch checklist",
      "Optional SEO retainers",
    ],
    context:
      "NYC web design searchers compare agencies on speed to launch and whether the site can rank. We publish floors and ship SEO-ready builds.",
    pricing: "Starter from $1,000.",
    examples: [
      "Outdated brochure sites",
      "Template sites with no unique service copy",
      "Design-only handoffs that never get built",
    ],
    faqs: [
      {
        q: "How long does a Starter site take?",
        a: "Often a few weeks once content and approvals are ready.",
      },
    ],
    related: ["/website-design-nyc", "/web-design-agency", "/nyc-website-from-1000"],
    intent: "websites",
  },
  {
    path: "/hire-web-developer",
    title: "Hire a web developer — NYC team, sites from $1,000",
    headline: "Hire a web developer in New York for an SEO-ready site",
    description:
      "Hire a web developer at ShelfSEO in Jackson Heights. Marketing sites, WordPress, Shopify, and custom builds from $1,000, with a written scope and a weekday call-back. You own the site.",
    eyebrow: "Hire web developer · NYC HQ · nationwide",
    bullets: [
      "Fixed-scope website packages from $1,000",
      "Custom development when templates are not enough",
      "SEO and analytics at launch",
      "Human approval before go-live",
      "U.S.-wide remote delivery from NYC",
    ],
    context:
      "Nationwide “hire a web developer” searches reward teams that publish price, process, and live work. We define pages, integrations, and acceptance criteria up front — then call you back.",
    pricing: "Starter from $1,000 · Growth $2,500–$5,000 · apps and complex builds quoted after a call.",
    examples: [
      "Endless hourly bills with no milestone plan",
      "Dev handoff missing redirects",
      "No staging or QA before launch",
    ],
    faqs: [
      {
        q: "Do you build web apps and mobile apps?",
        a: "Yes — custom software from $5,000 and mobile MVPs from $8,000, with website + SEO in the same company.",
      },
      {
        q: "Do you work outside New York?",
        a: "Yes. NYC is HQ; delivery is nationwide across the United States.",
      },
    ],
    related: [
      "/usa-website-development",
      "/websites",
      "/web-design-agency",
      "/hire-app-developer",
      "/software-development",
    ],
    intent: "websites",
  },
  {
    path: "/seo-audit-nyc",
    title: "SEO audit NYC",
    headline: "SEO audit in NYC with a free report and call-back",
    description:
      "Get an SEO audit from ShelfSEO in NYC: free automated report, prioritized issues, and a specialist call-back to explain what to fix first.",
    eyebrow: "SEO audit NYC",
    bullets: [
      "Free SEO report on your URL",
      "Technical, content, and local signals",
      "Prioritized Fix Sprint options",
      "No obligation retainer",
      "Weekday call-backs—usually within minutes",
    ],
    context:
      "NYC audits should connect site issues to local competition and GBP—not generic checklist spam.",
    pricing: "Free report · paid Fix Sprint if you want us to implement.",
    examples: [
      "Ignored Search Console coverage errors",
      "Orphan service pages",
      "Slow LCP on mobile service pages",
    ],
    faqs: [
      {
        q: "Is the free report a full manual audit?",
        a: "It is a fast evidence-based scan. Deeper manual audit work can follow on a call.",
      },
    ],
    related: ["/free-seo-checker", "/seo-fix-sprint", "/hire-seo-agency"],
    intent: "seo",
  },
  {
    path: "/google-ranking-services",
    title: "Google ranking services · ethical SEO",
    headline: "Google ranking services focused on durable, ethical SEO",
    description:
      "ShelfSEO provides Google ranking services through technical SEO, content systems, and local visibility—without fake guarantees or link schemes.",
    eyebrow: "Google ranking services",
    bullets: [
      "Technical and on-page foundations",
      "Content and internal linking",
      "Local SEO where relevant",
      "Measurement and re-scans",
      "Honest forecasting",
    ],
    context:
      "Anyone promising guaranteed #1 rankings is selling risk. We improve the systems that earn rankings over time.",
    pricing: "Scoped after free report and call.",
    examples: [
      "Guaranteed ranking scams",
      "PBNs and spam directories",
      "Ignoring technical debt",
    ],
    faqs: [
      {
        q: "How long until rankings move?",
        a: "It depends on competition and site health. We set expectations on the kickoff call after seeing your report.",
      },
    ],
    related: ["/hire-seo-agency", "/national-seo", "/free-seo-checker"],
    intent: "seo",
  },
  {
    path: "/website-redesign-nyc",
    title: "Website redesign NYC",
    headline: "Website redesign in NYC without wiping your SEO",
    description:
      "NYC website redesign with redirect mapping, template upgrades, and SEO preservation—from ShelfSEO.",
    eyebrow: "Website redesign NYC",
    bullets: [
      "URL and redirect planning",
      "Template modernization",
      "Content migration",
      "Performance pass",
      "Post-launch monitoring",
    ],
    context:
      "Redesigns often destroy rankings when URLs change carelessly. We treat redirects and parity as first-class work.",
    pricing: "Scoped to page count and platform; Starter-level rebuilds possible for smaller sites.",
    examples: [
      "Rebrands that 404 old service URLs",
      "New themes missing schema",
      "Lost blog equity after CMS moves",
    ],
    faqs: [
      {
        q: "Can you redesign on the same CMS?",
        a: "Often yes. Sometimes a platform change is worth it—we recommend based on editor needs and SEO risk.",
      },
    ],
    related: ["/website-redesign", "/website-design-nyc", "/technical-seo-agency"],
    intent: "websites",
  },
  {
    path: "/custom-website-development-nyc",
    title: "Custom website development NYC",
    headline: "Custom website development in NYC for teams that outgrew templates",
    description:
      "Custom website development from ShelfSEO’s NYC team—Next.js and tailored builds when WordPress or page builders are not enough.",
    eyebrow: "Custom website development NYC",
    bullets: [
      "Component-driven builds",
      "SEO routing and metadata systems",
      "Integrations and forms",
      "Performance budgets",
      "Corporate delivery process",
    ],
    context:
      "Custom development is for productized marketing sites and complex IA—not every brochure. We help you choose Starter vs custom honestly.",
    pricing: "Custom scopes quoted after discovery; higher than Starter packages.",
    examples: [
      "Multi-locale corporate sites",
      "Complex calculators and estimators",
      "Design systems shared across brands",
    ],
    faqs: [
      {
        q: "Do you use Next.js?",
        a: "Yes for many custom marketing sites—including shelfseo.com itself.",
      },
    ],
    related: ["/nyc-website-development", "/corporate-website-development", "/hire-web-developer"],
    intent: "websites",
  },
  {
    path: "/local-seo-company",
    title: "Local SEO company",
    headline: "Local SEO company for multi-location and single-location growth",
    description:
      "ShelfSEO is a local SEO company helping U.S. businesses win Maps and local organic results with pages, GBP alignment, and technical fixes.",
    eyebrow: "Local SEO company · nationwide",
    bullets: [
      "Single and multi-location programs",
      "Service-area page systems",
      "GBP support",
      "Citation and review guidance",
      "Monthly reporting",
    ],
    context:
      "Local SEO companies differ by whether they only tweak listings or also fix the website. We do both.",
    pricing: "Retainers commonly start $750–$2,000+/mo by location count.",
    examples: [
      "Franchise pages with duplicate content",
      "Service-area businesses using a storefront model incorrectly",
      "Inconsistent NAP across directories",
    ],
    faqs: [
      {
        q: "Do you work outside New York?",
        a: "Yes—nationwide local SEO programs from NYC HQ.",
      },
    ],
    related: ["/multi-location-seo", "/google-business-profile", "/local-seo-nyc"],
    intent: "local",
  },
  {
    path: "/seo-consultant-nyc",
    title: "SEO consultant NYC",
    headline: "SEO consultant in NYC for strategy plus implementation options",
    description:
      "Work with ShelfSEO as your NYC SEO consultant: audits, prioritization, and optional Fix Sprints so recommendations do not die in a deck.",
    eyebrow: "SEO consultant NYC",
    bullets: [
      "Strategy calls and audits",
      "Roadmaps your team can execute",
      "Implementation available in-house",
      "Reporting cadence",
      "Call-back intake",
    ],
    context:
      "Some clients only need consulting; others need hands-on fixes. We offer both without forcing a huge retainer on day one.",
    pricing: "Assessment and sprint pricing published as floors; retainers optional.",
    examples: [
      "In-house marketers needing a technical partner",
      "Agencies needing a specialist overflow partner",
      "Founders wanting a second opinion before hiring",
    ],
    faqs: [
      {
        q: "Can you advise our developers only?",
        a: "Yes—patch lists and review cycles are available without full implementation.",
      },
    ],
    related: ["/hire-seo-agency", "/seo-audit-nyc", "/seo-fix-sprint"],
    intent: "seo",
  },
  {
    path: "/wordpress-seo",
    title: "WordPress SEO",
    headline: "WordPress SEO: speed, structure, and index hygiene",
    description:
      "WordPress SEO services from ShelfSEO—plugin bloat control, template SEO, Core Web Vitals, and content structure for U.S. business sites.",
    eyebrow: "WordPress SEO",
    bullets: [
      "Theme and plugin performance review",
      "On-page template patterns",
      "XML sitemap and index controls",
      "Schema plugins configured correctly",
      "Content IA for services",
    ],
    context:
      "WordPress SEO fails when every marketing idea becomes another plugin. We reduce friction and fix templates.",
    pricing: "Often starts as a Fix Sprint; retainers for ongoing publishing support.",
    examples: [
      "Three SEO plugins fighting each other",
      "Page builder DOM weight",
      "Draft URLs indexed accidentally",
    ],
    faqs: [
      {
        q: "Do you support WooCommerce?",
        a: "Yes—ecommerce SEO patterns apply, with WordPress-specific template work.",
      },
    ],
    related: ["/wordpress-website", "/technical-seo-agency", "/hire-seo-agency"],
    intent: "seo",
  },
  {
    path: "/small-business-website-design",
    title: "Small business website design",
    headline: "Small business website design that gets you found and called",
    description:
      "Small business website design with SEO foundations, clear services, and a call-back form—Starter from $1,000 at ShelfSEO.",
    eyebrow: "Small business website design",
    bullets: [
      "Essential pages that match search intent",
      "Mobile call CTAs",
      "Basic schema and analytics",
      "Fast launch path",
      "Optional local SEO afterward",
    ],
    context:
      "Small businesses need a working site quickly. Starter packages prioritize clarity over unused enterprise features.",
    pricing: "From $1,000.",
    examples: [
      "Facebook-only businesses ready for a real site",
      "Outdated five-page sites with no mobile UX",
      "Sites with no clear primary CTA",
    ],
    faqs: [
      {
        q: "Do I write the copy?",
        a: "You can provide it, or we guide a lean copy pass during build.",
      },
    ],
    related: ["/website-design-for-small-business", "/websites/starter", "/website-design-cost"],
    intent: "websites",
  },
  {
    path: "/professional-website-design",
    title: "Professional website design",
    headline: "Professional website design for firms that sell expertise",
    description:
      "Professional website design for law, medical, finance, and B2B firms—credibility, service clarity, and SEO structure from ShelfSEO.",
    eyebrow: "Professional website design",
    bullets: [
      "Practice/service architecture",
      "Trust and compliance-minded claims",
      "Attorney/doctor bio patterns",
      "Lead forms and call paths",
      "Technical SEO launch",
    ],
    context:
      "Professional services sites lose when services are buried in PDFs. We make expertise crawlable and convertible.",
    pricing: "Often Growth-tier; Starter for simpler practices.",
    examples: [
      "PDF menus of services",
      "No individual bio URLs",
      "Stock photography with no proof",
    ],
    faqs: [
      {
        q: "Can you work within industry advertising rules?",
        a: "We avoid unverifiable claims and follow your compliance guidance on testimonials and guarantees.",
      },
    ],
    related: ["/website-design-for-law-firms", "/website-design-for-medical-practices", "/websites/growth"],
    intent: "websites",
  },
  {
    path: "/organic-search-agency",
    title: "Organic search agency",
    headline: "Organic search agency for sustainable Google growth",
    description:
      "ShelfSEO is an organic search agency focused on SEO systems: technical health, content, local visibility, and shipped improvements—not paid search alone.",
    eyebrow: "Organic search agency",
    bullets: [
      "Organic strategy and execution",
      "Content and technical programs",
      "AI search visibility readiness",
      "Reporting executives can read",
      "Website builds that support SEO",
    ],
    context:
      "Organic search agencies should connect site development and SEO. We do both under one roof.",
    pricing: "Retainers and sprints after free report.",
    examples: [
      "Paid-only acquisition with no organic plan",
      "Content teams publishing into broken templates",
      "No owner for Search Console",
    ],
    faqs: [
      {
        q: "Do you run Google Ads too?",
        a: "Our focus is organic and websites. We can coordinate with your ads partner.",
      },
    ],
    related: ["/hire-seo-agency", "/national-seo", "/ai-search-visibility"],
    intent: "seo",
  },
  {
    path: "/jackson-heights-seo",
    title: "Jackson Heights SEO company",
    headline: "Jackson Heights SEO company at 37-68 74th St",
    description:
      "ShelfSEO is the Jackson Heights SEO company at 37-68 74th St, NY 11372. Local SEO, websites, and a free check of one website. Call (917) 460-5550.",
    eyebrow: "Jackson Heights SEO · office on 74th St",
    bullets: [
      "Service pages that name Jackson Heights and the service",
      "Google Business Profile details that match the website",
      "Titles, pages, and technical fixes for local searches",
      "Starter websites from $1,000",
      "Call (917) 460-5550 for a weekday call-back",
    ],
    context:
      "ShelfSEO works from 37-68 74th St, Jackson Heights, NY 11372. The phone is (917) 460-5550. Nearby shops, clinics, and restaurants can start with a free check of one website, then call if they want the fixes done. There is no separate Manhattan office.",
    pricing:
      "Free checker · Fix Sprint $500–$1,500 · Local SEO $750–$2,000 · websites from $1,000. Rankings are not guaranteed.",
    examples: [
      "A Jackson Heights storefront with foot traffic and a weak Maps listing",
      "A clinic whose site never names the neighborhood or the service",
      "A restaurant that relies on delivery apps and has no clear menu page",
    ],
    faqs: [
      {
        q: "Where is the ShelfSEO office?",
        a: "37-68 74th St, Jackson Heights, NY 11372. Phone (917) 460-5550.",
      },
      {
        q: "Do you only serve Jackson Heights?",
        a: "No. This page is for Jackson Heights searches. We also serve Queens, New York City, New York, and clients nationwide.",
      },
      {
        q: "How does a Jackson Heights business start?",
        a: "Run the free SEO checker on one website. One email covers one website and 4 free checks in 30 days. Then call (917) 460-5550 if you want the fixes.",
      },
      {
        q: "Do you guarantee Jackson Heights rankings?",
        a: "No. We fix the pages and technical issues we can verify. Rankings depend on Google and on the other businesses in the results.",
      },
    ],
    related: ["/queens-seo", "/seo-company-nyc", "/free-seo-checker", "/contact"],
    intent: "local",
  },
  {
    path: "/astoria-seo",
    title: "Astoria SEO",
    headline: "Astoria SEO for restaurants, clinics, and local services",
    description:
      "Astoria SEO support from ShelfSEO in Queens: local pages, Google Business Profile alignment, and websites that convert mobile searches into calls.",
    eyebrow: "Astoria SEO · Queens",
    bullets: [
      "Neighborhood landing pages",
      "GBP and review hygiene",
      "Mobile conversion UX",
      "Technical fixes",
      "Optional website rebuild",
    ],
    context:
      "Astoria searches are competitive for food and services. Differentiation comes from specific pages and operational consistency—not keyword stuffing.",
    pricing: "Local retainers and Fix Sprints.",
    examples: [
      "Restaurants with menus as images only",
      "Salons with no service landing pages",
      "Clinics missing neighborhood signals",
    ],
    faqs: [
      {
        q: "Can you help with Google reviews strategy?",
        a: "We coach ethical review generation and response—never fake reviews.",
      },
    ],
    related: ["/queens-seo", "/google-business-profile", "/local-seo-nyc"],
    intent: "local",
  },
  {
    path: "/long-island-city-seo",
    title: "Long Island City SEO",
    headline: "Long Island City SEO for growing LIC businesses",
    description:
      "SEO for Long Island City companies: local visibility, service pages, and SEO-ready websites from ShelfSEO’s NYC team.",
    eyebrow: "Long Island City SEO",
    bullets: [
      "LIC and Queens service-area pages",
      "Technical SEO",
      "Website UX for leads",
      "GBP support",
      "Reporting",
    ],
    context:
      "LIC’s mix of startups, industry, and residential services needs clear positioning pages—not one generic Queens blurb.",
    pricing: "Scoped after free report.",
    examples: [
      "B2B companies with no commercial pages",
      "Residential services expanding across Queens",
      "Outdated sites on premium real estate brands",
    ],
    faqs: [
      {
        q: "Do you also do websites for LIC companies?",
        a: "Yes—Starter through Corporate.",
      },
    ],
    related: ["/queens-seo", "/website-design-nyc", "/hire-seo-agency"],
    intent: "local",
  },
  {
    path: "/shopify-website-design",
    title: "Shopify website design",
    headline: "Shopify website design with SEO and conversion in mind",
    description:
      "Shopify website design and theme builds from ShelfSEO—storefront UX, product templates, and SEO readiness for U.S. ecommerce brands.",
    eyebrow: "Shopify website design",
    bullets: [
      "Theme storefront design",
      "Product/collection UX",
      "Checkout readiness",
      "SEO template defaults",
      "Launch QA",
    ],
    context:
      "Shopify design should not ignore collection SEO and speed. We design with both brand and organic revenue in view.",
    pricing: "Shopify builds commonly start around $3,000+ depending on theme and apps.",
    examples: [
      "Pretty themes with unreachable collections",
      "App overload slowing PDPs",
      "No differentiated collection copy",
    ],
    faqs: [
      {
        q: "Do you migrate to Shopify?",
        a: "Yes—with redirect maps and product data planning.",
      },
    ],
    related: ["/ecommerce/shopify-stores", "/shopify-seo", "/web-design-agency"],
    intent: "ecommerce",
  },
  {
    path: "/website-design-company",
    title: "Website design company",
    headline: "Website design company for U.S. businesses ready to grow",
    description:
      "ShelfSEO is a website design company offering Starter, Growth, and Corporate builds with SEO foundations and call-back sales—not a hard-to-reach studio.",
    eyebrow: "Website design company",
    bullets: [
      "Packaged website offers",
      "SEO included at launch",
      "Transparent starting prices",
      "Nationwide delivery from NYC",
      "We’ll call you back",
    ],
    context:
      "Website design company searches are crowded. We differentiate with published floors, SEO-ready delivery, and fast human response.",
    pricing: "From $1,000 Starter.",
    examples: [
      "Studios that only deliver Figma",
      "Builders with no SEO handoff",
      "Slow proposal cycles",
    ],
    faqs: [
      {
        q: "What industries do you serve?",
        a: "Local services, professional firms, ecommerce, and corporate marketing sites.",
      },
    ],
    related: ["/web-design-agency", "/websites", "/website-design-cost"],
    intent: "websites",
  },
  {
    path: "/nationwide-website-development",
    title: "Nationwide website development · packages from $1,000",
    headline: "Nationwide website development with published packages and live proof",
    description:
      "Nationwide website development company for U.S. businesses: Starter from $1,000, Growth and Corporate builds, SEO at launch, live portfolio proof, and weekday call-backs from NYC HQ.",
    eyebrow: "Nationwide website development · NYC HQ",
    bullets: [
      "U.S.-wide delivery",
      "Starter · Growth · Corporate packages",
      "SEO-ready launch checklist",
      "Live ecommerce and national brand builds",
      "Weekday call-backs — usually within minutes",
    ],
    context:
      "Nationwide website development buyers compare transparency. We compete on published floors, shipping ability, and SEO ownership — not mystery retainers.",
    pricing: "From $1,000 Starter · Growth from $2,500 · Corporate from $10,000+.",
    examples: [
      "Agencies that only design",
      "Builders who skip redirects and analytics",
      "No proof beyond stock mockups",
    ],
    faqs: [
      {
        q: "Can you rebuild an existing national site?",
        a: "Yes — redesigns include SEO migration planning, redirects, and launch QA.",
      },
    ],
    related: [
      "/usa-website-development",
      "/website-development",
      "/hire-web-developer",
      "/websites/starter",
    ],
    intent: "websites",
  },
  {
    path: "/usa-web-development",
    title: "USA web development company · Next.js, WordPress & Shopify",
    headline: "USA web development company for sites that convert and get found",
    description:
      "USA web development company for Next.js, WordPress, Webflow, and Shopify — SEO-ready builds, published packages from $1,000, and nationwide delivery from Jackson Heights, NY.",
    eyebrow: "USA web development · NYC HQ",
    bullets: [
      "Modern stacks chosen per project",
      "Published website packages",
      "Ecommerce and custom options",
      "Analytics and Search Console setup",
      "Optional SEO Fix Sprint after launch",
    ],
    context:
      "USA web development should mean clear scope and ownership. You keep the domain, CMS, and repo — we ship the site.",
    pricing: "Starter from $1,000 · custom and ecommerce scoped on a call.",
    examples: [
      "Locked proprietary builders",
      "No source handoff",
      "SEO treated as an afterthought",
    ],
    faqs: [
      {
        q: "What stacks do you use?",
        a: "Next.js for custom/performance sites; WordPress, Webflow, and Shopify when they fit the business.",
      },
    ],
    related: ["/usa-website-development", "/websites", "/hire-web-developer", "/website-cost-estimator"],
    intent: "websites",
  },
  {
    path: "/hire-app-developer",
    title: "Hire an app developer — NYC team, MVP from $8,000",
    headline: "Hire an app developer in New York for a first working app",
    description:
      "Hire an app developer at ShelfSEO in Jackson Heights. iPhone, Android, and cross-platform apps start at $8,000, with a written scope. You own the code and the store accounts.",
    eyebrow: "Hire app developer · NYC HQ · nationwide",
    bullets: [
      "MVP from $8,000–$15,000",
      "Growth apps $15,000–$40,000",
      "Booking, field/ops, commerce-lite patterns",
      "You own repos and store accounts",
      "Call-back intake for U.S. buyers",
    ],
    context:
      "Hiring an app developer nationwide is risky without floors. We publish packages, scope MVPs tightly, and show adjacent live software proof — not invented App Store rankings.",
    pricing: "MVP from $8,000 · larger products scoped after discovery.",
    examples: [
      "Open-ended hourly builds",
      "No written acceptance criteria",
      "Apps without an acquisition website",
    ],
    faqs: [
      {
        q: "Do you also build the marketing website?",
        a: "Yes — Growth or Corporate websites plus SEO can ship beside the app.",
      },
    ],
    related: [
      "/usa-app-development",
      "/mobile-apps",
      "/mobile-app-development",
      "/software-development",
    ],
    intent: "apps",
  },
  {
    path: "/nationwide-app-development",
    title: "Nationwide app development · iPhone, Android & cross-platform MVP",
    headline: "Nationwide app development for U.S. products that need a real MVP",
    description:
      "Nationwide app development for U.S. products: iPhone, Android, and cross-platform MVPs with published pricing from $8,000, remote delivery, store support, and optional website/SEO.",
    eyebrow: "Nationwide app development",
    bullets: [
      "Published MVP floors",
      "Discovery → build → store submission",
      "Integrations and admin consoles",
      "Honest software portfolio bridges",
      "NYC engineering · U.S.-wide clients",
    ],
    context:
      "Nationwide app development searches should land on clear packages. We compete on scope discipline and ownership, not vanity slides.",
    pricing: "MVP from $8,000–$15,000 · Growth $15,000–$40,000 · Product from $40,000+.",
    examples: [
      "Agencies that refuse to quote before a paid discovery month",
      "No store submission plan",
      "Client never receives source control",
    ],
    faqs: [
      {
        q: "Native or cross-platform?",
        a: "We recommend per project — React Native / Flutter for speed-to-MVP, native when the product requires it.",
      },
    ],
    related: ["/usa-app-development", "/hire-app-developer", "/mobile-apps", "/websites"],
    intent: "apps",
  },
  {
    path: "/custom-web-app-development",
    title: "Custom web app development USA · portals & SaaS MVP from $5,000",
    headline: "Custom web app development for portals, SaaS MVPs, and ops tools",
    description:
      "Custom web app development for U.S. teams: client portals, dashboards, and SaaS MVPs from $5,000 — maintainable stacks, ownership of the codebase, and nationwide delivery from NYC.",
    eyebrow: "Custom web app development · nationwide",
    bullets: [
      "Portals, dashboards, and SaaS MVPs",
      "From $5,000 after discovery",
      "Auth, roles, and billing when needed",
      "You own the codebase",
      "Website + SEO available beside the product",
    ],
    context:
      "Custom web apps fail when scope is fantasy. We ship the core workflow first, then expand — with written milestones.",
    pricing: "Custom software commonly starts around $5,000–$25,000+ depending on workflow complexity.",
    examples: [
      "Spreadsheet chaos that needs a portal",
      "Internal tools with no permissions model",
      "SaaS ideas without a billable core loop",
    ],
    faqs: [
      {
        q: "Is this the same as a marketing website?",
        a: "No — web apps include auth and workflows. Marketing sites are separate packages from $1,000.",
      },
    ],
    related: ["/software-development", "/hire-app-developer", "/usa-app-development", "/websites"],
    intent: "apps",
  },
  {
    path: "/nyc-app-development",
    title: "NYC app developer from $8,000",
    headline: "NYC app developer for businesses that need a working first version",
    description:
      "ShelfSEO is an NYC app developer working from 37-68 74th St, Jackson Heights. iPhone, Android, and cross-platform apps start at $8,000. You own the code and the store accounts.",
    eyebrow: "NYC app developer · Jackson Heights office",
    bullets: [
      "MVP from $8,000 for a first iPhone, Android, or cross-platform app",
      "Written scope before the build starts",
      "You own the repository and the App Store or Google Play accounts",
      "A marketing website can ship beside the app, from $1,000",
      "Office in Jackson Heights, serving New York City and the U.S.",
    ],
    context:
      "An NYC buyer hiring an app developer needs the price floor, what the first version includes, and who owns the code. ShelfSEO builds booking, field, and commerce-lite apps. Public proof stays limited to live websites and software we can show, including Petshiwu. We do not invent App Store rankings or client apps.",
    pricing: "MVP from $8,000 · larger apps scoped after a call. Websites from $1,000.",
    examples: [
      "An app quote with no written scope",
      "A build where the client never receives the source code",
      "An app with no website for people who search the business name",
    ],
    faqs: [
      {
        q: "Where is the ShelfSEO office?",
        a: "37-68 74th St, Jackson Heights, NY 11372. Phone (917) 460-5550. We do not list a separate Manhattan app studio.",
      },
      {
        q: "How much does an NYC app cost?",
        a: "A first version starts at $8,000. Larger products are scoped after a call. The website, if you need one, starts at $1,000.",
      },
      {
        q: "Do you publish App Store rankings?",
        a: "No. We do not invent app rankings, downloads, or client results.",
      },
    ],
    related: [
      "/hire-app-developer",
      "/mobile-app-development",
      "/mobile-apps",
      "/nyc-website-development",
      "/custom-web-app-development",
      "/contact",
    ],
    intent: "apps",
  },
  {
    path: "/midtown-website-design",
    title: "Midtown website design for law, finance, and consulting firms",
    headline: "Midtown website design for firms people compare before they call",
    description:
      "Midtown website design from ShelfSEO in Jackson Heights. Practice pages, a clear consultation path, and mobile contact for law, finance, and consulting firms. Sites from $1,000.",
    eyebrow: "Midtown website design · Jackson Heights office",
    bullets: [
      "A page for each practice a Midtown buyer actually searches",
      "Attorney or advisor bios that link to those practice pages",
      "Phone and consultation form above the long firm history",
      "No invented awards, rankings, or client logos",
    ],
    context:
      "A Midtown buyer often opens several firm sites and compares them. The useful site names the practice, the kind of client, and the next step. A homepage that only says “trusted advisors” does not do that.",
    pricing: "Starter from $1,000. Midtown firms with several practices often need Growth scope.",
    examples: [
      "A Midtown firm whose only service page is a list of practice names",
      "A consulting site that repeats the same paragraph on every service",
      "A finance office with no phone number on the mobile homepage",
    ],
    faqs: [
      {
        q: "Does ShelfSEO have a Midtown office?",
        a: "No. ShelfSEO works from 37-68 74th St, Jackson Heights, NY 11372. We design Midtown websites from that office.",
      },
      {
        q: "What should a Midtown firm put on the site first?",
        a: "The practice pages buyers search, then a phone number and form that work on a phone.",
      },
    ],
    related: ["/manhattan-website-design", "/midtown-seo", "/financial-district-website-design", "/websites"],
    intent: "websites",
  },
  {
    path: "/upper-east-side-website-design",
    title: "Upper East Side website design for practices",
    headline: "Upper East Side website design for practices people call from a phone",
    description:
      "Upper East Side website design from ShelfSEO. Specialty pages, tap-to-call, and booking paths for medical, dental, and private practices. Sites from $1,000.",
    eyebrow: "Upper East Side website design · Jackson Heights office",
    bullets: [
      "The specialty and the Upper East Side on the page a patient opens",
      "A tap-to-call number that stays visible on mobile",
      "Hours or a booking path in text, not only in an image",
      "The same practice name, address, and phone used on Google Business Profile",
    ],
    context:
      "Upper East Side patients often search the neighborhood and the specialty, then call. The website has to confirm both, and the call has to be easy on a phone.",
    pricing: "Starter from $1,000. Practices with several specialties often need Growth scope.",
    examples: [
      "A clinic whose phone number appears only in the footer on mobile",
      "A practice site that lists every Manhattan neighborhood the office does not serve",
      "A specialty page with no booking or call path",
    ],
    faqs: [
      {
        q: "Is this the same as the Manhattan website page?",
        a: "No. The Manhattan page covers the borough. This page is for Upper East Side practices whose patients search this neighborhood and then call.",
      },
      {
        q: "Where is ShelfSEO located?",
        a: "37-68 74th St, Jackson Heights, NY 11372. Phone (917) 460-5550. We do not list an Upper East Side office.",
      },
    ],
    related: ["/manhattan-website-design", "/upper-east-side-seo", "/upper-west-side-website-design", "/websites"],
    intent: "websites",
  },
  {
    path: "/upper-west-side-website-design",
    title: "Upper West Side website design for practices and family services",
    headline: "Upper West Side website design for neighborhood searches",
    description:
      "Upper West Side website design from ShelfSEO. Service pages that say the neighborhood a client searches, plus a clear call or visit path. Sites from $1,000.",
    eyebrow: "Upper West Side website design · Jackson Heights office",
    bullets: [
      "The service and the Upper West Side, only if the business serves it",
      "Directions or a service area written for a person",
      "Mobile call and contact paths",
      "Reviews only if they are real",
    ],
    context:
      "Upper West Side clients often start with the neighborhood because they want someone nearby. The website should say the service and that the business serves the Upper West Side. It should not claim every block in Manhattan.",
    pricing: "Starter from $1,000.",
    examples: [
      "A practice whose only location line is “New York, NY”",
      "A family service with no neighborhood detail on the page",
      "A site that uses the neighborhood name in the title and nowhere else",
    ],
    faqs: [
      {
        q: "Should the site use ShelfSEO’s address?",
        a: "No. The client site should show the client’s own address. ShelfSEO’s office is in Jackson Heights.",
      },
      {
        q: "Can you help if the office is not on the Upper West Side?",
        a: "Yes. We design the site from Jackson Heights. The business address on the site stays the business address.",
      },
    ],
    related: ["/manhattan-website-design", "/upper-west-side-seo", "/upper-east-side-website-design", "/west-village-website-design"],
    intent: "websites",
  },
  {
    path: "/tribeca-website-design",
    title: "Tribeca website design for studios",
    headline: "Tribeca website design when the brand is known and the service is not",
    description:
      "Tribeca website design from ShelfSEO. Service pages for studios, hospitality, design, and firms that already get brand searches. Sites from $1,000.",
    eyebrow: "Tribeca website design · Jackson Heights office",
    bullets: [
      "A homepage that confirms the brand",
      "Service pages that can stand without the brand name",
      "The Tribeca location in plain text",
      "Project notes only when the work is real",
    ],
    context:
      "Tribeca searches split between the brand and the service. A person who knows the studio types the name. A new client types the service and the neighborhood. Those need different pages.",
    pricing: "Starter from $1,000. Studios with several services often need Growth scope.",
    examples: [
      "A studio site that shows work and never names the service",
      "A hospitality site with no page for the thing people book",
      "A design firm portfolio with no service description",
    ],
    faqs: [
      {
        q: "Why separate Tribeca from the Manhattan website page?",
        a: "Manhattan website design covers the borough. This page is for Tribeca businesses whose buyers search this neighborhood and a specific service.",
      },
      {
        q: "Do you invent portfolio results?",
        a: "No. Public proof stays limited to live work we can show.",
      },
    ],
    related: ["/manhattan-website-design", "/tribeca-seo", "/soho-website-design", "/financial-district-website-design"],
    intent: "websites",
  },
  {
    path: "/soho-website-design",
    title: "SoHo website design for retail, studios, and hospitality",
    headline: "SoHo website design for searches that lead to a visit",
    description:
      "SoHo website design from ShelfSEO. Pages for shops, showrooms, studios, and hospitality businesses that need a visitor to see the offer, the location, and how to book or call.",
    eyebrow: "SoHo website design · Jackson Heights office",
    bullets: [
      "What a visitor can buy, book, or see, in plain language",
      "SoHo location and hours in text",
      "Mobile pages that load the offer and the contact path quickly",
      "No copied neighborhood page with only the name changed",
    ],
    context:
      "SoHo searches are often about a visit: a shop, a showroom, a table, a studio. The website needs the offer, the fact that the business is in SoHo, and how to visit, book, or call.",
    pricing: "Starter from $1,000.",
    examples: [
      "A showroom whose site ranks for the brand and never names the product",
      "A hospitality site where hours and the booking link are hard to find on a phone",
      "A retail page copied from another neighborhood",
    ],
    faqs: [
      {
        q: "Is SoHo website design the same as Tribeca website design?",
        a: "No. SoHo sites more often need to support a visit or a booking. Tribeca sites more often need to separate a known studio from the service.",
      },
      {
        q: "Where do we start?",
        a: "Tell us the page a customer would open, and whether the site needs a Starter build from $1,000 or a larger Growth scope.",
      },
    ],
    related: ["/manhattan-website-design", "/soho-seo", "/tribeca-website-design", "/chelsea-website-design"],
    intent: "websites",
  },
  {
    path: "/chelsea-website-design",
    title: "Chelsea website design for galleries, studios, and local services",
    headline: "Chelsea website design for galleries, studios, and neighborhood services",
    description:
      "Chelsea website design from ShelfSEO. Pages for galleries, studios, clinics, and local services that need the offer and the Chelsea location in text a visitor can read.",
    eyebrow: "Chelsea website design · Jackson Heights office",
    bullets: [
      "The offer and Chelsea, in text",
      "Visit, booking, or call details on mobile",
      "Service pages that are not copies of a SoHo or Tribeca page",
      "Images that support the offer, with the offer also written out",
    ],
    context:
      "Chelsea searches often name the neighborhood because the customer plans to go there. The website should say what is offered and that the business is in Chelsea. Gallery and studio sites also need the work described, not only shown.",
    pricing: "Starter from $1,000.",
    examples: [
      "A gallery whose pages show images and never name the service",
      "A Chelsea clinic with the neighborhood only in the page title",
      "A studio site that uses the same paragraph as another neighborhood",
    ],
    faqs: [
      {
        q: "Why does Chelsea need its own website page?",
        a: "Chelsea searches name this neighborhood and an offer, often a gallery, studio, clinic, or local service. The website page has to answer that.",
      },
      {
        q: "Does this page promise a ranking?",
        a: "No. It explains the website work. Rankings are not guaranteed.",
      },
    ],
    related: ["/manhattan-website-design", "/chelsea-seo", "/soho-website-design", "/west-village-website-design"],
    intent: "websites",
  },
  {
    path: "/west-village-website-design",
    title: "West Village website design for practices, shops, and local services",
    headline: "West Village website design for nearby searches and a clear next step",
    description:
      "West Village website design from ShelfSEO. Neighborhood service pages for practices, shops, and local businesses whose clients search the West Village before they call.",
    eyebrow: "West Village website design · Jackson Heights office",
    bullets: [
      "West Village and the service, if both are true",
      "A call, booking, or visit path on mobile",
      "The business address, not ShelfSEO’s Jackson Heights address, as the client location",
      "Hours and contact details a person can read",
    ],
    context:
      "West Village searches are local and specific. The client wants the service and a place they can reach. The website should confirm the neighborhood, the service, and the call or visit.",
    pricing: "Starter from $1,000.",
    examples: [
      "A practice that says it serves New York and never says West Village",
      "A shop whose mobile page hides hours and the phone number",
      "A page that lists West Village only to catch the search",
    ],
    faqs: [
      {
        q: "Should the West Village site use ShelfSEO’s address?",
        a: "No. ShelfSEO’s office is in Jackson Heights. A client site should show the client’s own address.",
      },
      {
        q: "What is the first step?",
        a: "Decide whether the business needs a new Starter site from $1,000 or a rebuild of the pages customers already open.",
      },
    ],
    related: ["/manhattan-website-design", "/west-village-seo", "/chelsea-website-design", "/upper-west-side-website-design"],
    intent: "websites",
  },
  {
    path: "/financial-district-website-design",
    title: "Financial District website design for B2B firms",
    headline: "Financial District website design that explains the offer",
    description:
      "Financial District website design from ShelfSEO. Service pages for finance and B2B firms whose buyers need the offer explained, the firm identified, and a way to start a conversation.",
    eyebrow: "Financial District website design · Jackson Heights office",
    bullets: [
      "The service, who it is for, and what the first conversation covers",
      "The firm name and a real contact path",
      "No invented rankings, assets, or client logos",
      "Pages sales can send after a first call",
    ],
    context:
      "A Financial District buyer often wants the offer explained before a meeting. A Maps listing helps a walk-in. It does not replace the service page.",
    pricing: "Starter from $1,000. Firms with several offers often need Growth scope.",
    examples: [
      "A firm with one services page that never names the actual offer",
      "A site that asks for a meeting before it says what the firm does",
      "A Financial District office whose pages never mention the service a buyer searches",
    ],
    faqs: [
      {
        q: "Do Financial District firms need a local website page?",
        a: "The firm still needs a site that explains the offer. The neighborhood belongs on the page when the office or the clients are actually there.",
      },
      {
        q: "Where is ShelfSEO based?",
        a: "37-68 74th St, Jackson Heights, NY 11372. Phone (917) 460-5550. We design Financial District websites from that office.",
      },
    ],
    related: ["/manhattan-website-design", "/financial-district-seo", "/midtown-website-design", "/tribeca-website-design"],
    intent: "websites",
  },
  {
    path: "/brooklyn-heights-website-design",
    title: "Brooklyn Heights website design for practices and professional services",
    headline: "Brooklyn Heights website design for nearby professional searches",
    description:
      "Brooklyn Heights website design from ShelfSEO. Neighborhood pages for practices and professional services, linked to Brooklyn website design and kept separate from the Manhattan pages.",
    eyebrow: "Brooklyn Heights website design · Jackson Heights office",
    bullets: [
      "Brooklyn Heights and the profession, if the business serves that area",
      "The client’s own address and phone",
      "A path from the Brooklyn website page, not a copied Manhattan paragraph",
      "Mobile call and contact paths",
    ],
    context:
      "Brooklyn Heights is not Manhattan. Searches here often name Brooklyn Heights or nearby Brooklyn, plus a profession. The website should say what the business does in this neighborhood.",
    pricing: "Starter from $1,000.",
    examples: [
      "A Brooklyn Heights practice whose site only says Brooklyn",
      "A professional office using Manhattan neighborhood copy",
      "A site with no mobile call path",
    ],
    faqs: [
      {
        q: "Is Brooklyn Heights part of the Manhattan website pages?",
        a: "No. It is in Brooklyn. This page links to Brooklyn website design. Manhattan neighborhood pages stay on the Manhattan side.",
      },
      {
        q: "Where is ShelfSEO?",
        a: "37-68 74th St, Jackson Heights, NY 11372. Phone (917) 460-5550. We design Brooklyn Heights websites from that office.",
      },
    ],
    related: ["/brooklyn-website-design", "/brooklyn-heights-seo", "/manhattan-website-design", "/financial-district-website-design"],
    intent: "websites",
  },
];

export function getCommercialLanding(path: string) {
  return commercialLandings.find((p) => p.path === path);
}

export function commercialLandingSlugs() {
  return commercialLandings.map((p) => p.path.replace(/^\//, ""));
}
