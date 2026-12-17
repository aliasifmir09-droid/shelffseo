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
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "ShelfSEO",
      type: "website" as const,
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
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
    legalName: "ShelfSEO",
    alternateName: ["Shelf SEO", "ShelfSEO NYC", "ShelfSEO New York"],
    url: SITE_HOST,
    logo: absoluteUrl("/brand/icon-512.png"),
    image: absoluteUrl("/brand/icon-512.png"),
    brand: {
      "@type": "Brand",
      name: "ShelfSEO",
      logo: absoluteUrl("/brand/icon-512.png"),
    },
    email: "hello@shelfseo.com",
    telephone: "+19174605550",
    address: {
      "@type": "PostalAddress",
      streetAddress: "37-68 74th St",
      addressLocality: "Jackson Heights",
      addressRegion: "NY",
      postalCode: "11372",
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "City", name: "New York City" },
      { "@type": "State", name: "New York" },
      { "@type": "Country", name: "United States" },
    ],
    knowsAbout: [
      "SEO company NYC",
      "SEO agency New York",
      "nationwide SEO company",
      "local SEO",
      "national SEO",
      "AI search visibility",
      "website development",
      "free SEO report",
      "free SEO checker",
      "free website SEO audit",
      "website SEO test",
    ],
    description:
      "ShelfSEO is an SEO company and website agency based in New York City. We help businesses rank in NYC, across New York, and nationwide with SEO-ready websites, Google rankings, and AI search visibility. Headquarters: 37-68 74th St, Jackson Heights, NY 11372 · (917) 460-5550.",
    sameAs: [SITE_HOST],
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
