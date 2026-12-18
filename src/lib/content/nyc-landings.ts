export type NycLanding = {
  path: string;
  title: string;
  headline: string;
  description: string;
  audience: string;
  behavior: string;
  examples: string[];
  services: string[];
  pricing: string;
  cta: string;
  ctaHref: string;
};

export const nycLandings: NycLanding[] = [
  {
    path: "/nyc-seo-agency",
    title: "SEO in NYC — NYC SEO company & agency",
    headline: "SEO in NYC for businesses that need to rank in New York City",
    description:
      "Looking for SEO in NYC? ShelfSEO is an SEO company in New York City (Jackson Heights, Queens). We audit your site, fix the highest-impact ranking problems, and prove what improved — for professional services and growing businesses across NYC, New York State, and nationwide. Customers searching for SEO in NYC need clear process, local market understanding, and proof — not vague retainers.",
    audience:
      "NYC law firms, medical/dental practices, real estate, financial services, contractors, and growing B2B companies that want to compete for page-one visibility in New York City search.",
    behavior:
      "New York searchers compare quickly on mobile, often with borough and neighborhood modifiers. Dense Maps competition means NAP consistency, service clarity, and fast CTAs matter as much as rankings. ShelfSEO builds for that reality: Detected → Verified reporting, borough-aware architecture, and websites designed to convert the click.",
    examples: [
      "Midtown professional firm with thin practice pages and weak intake forms",
      "Brooklyn contractor ranking for brand only with buried click-to-call",
      "Multi-location clinic with duplicated borough templates",
    ],
    services: [
      "NYC local and borough SEO",
      "SEO Fix Sprint for existing sites",
      "Local and borough ranking programs",
      "SEO Starter Website from $1,000",
      "Dashboard reporting: Detected → Verified",
      "AI search visibility alongside classic Google SEO",
    ],
    pricing:
      "Free SEO report · Starter from $1,000 · Fix Sprint $500–$1,500 · Local SEO $750–$2,000 · Monthly retainers scoped after audit.",
    cta: "Get a free SEO report",
    ctaHref: "/free-seo-report",
  },
  {
    path: "/nyc-website-development",
    title: "NYC website development",
    headline: "SEO-first website development for New York businesses",
    description: "Build or improve your NYC website so it can be discovered, trusted, and improved over time \u2014 with SEO foundations, conversion CTAs, and measurable reporting.",
    audience: "Local professionals, clinics, contractors, startups, and growing NYC companies that need more than a pretty brochure site.",
    behavior: "NYC buyers abandon slow or confusing mobile sites. ShelfSEO designs for calls, bookings, and consultations first, then connects SEO and conversion tracking.",
    examples: ["Outdated Manhattan brochure site replaced with a conversion-led Growth Website", "Small practice launching a five-page SEO Starter Website", "B2B firm needing IA and SEO migration before redesign"],
    services: ["SEO Starter Website from $1,000", "Growth Website $2,500\u2013$5,000", "Corporate website scopes for larger teams", "SEO migration and redirects", "Analytics and Search Console setup path"],
    pricing: "Starter from $1,000 \u00b7 Growth from $2,500 \u00b7 Corporate from $10,000+ depending on scope.",
    cta: "Start a website project",
    ctaHref: "/websites",
  },
  {
    path: "/manhattan-seo",
    title: "Manhattan SEO",
    headline: "Manhattan SEO for high-competition professional services",
    description: "Technical SEO, practice/service architecture, for Manhattan firms competing in dense commercial and local search.",
    audience: "Law, finance, real estate, healthcare, and professional services in Manhattan.",
    behavior: "Manhattan queries often mix brand, practice, and neighborhood intent. Trust signals and conversion clarity separate winners from directory competitors.",
    examples: ["Midtown law firm with attorney bios disconnected from practice SEO", "Financial services site with generic service pages", "Clinic near major transit hubs with slow mobile booking"],
    services: ["Practice and service page systems", "Technical remediation", "On-page SEO remediation", "Conversion-minded CTAs", "Monthly SEO options"],
    pricing: "Assessments and Fix Sprints first; retainers after priorities are clear.",
    cta: "Request an NYC call-back",
    ctaHref: "/contact#request-call",
  },
  {
    path: "/brooklyn-seo",
    title: "Brooklyn SEO",
    headline: "Brooklyn SEO for neighborhood-driven local demand",
    description: "Local SEO and SEO-ready websites for Brooklyn businesses that win on neighborhood intent, Maps presence, and mobile conversion.",
    audience: "Contractors, clinics, restaurants, professional services, and multi-location brands serving Brooklyn neighborhoods.",
    behavior: "Brooklyn searches frequently include neighborhood modifiers. Service-area pages and GBP hygiene outperform generic citywide copy.",
    examples: ["Park Slope practice with thin treatment pages", "Contractor covering multiple Brooklyn neighborhoods from one homepage", "Retailer with strong Instagram traffic but weak local SEO"],
    services: ["Neighborhood and service-area pages", "Google Business Profile support", "SEO Starter or redesign", "SEO Fix Sprint", "Monthly local growth"],
    pricing: "Starter from $1,000 · Local SEO $750–$2,000 · Fix Sprint $500–$1,500.",
    cta: "Get a free local SEO review",
    ctaHref: "/audit",
  },
  {
    path: "/queens-seo",
    title: "Queens SEO company",
    headline: "Queens SEO company — Jackson Heights HQ for local ranking",
    description:
      "ShelfSEO is an SEO company headquartered in Jackson Heights, Queens. We help Queens and NYC businesses rank with local SEO, SEO-ready websites, Google Business Profile alignment, and AI search visibility.",
    audience:
      "Queens clinics, law firms, contractors, restaurants, real estate, and multi-location brands that need neighborhood + borough visibility.",
    behavior:
      "Queens searchers use neighborhood and borough modifiers heavily. Consistent NAP at Jackson Heights HQ, clear service pages, and mobile CTAs win over thin citywide copy.",
    examples: [
      "Jackson Heights practice with weak Google Business Profile categories",
      "Astoria contractor ranking for brand only",
      "Flushing multi-language business with English-only SEO pages",
    ],
    services: [
      "Queens neighborhood and service-area SEO",
      "Google Business Profile + NAP alignment",
      "SEO Starter Website from $1,000",
      "SEO Fix Sprint",
      "Monthly local growth with Detected → Verified reporting",
    ],
    pricing: "Starter from $1,000 · Local SEO $750–$2,000 · Fix Sprint $500–$1,500.",
    cta: "Get a free local SEO review",
    ctaHref: "/audit",
  },
  {
    path: "/nyc-local-seo",
    title: "NYC local SEO",
    headline: "NYC local SEO that connects Maps, pages, and conversion",
    description: "Improve local pack visibility, service-area pages, and lead paths for New York businesses \u2014 then track fixes in the ShelfSEO dashboard.",
    audience: "Multi-borough service companies, clinics, law firms, and local retailers.",
    behavior: "NYC local SEO fails when NAP is inconsistent across boroughs or every location page is a thin duplicate.",
    examples: ["Inconsistent NAP across directories and GBP", "Borough pages with identical boilerplate", "Strong reviews but buried phone CTAs on mobile"],
    services: ["GBP and NAP alignment", "Borough/neighborhood landing pages", "On-page and technical fixes", "Review strategy guidance", "Monthly local reporting"],
    pricing: "Local SEO packages typically $750\u2013$2,000 to start, then monthly retainers.",
    cta: "Analyze my website",
    ctaHref: "/audit",
  },
  {
    path: "/nyc-website-from-1000",
    title: "NYC website from $1,000 — SEO-ready sites from an NYC SEO company",
    headline: "NYC website from $1,000 \u2014 SEO Starter for local businesses",
    description:
      "A professional, mobile-friendly, SEO-ready website for New York small businesses that need calls and leads — built by an NYC SEO company without a long agency process.",
    audience: "Contractors, consultants, small law firms, dentists, real estate agents, restaurants, and new NYC businesses.",
    behavior: "Use the $1,000 offer to win local acquisition \u2014 not as the primary corporate message.",
    examples: ["New business with no website", "Outdated Wix/WordPress brochure site", "Mobile site that fails to show phone or form above the fold"],
    services: ["Up to 5 pages", "Mobile design", "Contact form and click-to-call", "Basic SEO and analytics", "One revision \u00b7 7\u201310 business-day target"],
    pricing: "From $1,000. Upsell Fix Sprint, local SEO, and monthly growth after launch.",
    cta: "Start my $1,000 website",
    ctaHref: "/websites/starter",
  },
  {
    path: "/seo-for-nyc-law-firms",
    title: "SEO for NYC law firms",
    headline: "SEO for NYC law firms that need qualified intake",
    description: "Practice-area SEO, technical foundations, and conversion-minded websites for New York law firms competing against directories and larger firms.",
    audience: "Boutique and mid-size NYC law firms across practice areas.",
    behavior: "Legal search in NYC is claim-sensitive and competitive. Clear practice pages and measurable intake paths matter more than vanity rankings.",
    examples: ["Practice pages competing with directory sites", "Attorney bios disconnected from practice SEO", "Contact forms that do not capture matter type"],
    services: ["Practice-area architecture", "Intake form UX", "Technical and on-page SEO", "Growth or Corporate website scopes", "Monthly SEO options"],
    pricing: "Growth/Custom websites are common; SEO retainers scoped after audit.",
    cta: "Request an NYC call-back",
    ctaHref: "/contact#request-call",
  },
  {
    path: "/seo-for-nyc-medical-practices",
    title: "SEO for NYC medical practices",
    headline: "SEO for NYC medical and dental practices",
    description: "Local and service SEO for New York clinics that need appointment demand from Google and Maps.",
    audience: "Dental, specialty, and multi-location medical practices in NYC.",
    behavior: "Patients compare on mobile and abandon slow booking paths. Service clarity and location pages drive conversions.",
    examples: ["Service lists without dedicated pages", "Hidden phone numbers on mobile", "Multi-location groups with inconsistent templates"],
    services: ["Service and location pages", "GBP support", "Mobile booking CTAs", "SEO Starter or redesign", "Monthly local SEO"],
    pricing: "Starter from $1,000 for weak sites \u00b7 Local SEO $750\u2013$2,000+.",
    cta: "Get a free local SEO review",
    ctaHref: "/audit",
  },
  {
    path: "/seo-for-nyc-contractors",
    title: "SEO for NYC contractors",
    headline: "SEO for NYC contractors and home-service companies",
    description: "Service-area SEO and lead-gen websites for New York contractors who need estimate requests from nearby searches.",
    audience: "Plumbers, electricians, renovators, movers, and multi-trade contractors serving NYC boroughs.",
    behavior: "Contractors win when service + borough pages are clear, mobile CTAs work, and Maps presence is consistent.",
    examples: ["One homepage trying to rank for every service", "Missing borough/service pages", "Click-to-call buried on mobile"],
    services: ["Service-area landing pages", "Local SEO + GBP", "Estimate form UX", "SEO Starter from $1,000", "Monthly local growth"],
    pricing: "Starter from $1,000 \u00b7 Fix Sprint $500\u2013$1,500 \u00b7 Local SEO $750\u2013$2,000.",
    cta: "Start my $1,000 website",
    ctaHref: "/websites/starter",
  },
];

export function getNycLanding(path: string) {
  return nycLandings.find((p) => p.path === path);
}

