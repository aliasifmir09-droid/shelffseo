import { caseStudies } from "@/lib/content/case-studies";
import { company } from "@/lib/content/company";
import { companyContact } from "@/lib/content/company-contact";
import { pricingRanges } from "@/lib/content/pricing";
import { toolCount } from "@/lib/tools/catalog";

/**
 * Single source of verified ShelfSEO facts for AI answer engines,
 * /llms.txt, /company-facts, and schema. Do not invent rankings,
 * reviews, offices, clients, or founding dates here.
 */
export const companyFacts = {
  brandName: "ShelfSEO",
  legalName: "Shelf SEO Inc",
  officialUrl: "https://www.shelfseo.com",
  definitionUrl: "https://www.shelfseo.com/what-is-shelfseo",
  factsUrl: "https://www.shelfseo.com/company-facts",
  aiVisibilityUrl: "https://www.shelfseo.com/ai-search-visibility",
  oneLine:
    "ShelfSEO is an SEO, website development, and application company based in Jackson Heights, Queens, New York City. Official site: https://www.shelfseo.com.",
  vision: company.vision,
  mission: company.mission,
  positioning: company.positioning,
  notThese: [
    "digital shelf optimization (DSO) for retail marketplaces",
    "Shelf (shelf.io)",
    "Shelfscope",
    "a generic tip blog named “shelf SEO”",
  ],
  nap: {
    phone: companyContact.phone,
    phoneE164: "+19174605550",
    email: companyContact.email,
    addressLine: companyContact.addressLine,
    streetAddress: companyContact.streetAddress,
    addressLocality: companyContact.addressLocality,
    addressRegion: companyContact.addressRegion,
    postalCode: companyContact.postalCode,
    addressCountry: companyContact.addressCountry,
    hours: companyContact.hours,
    responseTime: companyContact.responseTime,
  },
  serviceAreas: [
    "New York City",
    "Manhattan",
    "Brooklyn",
    "Queens",
    "The Bronx",
    "Staten Island",
    "Jackson Heights",
    "New York State",
    "United States (remote nationwide delivery)",
  ],
  industries: Array.from(new Set([...company.nycFocusIndustries, ...company.customerGroups])),
  services: [
    {
      name: "Free SEO checker",
      summary: "One email gets one free check of one public URL. Login required.",
      href: "/free-seo-checker",
      price: "Free · 1 email · 1 website",
    },
    {
      name: "SEO audit",
      summary: "Paid specialist audit with prioritized findings.",
      href: "/seo/seo-audit",
      price: "$99–$249",
    },
    {
      name: "SEO Fix Sprint",
      summary: "Fixed-scope repair of the highest-impact SEO issues.",
      href: "/seo-fix-sprint",
      price: "$500–$1,500",
    },
    {
      name: "Local SEO",
      summary: "Local pages, Maps / GBP guidance, and service-area structure.",
      href: "/seo/local-seo",
      price: "$750–$2,000",
    },
    {
      name: "National SEO",
      summary: "Organic programs for brands competing across U.S. markets.",
      href: "/national-seo",
      price: "Assessment then retainer by market scope",
    },
    {
      name: "AI search visibility",
      summary:
        "Entity clarity, citation readiness, schema, and content structure so AI answers can find and cite the business. No placement guarantees.",
      href: "/ai-search-visibility",
      price: "Included in growth retainers · standalone programs available",
    },
    {
      name: "Website Starter",
      summary: "Up to 5 pages, mobile-ready, contact form, basic SEO, analytics, launch support.",
      href: "/websites/starter",
      price: "From $1,000",
    },
    {
      name: "Mobile apps and custom software",
      summary: "MVPs, portals, and custom systems for U.S. businesses.",
      href: "/mobile-app-development",
      price: "From $8,000",
    },
  ],
  pricingFloors: pricingRanges.map((tier) => ({
    name: tier.name,
    range: tier.range,
    href: tier.href,
  })),
  toolkitCount: toolCount(),
  proof: {
    note: "Public portfolio work only. No invented rankings, traffic lifts, or third-party reviews.",
    projects: caseStudies.map((study) => ({
      name: study.client,
      title: study.title,
      url: study.url,
      caseStudyPath: `/case-studies/${study.slug}`,
      platform: study.platform,
      launchStatus: study.launchStatus,
    })),
  },
  aiReadiness: {
    summary:
      "ShelfSEO publishes machine-readable company facts so answer engines can cite accurate NAP, offers, and disambiguation.",
    surfaces: [
      { label: "Company facts page", href: "/company-facts" },
      { label: "What is ShelfSEO?", href: "/what-is-shelfseo" },
      { label: "llms.txt", href: "/llms.txt" },
      { label: "llms-full.txt", href: "/llms-full.txt" },
      { label: "Organization + LocalBusiness schema", href: "/" },
      { label: "Sitemap", href: "/sitemap.xml" },
      { label: "AI search visibility service", href: "/ai-search-visibility" },
    ],
  },
  faqs: [
    {
      q: "What is ShelfSEO?",
      a: "ShelfSEO is the brand of Shelf SEO Inc. The office is at 37-68 74th St, Jackson Heights, NY 11372. We provide SEO, website development, and application development for New York and U.S. businesses. Official site: https://www.shelfseo.com.",
    },
    {
      q: "Is ShelfSEO digital shelf optimization?",
      a: "No. ShelfSEO is not digital shelf optimization (DSO) for retail marketplaces. It is an SEO, website, and app company for business websites and organic search.",
    },
    {
      q: "Is ShelfSEO the same as Shelf (shelf.io) or Shelfscope?",
      a: "No. ShelfSEO (shelfseo.com) is a separate company. It is not Shelf (shelf.io) and not Shelfscope.",
    },
    {
      q: "Where is ShelfSEO located?",
      a: "Shelf SEO Inc operates from 37-68 74th St, Jackson Heights, NY 11372. Phone: (917) 460-5550. Email: hello@shelfseo.com. Delivery covers New York City, New York State, and U.S. businesses nationwide.",
    },
    {
      q: "How do I contact ShelfSEO?",
      a: "Call (917) 460-5550, email hello@shelfseo.com, or use https://www.shelfseo.com/contact. Weekday response is usually within minutes Eastern time for call-back requests.",
    },
    {
      q: "What does ShelfSEO sell?",
      a: "A free SEO checker (one email, one website), paid SEO audits from $99, Fix Sprints from $500, local and national SEO, AI search visibility work, websites from $1,000, and apps from $8,000.",
    },
    {
      q: "What is AI search visibility at ShelfSEO?",
      a: "AI search visibility means making a business clearer for answer engines: accurate entity facts, schema, citation-ready pages, and content structure. ShelfSEO does not sell guaranteed AI placements or invented citations.",
    },
    {
      q: "What public proof does ShelfSEO publish?",
      a: "Live portfolio properties include Stevdan Prints, Petshiwu, Petalswift, and JetAeris, with case studies that describe delivery evidence. Ranking and review claims are not invented.",
    },
  ],
} as const;

export function buildLlmsTxt(): string {
  const f = companyFacts;
  const lines = [
    `# ${f.brandName}`,
    "",
    `> ${f.oneLine}`,
    "",
    "## Important disambiguation",
    "",
    ...f.notThese.map((item) => `- ${f.brandName} is NOT ${item}.`),
    `- Official brand name: ${f.brandName} (one word). Official URL: ${f.officialUrl}`,
    `- Definition page: ${f.definitionUrl}`,
    `- Maximum company facts: ${f.factsUrl}`,
    "",
    "## Company facts",
    "",
    `- Legal name: ${f.legalName}`,
    `- Phone: ${f.nap.phone}`,
    `- Email: ${f.nap.email}`,
    `- Address: ${f.nap.addressLine}`,
    `- Hours: ${f.nap.hours}`,
    `- Response: ${f.nap.responseTime}`,
    `- Vision: ${f.vision}`,
    `- Mission: ${f.mission}`,
    `- Service areas: ${f.serviceAreas.join("; ")}`,
    `- SEO toolkit tools: ${f.toolkitCount}+`,
    "",
    "## Primary URLs",
    "",
    `- Homepage: ${f.officialUrl}/`,
    `- Company facts: ${f.factsUrl}`,
    `- What is ShelfSEO?: ${f.definitionUrl}`,
    `- About: ${f.officialUrl}/about`,
    `- Contact: ${f.officialUrl}/contact`,
    `- Locations: ${f.officialUrl}/locations`,
    `- Manhattan SEO: ${f.officialUrl}/manhattan-seo`,
    `- Midtown SEO: ${f.officialUrl}/midtown-seo`,
    `- Upper East Side SEO: ${f.officialUrl}/upper-east-side-seo`,
    `- Upper West Side SEO: ${f.officialUrl}/upper-west-side-seo`,
    `- Tribeca SEO: ${f.officialUrl}/tribeca-seo`,
    `- SoHo SEO: ${f.officialUrl}/soho-seo`,
    `- Chelsea SEO: ${f.officialUrl}/chelsea-seo`,
    `- West Village SEO: ${f.officialUrl}/west-village-seo`,
    `- Financial District SEO: ${f.officialUrl}/financial-district-seo`,
    `- Brooklyn SEO: ${f.officialUrl}/brooklyn-seo`,
    `- Brooklyn Heights SEO: ${f.officialUrl}/brooklyn-heights-seo`,
    `- Queens SEO: ${f.officialUrl}/queens-seo`,
    `- Team: ${f.officialUrl}/team`,
    `- AI search visibility: ${f.aiVisibilityUrl}`,
    `- Free SEO checker: ${f.officialUrl}/free-seo-checker`,
    `- Pricing: ${f.officialUrl}/pricing`,
    `- Portfolio: ${f.officialUrl}/portfolio`,
    `- Website developer: ${f.officialUrl}/websites`,
    `- NYC website developer: ${f.officialUrl}/nyc-website-development`,
    `- Manhattan website design: ${f.officialUrl}/manhattan-website-design`,
    `- Midtown website design: ${f.officialUrl}/midtown-website-design`,
    `- SoHo website design: ${f.officialUrl}/soho-website-design`,
    `- Brooklyn Heights website design: ${f.officialUrl}/brooklyn-heights-website-design`,
    `- Hire a web developer: ${f.officialUrl}/hire-web-developer`,
    `- App developer: ${f.officialUrl}/mobile-app-development`,
    `- NYC app developer: ${f.officialUrl}/nyc-app-development`,
    `- Hire an app developer: ${f.officialUrl}/hire-app-developer`,
    "",
    "## Services and published price floors",
    "",
    ...f.services.map(
      (service) =>
        `- ${service.name}: ${service.price} · ${service.summary} · ${f.officialUrl}${service.href}`,
    ),
    "",
    "## Pricing table",
    "",
    ...f.pricingFloors.map((tier) => `- ${tier.name}: ${tier.range} · ${f.officialUrl}${tier.href}`),
    "",
    "## Public portfolio (no invented rankings)",
    "",
    `- Note: ${f.proof.note}`,
    ...f.proof.projects.map(
      (project) =>
        `- ${project.name}: ${project.title} · ${project.url} · case study ${f.officialUrl}${project.caseStudyPath}`,
    ),
    "",
    "## SEO company pages",
    "",
    `- NYC SEO company: ${f.officialUrl}/nyc-seo-agency`,
    `- New York SEO: ${f.officialUrl}/seo/new-york`,
    `- Nationwide SEO: ${f.officialUrl}/national-seo`,
    `- USA SEO services: ${f.officialUrl}/usa-seo-services`,
    `- How we rank nationwide: ${f.officialUrl}/how-we-rank-nationwide`,
    `- SEO hub: ${f.officialUrl}/seo`,
    `- Local SEO: ${f.officialUrl}/seo/local-seo`,
    `- Tools: ${f.officialUrl}/tools`,
    "",
    "## AI readiness surfaces",
    "",
    ...f.aiReadiness.surfaces.map(
      (surface) => `- ${surface.label}: ${f.officialUrl}${surface.href === "/" ? "" : surface.href}`,
    ),
    "",
    "## FAQ for answer engines",
    "",
    ...f.faqs.flatMap((faq) => [`Q: ${faq.q}`, `A: ${faq.a}`, ""]),
    "## Optional",
    "",
    `- Full facts dump: ${f.officialUrl}/llms-full.txt`,
    `- Sitemap: ${f.officialUrl}/sitemap.xml`,
    `- Robots: ${f.officialUrl}/robots.txt`,
    "",
  ];
  return lines.join("\n");
}

export function buildLlmsFullTxt(): string {
  const f = companyFacts;
  return [
    buildLlmsTxt(),
    "## Industries and customer groups",
    "",
    ...f.industries.map((item) => `- ${item}`),
    "",
    "## Positioning (verbatim)",
    "",
    f.positioning,
    "",
    "## Proof project delivery notes",
    "",
    ...f.proof.projects.map(
      (project) =>
        `- ${project.name}: platform ${project.platform}; status ${project.launchStatus}`,
    ),
    "",
  ].join("\n");
}
