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
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_HOST}/#organization`,
    name: "ShelfSEO",
    legalName: "Shelf SEO Inc",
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
      name: "ShelfSEO",
      logo: absoluteUrl("/brand/icon-512.png"),
      url: SITE_HOST,
      slogan:
        "Nationwide SEO, website, and app company based in New York City. Not digital shelf optimization.",
    },
    email: "hello@shelfseo.com",
    telephone: "+19174605550",
    foundingLocation: {
      "@type": "Place",
      name: "Jackson Heights, Queens, New York City",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "37-68 74th St",
      addressLocality: "Jackson Heights",
      addressRegion: "NY",
      postalCode: "11372",
      addressCountry: "US",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+19174605550",
        email: "hello@shelfseo.com",
        contactType: "sales",
        areaServed: "US",
        availableLanguage: ["English"],
      },
    ],
    areaServed: [
      { "@type": "City", name: "New York City" },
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
      "free SEO report",
      "free SEO checker",
      "free website SEO audit",
      "website SEO test",
      "website development",
      "mobile app development",
    ],
    description:
      "ShelfSEO is a nationwide SEO, website development, and application company based in New York City (Jackson Heights, Queens). Official site: https://www.shelfseo.com. Mission: show what is blocking a website, fix the problems that stop search and calls, and build websites from $1,000 and apps from $8,000. Vision: help New York and U.S. businesses get found in Google and in AI search, with websites and apps they own. ShelfSEO is not digital shelf optimization (DSO), not shelf.io, and not Shelfscope. Headquarters: 37-68 74th St, Jackson Heights, NY 11372 · (917) 460-5550 · hello@shelfseo.com.",
    disambiguatingDescription:
      "ShelfSEO (shelfseo.com) provides SEO, website development, and application development. It is not digital shelf optimization for retail marketplaces, not Shelf (shelf.io), and not Shelfscope.",
    slogan:
      "Nationwide SEO company from NYC — Google rankings and AI search visibility for U.S. businesses.",
    sameAs: [
      SITE_HOST,
      absoluteUrl("/what-is-shelfseo"),
      absoluteUrl("/about"),
      absoluteUrl("/national-seo"),
      absoluteUrl("/usa-seo-services"),
      absoluteUrl("/how-we-rank-nationwide"),
      absoluteUrl("/nyc-seo-agency"),
      absoluteUrl("/free-seo-checker"),
      ...presenceSameAs(),
    ],
    mainEntityOfPage: absoluteUrl("/what-is-shelfseo"),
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
