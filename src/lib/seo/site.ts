import { companyFacts } from "@/lib/content/company-facts";
import { presenceSameAs } from "@/lib/content/presence";

/** Canonical public host — matches production redirect to www. */
export const SITE_HOST = "https://www.shelfseo.com";

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return SITE_HOST;
  return `${SITE_HOST}${path.startsWith("/") ? path : `/${path}`}`;
}

const TITLE_SUFFIX = " · ShelfSEO";

function renderedTitle(title: string) {
  return /shelf\s*seo/i.test(title) ? title : `${title}${TITLE_SUFFIX}`;
}

function cutWords(value: string, max: number) {
  if (value.length <= max) return value;
  const sliced = value.slice(0, max + 1);
  const cut = sliced.lastIndexOf(" ");
  let next = cut >= 12 ? sliced.slice(0, cut) : value.slice(0, max);
  for (let i = 0; i < 8; i += 1) {
    const trimmed = next
      .replace(/[\s,;:–—&-]+$/, "")
      .replace(
        /\s+(and|or|for|the|a|an|of|to|with|in|on|from|your|our|should|after|before|free|professional|organic|systems)$/i,
        "",
      );
    if (trimmed === next) break;
    next = trimmed;
  }
  return next;
}

export function fitSeoTitle(title: string) {
  let next = title.replace(/\s+/g, " ").trim();
  if (renderedTitle(next).length > 65) {
    const hadBrand = /shelf\s*seo/i.test(next);
    const budget = hadBrand ? 65 : 65 - TITLE_SUFFIX.length;
    next = cutWords(next, budget);
    if (hadBrand && !/shelf\s*seo/i.test(next)) {
      next = `${cutWords(next, 65 - TITLE_SUFFIX.length)}${TITLE_SUFFIX}`;
    }
  }
  return next;
}

function splitSentences(text: string) {
  const protectedText = text
    .replace(/\b(?:[A-Za-z]\.){2,}/g, (match) => match.replace(/\./g, "\u0000"))
    .replace(/\b([A-Za-z0-9-]+)\.(com|net|org|io|co)\b/gi, "$1\u0000$2");
  const parts = protectedText.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [protectedText];
  return parts.map((part) => part.replace(/\u0000/g, ".").trim()).filter(Boolean);
}

export function fitSeoDescription(description: string) {
  let text = description.replace(/\s+/g, " ").trim();
  if (text.length > 165) {
    const sentences = splitSentences(text);
    let built = "";
    for (const sentence of sentences) {
      const piece = sentence.trim();
      const candidate = built ? `${built} ${piece}` : piece;
      if (candidate.length <= 165) built = candidate;
      else break;
    }
    if (built.length >= 70) {
      text = built;
    } else {
      text = cutWords(text, 164).replace(/[,:;–—-]+$/, "");
      if (!/[.!?]$/.test(text)) text = `${text}.`;
    }
  }
  if (text.length < 70) {
    const extra = "ShelfSEO is in Jackson Heights, New York.";
    text = `${text}${/[.!?]$/.test(text) ? "" : "."} ${extra}`.replace(/\s+/g, " ").trim();
    if (text.length > 165) text = cutWords(text, 165);
  }
  return text;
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
  const fittedTitle = fitSeoTitle(title);
  const fittedDescription = fitSeoDescription(description);
  const documentTitle = /shelf\s*seo/i.test(fittedTitle)
    ? { absolute: fittedTitle }
    : fittedTitle;
  return {
    title: documentTitle,
    description: fittedDescription,
    alternates: { canonical: url },
    openGraph: {
      title: renderedTitle(fittedTitle),
      description: fittedDescription,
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
      title: renderedTitle(fittedTitle),
      description: fittedDescription,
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
