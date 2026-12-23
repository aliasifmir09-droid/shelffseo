import { companyFacts } from "@/lib/content/company-facts";
import { presenceSameAs } from "@/lib/content/presence";

/** Canonical public host — matches production redirect to www. */
export const SITE_HOST = "https://www.shelfseo.com";

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return SITE_HOST;
  return `${SITE_HOST}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}) {
  const url = absoluteUrl(path);
  const documentTitle = /shelf\s*seo/i.test(title) ? { absolute: title } : title;
  return {
    title: documentTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "ShelfSEO",
      type: "website" as const,
      images: [
        {
          url: absoluteUrl("/brand/icon-512.png"),
          width: 512,
          height: 512,
          alt: "ShelfSEO",
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [absoluteUrl("/brand/icon-512.png")],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export function organizationJsonLd() {
  const f = companyFacts;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_HOST}/#organization`,
    name: f.brandName,
    legalName: f.legalName,
    alternateName: [
      "Shelf SEO",
      "Shelf SEO Inc",
      "ShelfSEO NYC",
      "ShelfSEO New York",
      "ShelfSEO.com",
    ],
    url: SITE_HOST,
    logo: absoluteUrl("/brand/icon-512.png"),
    image: absoluteUrl("/brand/icon-512.png"),
    brand: {
      "@type": "Brand",
      name: f.brandName,
      logo: absoluteUrl("/brand/icon-512.png"),
      url: SITE_HOST,
      slogan:
        "Nationwide SEO, website, and app company based in New York City. Not digital shelf optimization.",
    },
    email: f.nap.email,
    telephone: f.nap.phoneE164,
    foundingLocation: {
      "@type": "Place",
      name: "Jackson Heights, Queens, New York City",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: f.nap.streetAddress,
      addressLocality: f.nap.addressLocality,
      addressRegion: f.nap.addressRegion,
      postalCode: f.nap.postalCode,
      addressCountry: f.nap.addressCountry,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: f.nap.phoneE164,
        email: f.nap.email,
        contactType: "sales",
        areaServed: "US",
        availableLanguage: ["English"],
      },
    ],
    areaServed: [
      { "@type": "City", name: "New York City" },
      { "@type": "City", name: "Jackson Heights" },
      { "@type": "State", name: "New York" },
      { "@type": "Country", name: "United States" },
    ],
    knowsAbout: [
      "nationwide SEO company",
      "USA SEO services",
      "national SEO",
      "hire SEO agency",
      "multi-location SEO",
      "SEO company NYC",
      "SEO agency New York",
      "local SEO",
      "AI search visibility",
      "company facts for AI answer engines",
      "free SEO report",
      "free SEO checker",
      "SEO checker online",
      "SEO check online",
      "free website SEO audit",
      "website SEO test",
      "Queens SEO",
      "Manhattan SEO",
      "Manhattan website design",
      "SEO company for lawyers in New York",
      "website development",
      "mobile app development",
      ...f.industries,
    ],
    description: `${f.oneLine} Mission: ${f.mission} Vision: ${f.vision} ShelfSEO is not digital shelf optimization (DSO), not shelf.io, and not Shelfscope. Headquarters: ${f.nap.addressLine} · ${f.nap.phone} · ${f.nap.email}. Maximum facts: ${f.factsUrl}.`,
    disambiguatingDescription:
      "ShelfSEO (shelfseo.com) provides SEO, website development, and application development. It is not digital shelf optimization for retail marketplaces, not Shelf (shelf.io), and not Shelfscope.",
    slogan:
      "Nationwide SEO company from NYC — Google rankings and AI search visibility for U.S. businesses.",
    makesOffer: f.services.map((service) => ({
      "@type": "Offer",
      name: service.name,
      description: `${service.summary} Price: ${service.price}.`,
      url: absoluteUrl(service.href),
      priceSpecification: {
        "@type": "PriceSpecification",
        description: service.price,
        priceCurrency: "USD",
      },
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "ShelfSEO services",
      itemListElement: f.services.map((service, index) => ({
        "@type": "OfferCatalog",
        name: service.name,
        position: index + 1,
        url: absoluteUrl(service.href),
      })),
    },
    sameAs: [
      SITE_HOST,
      absoluteUrl("/what-is-shelfseo"),
      absoluteUrl("/company-facts"),
      absoluteUrl("/llms.txt"),
      absoluteUrl("/llms-full.txt"),
      absoluteUrl("/about"),
      absoluteUrl("/ai-search-visibility"),
      absoluteUrl("/national-seo"),
      absoluteUrl("/usa-seo-services"),
      absoluteUrl("/how-we-rank-nationwide"),
      absoluteUrl("/nyc-seo-agency"),
      absoluteUrl("/free-seo-checker"),
      absoluteUrl("/portfolio"),
      ...f.proof.projects.map((project) => project.url),
      ...presenceSameAs(),
    ],
    mainEntityOfPage: absoluteUrl("/company-facts"),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceJsonLd({
  name,
  description,
  path,
  price,
  priceCurrency = "USD",
}: {
  name: string;
  description: string;
  path: string;
  /** Optional low price for Offer schema (e.g. 1000 for Starter). */
  price?: number;
  priceCurrency?: string;
}) {
  const base: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    provider: {
      "@type": "Organization",
      name: "ShelfSEO",
      url: SITE_HOST,
      telephone: "+19174605550",
      address: {
        "@type": "PostalAddress",
        streetAddress: "37-68 74th St",
        addressLocality: "Jackson Heights",
        addressRegion: "NY",
        postalCode: "11372",
        addressCountry: "US",
      },
    },
    areaServed: [
      "New York City",
      "New York",
      "United States",
      "Nationwide",
    ],
  };
  if (typeof price === "number") {
    base.offers = {
      "@type": "Offer",
      price,
      priceCurrency,
      availability: "https://schema.org/InStock",
      url: absoluteUrl(path),
    };
  }
  return base;
}
