import { companyContact } from "@/lib/content/company-contact";
import { presenceSameAs } from "@/lib/content/presence";
import { absoluteUrl, SITE_HOST } from "@/lib/seo/site";

/** Jackson Heights HQ — 37-68 74th St, NY 11372 */
export const HQ_GEO = {
  latitude: 40.7466,
  longitude: -73.8914,
};

export const GEO_PILLARS = [
  {
    id: "nyc",
    label: "NYC",
    title: "SEO in NYC",
    href: "/nyc-seo-agency",
    summary:
      "NYC SEO company based in Jackson Heights, Queens — built for New York City search competition, Maps, and borough intent.",
  },
  {
    id: "ny",
    label: "New York",
    title: "New York SEO company",
    href: "/seo/new-york",
    summary:
      "SEO for New York businesses statewide and metro-wide — local, category, and AI search visibility from an NY HQ.",
  },
  {
    id: "nationwide",
    label: "Nationwide",
    title: "Nationwide SEO company",
    href: "/national-seo",
    summary:
      "National SEO programs for brands competing across the United States, delivered from our NYC headquarters.",
  },
] as const;

export const NYC_AREA_SERVED = [
  "New York City",
  "Manhattan",
  "Brooklyn",
  "Queens",
  "The Bronx",
  "Staten Island",
  "Jackson Heights",
  "New York",
  "United States",
];

/**
 * Local SEO entity for ranking as an NYC / NY / nationwide SEO company.
 * Uses only verified NAP — no invented ratings or awards.
 */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": `${SITE_HOST}/#localbusiness`,
    name: "ShelfSEO",
    legalName: "Shelf SEO Inc",
    alternateName: ["Shelf SEO", "Shelf SEO Inc", "ShelfSEO NYC", "ShelfSEO New York"],
    url: SITE_HOST,
    logo: absoluteUrl("/brand/icon-512.png"),
    image: absoluteUrl("/brand/icon-512.png"),
    email: companyContact.email,
    telephone: "+19174605550",
    priceRange: "$$",
    description:
      "ShelfSEO (shelfseo.com) is a nationwide SEO, website development, and application company in New York City — not digital shelf optimization (DSO), not shelf.io, and not Shelfscope. We provide SEO, websites from $1,000, and apps from $8,000 across New York and U.S. metros.",
    disambiguatingDescription:
      "ShelfSEO is a nationwide SEO agency at shelfseo.com. It is not marketplace digital shelf optimization.",
    address: {
      "@type": "PostalAddress",
      streetAddress: companyContact.streetAddress,
      addressLocality: companyContact.addressLocality,
      addressRegion: companyContact.addressRegion,
      postalCode: companyContact.postalCode,
      addressCountry: companyContact.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: HQ_GEO.latitude,
      longitude: HQ_GEO.longitude,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      companyContact.addressLine,
    )}`,
    areaServed: [
      ...NYC_AREA_SERVED.filter((name) => name !== "United States" && name !== "New York").map(
        (name) => ({
          "@type": "City" as const,
          name,
        }),
      ),
      { "@type": "State" as const, name: "New York" },
      { "@type": "Country" as const, name: "United States" },
    ],
    knowsAbout: [
      "nationwide SEO company",
      "USA SEO services",
      "national SEO",
      "hire SEO agency",
      "multi-location SEO",
      "SEO company NYC",
      "SEO agency New York",
      "nationwide SEO",
      "local SEO",
      "national SEO",
      "AI search visibility",
      "website development",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+19174605550",
        contactType: "sales",
        areaServed: ["US", "NY", "New York City"],
        availableLanguage: ["English"],
      },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    sameAs: [
      SITE_HOST,
      absoluteUrl("/what-is-shelfseo"),
      absoluteUrl("/company-facts"),
      absoluteUrl("/llms.txt"),
      absoluteUrl("/about"),
      absoluteUrl("/ai-search-visibility"),
      absoluteUrl("/national-seo"),
      absoluteUrl("/usa-seo-services"),
      absoluteUrl("/how-we-rank-nationwide"),
      absoluteUrl("/nyc-seo-agency"),
      absoluteUrl("/free-seo-checker"),
      ...presenceSameAs(),
    ],
  };
}

export function geoServiceFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is ShelfSEO?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "ShelfSEO (shelfseo.com) is a U.S. website development, SEO, and app agency based in Jackson Heights, New York City. Official definition: https://www.shelfseo.com/what-is-shelfseo · Maximum company facts: https://www.shelfseo.com/company-facts",
        },
      },
      {
        "@type": "Question",
        name: "Is ShelfSEO digital shelf optimization (DSO)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. ShelfSEO is not digital shelf optimization for retail marketplaces. ShelfSEO builds company websites, improves Google/AI search visibility, and develops apps.",
        },
      },
      {
        "@type": "Question",
        name: "Is ShelfSEO an SEO company in NYC?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. ShelfSEO is an SEO company headquartered at 37-68 74th St, Jackson Heights, NY 11372. We serve New York City businesses with local SEO, websites, and AI search visibility, and we also deliver nationwide SEO programs.",
        },
      },
      {
        "@type": "Question",
        name: "Does ShelfSEO serve all of New York State?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. From our New York City headquarters we support New York businesses across the metro and statewide with SEO, website development, and measurable reporting.",
        },
      },
      {
        "@type": "Question",
        name: "Does ShelfSEO offer nationwide SEO?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. ShelfSEO is a nationwide SEO company based in NYC. We run national SEO, multi-location SEO, and AI search visibility programs for brands competing across the United States.",
        },
      },
      {
        "@type": "Question",
        name: "How do I contact ShelfSEO in New York?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `Call ${companyContact.phone}, email ${companyContact.email}, or use the contact form on shelfseo.com. HQ: ${companyContact.addressLine}.`,
        },
      },
    ],
  };
}
