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
    name: "ShelfSEO",
    legalName: "ShelfSEO",
    url: SITE_HOST,
    logo: absoluteUrl("/brand/logo.svg"),
    image: absoluteUrl("/brand/logo.svg"),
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
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    description:
      "Nationwide U.S. SEO agency maximizing Google rankings and AI search reach. Audits, ranking fixes, AI visibility, SEO-first websites, and verified reporting. Headquarters: 37-68 74th St, Jackson Heights, NY 11372.",
    sameAs: [
      "https://www.petshiwu.com",
      "https://www.petalswift.com",
      "https://www.jetaeris.com",
      "https://www.stevdanprints.com",
    ],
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
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    provider: {
      "@type": "Organization",
      name: "ShelfSEO",
      url: SITE_HOST,
    },
    areaServed: ["New York City", "United States", "Worldwide"],
  };
}
