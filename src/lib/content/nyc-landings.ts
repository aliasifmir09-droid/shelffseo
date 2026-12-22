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
    title: "NYC SEO services and NYC SEO agency | ShelfSEO",
    headline: "NYC SEO services from an NYC SEO agency",
    description:
      "NYC SEO services from ShelfSEO in Jackson Heights. Log in for one free report, then Fix Sprints, websites from $1,000, and apps from $8,000.",
    audience:
      "NYC law firms, medical/dental practices, real estate, financial services, contractors, and growing B2B companies that need to beat other NYC SEO agencies and directory noise for page-one visibility.",
    behavior:
      "New York searchers compare quickly on mobile, often with borough and neighborhood modifiers. Dense Maps competition means NAP consistency, service clarity, and fast CTAs matter as much as rankings. ShelfSEO builds for that reality: Detected → Verified reporting, borough-aware architecture, and conversion after the click.",
    examples: [
      "Midtown firm stuck behind larger NYC SEO agencies with thin practice pages",
      "Brooklyn contractor ranking for brand only with buried click-to-call",
      "Multi-location clinic with duplicated borough templates losing Maps share",
    ],
    services: [
      "NYC local and borough SEO (primary)",
      "SEO Fix Sprint for existing sites",
      "Local and borough ranking programs",
      "Dashboard reporting: Detected → Verified",
      "AI search visibility alongside classic Google SEO",
      "Website development from $1,000 and apps from $8,000",
    ],
    pricing:
      "Free SEO report · Fix Sprint $500–$1,500 · Local SEO $750–$2,000 · Website development from $1,000 · apps from $8,000 · Monthly retainers after audit.",
    cta: "Get a free SEO report",
    ctaHref: "/free-seo-checker",
  },
  {
    path: "/nyc-website-development",
    title: "NYC website developer — sites from $1,000",
    headline: "NYC website developer for businesses that need calls and leads",
    description:
      "ShelfSEO is an NYC website developer at 37-68 74th St, Jackson Heights. Starter sites from $1,000, with SEO foundations, a phone path, and pages Google can read.",
    audience: "Local professionals, clinics, contractors, startups, and growing NYC companies that need more than a pretty brochure site.",
    behavior: "NYC buyers leave slow or confusing mobile sites. The useful site shows the service, the area served, and a way to call. ShelfSEO builds that from the Jackson Heights office.",
    examples: ["Outdated Manhattan brochure site replaced with a conversion-led Growth Website", "Small practice launching a five-page SEO Starter Website", "B2B firm needing IA and SEO migration before redesign"],
    services: ["SEO Starter Website from $1,000", "Growth Website $2,500\u2013$5,000", "Corporate website scopes for larger teams", "SEO migration and redirects", "Analytics and Search Console setup path"],
    pricing: "Starter from $1,000 \u00b7 Growth from $2,500 \u00b7 Corporate from $10,000+ depending on scope.",
    cta: "Start a website project",
    ctaHref: "/websites",
  },
  {
    path: "/manhattan-seo",
    title: "Manhattan SEO — Midtown, Upper East Side, Tribeca",
    headline: "Manhattan SEO for Midtown and nearby neighborhoods",
    description:
      "Manhattan SEO from ShelfSEO in Jackson Heights. Service pages, technical fixes, and a free checker for firms in Midtown, the Upper East Side, the Upper West Side, Tribeca, SoHo, and the Financial District.",
    audience:
      "Law, finance, real estate, healthcare, and professional firms in Manhattan, plus nearby high-intent areas such as Brooklyn Heights.",
    behavior:
      "Manhattan searches often name a neighborhood or a practice. A useful page says what the firm does, where it works, and how to call. ShelfSEO’s office is in Jackson Heights. We serve Manhattan businesses from that New York office.",
    examples: [
      "Midtown law firm whose attorney bios are not tied to the practice pages",
      "Upper East Side clinic with a slow mobile booking path",
      "Tribeca studio that ranks for its brand and not for the service",
      "Financial District firm with one generic services page",
    ],
    services: [
      "Practice and service pages for Manhattan searches",
      "Technical and on-page fixes",
      "Clear call and consultation paths",
      "SEO Fix Sprint",
      "Monthly SEO after the first fixes are clear",
    ],
    pricing: "Free SEO checker first · Fix Sprint $500–$1,500 · Local SEO $750–$2,000.",
    cta: "Check a Manhattan website free",
    ctaHref: "/free-seo-checker",
  },
  {
    path: "/brooklyn-seo",
    title: "Brooklyn SEO Agency — neighborhood Maps & organic",
    headline: "Brooklyn SEO agency for neighborhood-driven local demand",
    description: "Local SEO for Brooklyn businesses that win on neighborhood intent, Maps presence, and mobile conversion — from ShelfSEO’s NYC SEO team.",
    audience: "Contractors, clinics, restaurants, professional services, and multi-location brands serving Brooklyn neighborhoods.",
    behavior: "Brooklyn searches frequently include neighborhood modifiers. Service-area pages and GBP hygiene outperform generic citywide copy.",
    examples: ["Park Slope practice with thin treatment pages", "Contractor covering multiple Brooklyn neighborhoods from one homepage", "Retailer with strong Instagram traffic but weak local SEO"],
    services: ["Neighborhood and service-area pages", "Google Business Profile support", "SEO Starter or redesign", "SEO Fix Sprint", "Monthly local growth"],
    pricing: "Local SEO $750–$2,000 · Fix Sprint $500–$1,500 · Website development from $1,000 · apps from $8,000.",
    cta: "Get a free SEO report",
    ctaHref: "/free-seo-checker",
  },
  {
    path: "/queens-seo",
    title: "Queens SEO company — Jackson Heights office",
    headline: "Queens SEO from our Jackson Heights office",
    description:
      "Queens SEO company at 37-68 74th St, Jackson Heights, NY 11372. Local pages, Google Business Profile alignment, and Fix Sprints for Queens businesses. Start with a free SEO checker. Rankings are not guaranteed.",
    audience:
      "Queens clinics, law firms, contractors, restaurants, real estate offices, and shops that need to be found for Queens and neighborhood searches.",
    behavior:
      "People searching Queens SEO often add a neighborhood, such as Jackson Heights, Astoria, or Flushing. The useful page names the service area, keeps the same address and phone as the Google Business Profile, and gives a clear way to call.",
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
    cta: "Check a Queens website free",
    ctaHref: "/free-seo-checker",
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
    title: "SEO company for New York law firms",
    headline: "SEO for New York law firms that need qualified intake",
    description:
      "SEO for New York and NYC law firms from ShelfSEO in Jackson Heights. Practice-area pages, attorney bios that link to those pages, and a clear intake path. Rankings are not guaranteed.",
    audience: "Boutique and mid-size law firms in New York City, including Manhattan, Queens, and Brooklyn practices.",
    behavior:
      "A lawyer search in New York often names the practice and the borough. The page has to say the practice, who the firm helps, and how to call. Directory sites already occupy many of those results, so the firm’s own practice pages have to be specific.",
    examples: [
      "Practice pages competing with directory sites",
      "Attorney bios disconnected from practice SEO",
      "Contact forms that do not capture matter type",
      "A Manhattan firm whose pages never name the practice a client searches",
    ],
    services: [
      "Practice-area pages for New York searches",
      "Intake form and click-to-call on mobile",
      "Technical and on-page SEO",
      "Growth or Corporate website scopes",
      "A free check of one public URL before paid work",
    ],
    pricing: "Free SEO checker first · Fix Sprint $500–$1,500 · Growth websites scoped after the check. No ranking guarantee.",
    cta: "Check a law firm website free",
    ctaHref: "/free-seo-checker",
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

