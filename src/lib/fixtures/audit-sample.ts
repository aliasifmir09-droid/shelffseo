import type {
  AuditResult,
  CodePatch,
  GeoCitation,
  KeywordInsight,
  OnPageIssue,
  SerpResult,
} from "@/lib/audit/types";
import {
  collectionLinksBefore,
  meridianTrailShoe,
  productJsonLdBefore,
  productPageBefore,
} from "@/lib/fixtures/storefront-product";

const product = meridianTrailShoe;
const targetKeyword = "waterproof trail running shoes";

export const sampleKeywords: KeywordInsight[] = [
  {
    keyword: "waterproof trail running shoes",
    volume: 8100,
    difficulty: 42,
    intent: "commercial",
    cpc: 1.85,
  },
  {
    keyword: "best waterproof trail runners",
    volume: 2900,
    difficulty: 38,
    intent: "commercial",
    cpc: 1.42,
  },
  {
    keyword: "gore-tex trail running shoes",
    volume: 5400,
    difficulty: 51,
    intent: "commercial",
    cpc: 2.1,
  },
  {
    keyword: "trail shoes for wet weather",
    volume: 880,
    difficulty: 24,
    intent: "informational",
    cpc: 0.95,
  },
  {
    keyword: "northline meridian trail shoe",
    volume: 320,
    difficulty: 12,
    intent: "transactional",
    cpc: 0.6,
  },
];

export const sampleSerp: SerpResult[] = [
  {
    position: 0,
    title: "AI Overview",
    url: "google.com/ai",
    description:
      "Top waterproof trail runners emphasize Vibram Megagrip, sealed seams, and rock plates. Brands frequently cited: Salomon, Hoka, La Sportiva.",
    type: "ai_overview",
  },
  {
    position: 1,
    title: "Best Waterproof Trail Running Shoes (2026) | Runner’s Edge",
    url: "https://runnersedge.example/guides/waterproof-trail-shoes",
    description:
      "We tested 14 pairs in rain and mud. Look for membrane uppers, sticky rubber, and a rock plate.",
    type: "organic",
  },
  {
    position: 2,
    title: "Salomon XA Pro 3D GTX | Official Store",
    url: "https://shop.salomon.example/xa-pro-gtx",
    description:
      "Gore-Tex trail shoe with Contagrip outsole. Free shipping over $75.",
    type: "organic",
  },
  {
    position: 3,
    title: "Hoka Speedgoat 6 GTX",
    url: "https://www.hoka.example/speedgoat-gtx",
    description: "Max-cushion waterproof trail runner for long muddy days.",
    type: "shopping",
  },
  {
    position: 4,
    title: "Are waterproof trail shoes worth it?",
    url: "https://trailfaq.example/waterproof-worth-it",
    description: "People also ask · breathability vs waterproofing tradeoffs",
    type: "people_also_ask",
  },
];

export const sampleGeo: GeoCitation[] = [
  {
    engine: "Google AI Overview",
    cited: false,
    snippet:
      "Mentions Vibram Megagrip and rock plates, but cites Salomon and Hoka — not Northline.",
    competitorCited: "Salomon XA Pro 3D GTX",
  },
  {
    engine: "ChatGPT Shopping",
    cited: false,
    snippet:
      "Recommends Gore-Tex trail runners under $160; Meridian is in-range but missing structured Product + Offer markup.",
  },
  {
    engine: "Perplexity",
    cited: true,
    snippet:
      "Cites Northline blog comparison once; product PDP itself is not quoted.",
  },
];

export const sampleIssues: OnPageIssue[] = [
  {
    id: "missing-jsonld",
    severity: "critical",
    title: "No Product JSON-LD",
    detail:
      "AI answer engines and rich results need Product + Offer + AggregateRating bound to live props.",
    fileHint: "components/product-json-ld.tsx",
  },
  {
    id: "weak-metadata",
    severity: "high",
    title: "Title and meta miss primary keyword",
    detail: `Current title omits “${targetKeyword}” intent language competitors use in SERP positions 1–2.`,
    fileHint: "app/products/[slug]/page.tsx",
  },
  {
    id: "thin-internal-links",
    severity: "medium",
    title: "Collection internal links incomplete",
    detail:
      "Only Footwear is linked. Trail Running and Waterproof collections are in categoryPath but unused.",
    fileHint: "components/related-collections.tsx",
  },
];

const metadataAfter = `import type { Metadata } from "next";
import { meridianTrailShoe as product } from "@/lib/fixtures/storefront-product";

export const metadata: Metadata = {
  title: \`\${product.name} | Waterproof Trail Running Shoes | \${product.brand}\`,
  description: \`\${product.description} In stock (\${product.inventory}). Ships in \${product.shippingEstimate}. Rated \${product.ratingValue}/5 from \${product.reviewCount} reviews.\`,
};

export default function ProductPage() {
  return (
    <main>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>
        {product.currency} {product.price}
      </p>
      {/* Schema + related collections applied via sibling patches */}
    </main>
  );
}
`;

const jsonLdAfter = `import { meridianTrailShoe as product } from "@/lib/fixtures/storefront-product";

/** Ground-truth only: every commercial field reads from storefront props. */
export function ProductJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    brand: { "@type": "Brand", name: product.brand },
    description: product.description,
    image: product.images,
    category: product.categoryPath.join(" > "),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.ratingValue,
      reviewCount: product.reviewCount,
    },
    offers: {
      "@type": "Offer",
      url: \`https://shop.northline.example/products/\${product.slug}\`,
      priceCurrency: product.currency,
      price: product.price,
      availability: \`https://schema.org/\${product.availability}\`,
      shippingDetails: {
        "@type": "OfferShippingDetails",
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 2,
            maxValue: 4,
            unitCode: "DAY",
          },
        },
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
`;

const collectionLinksAfter = `import { meridianTrailShoe as product } from "@/lib/fixtures/storefront-product";

const collectionHref = (segment: string) =>
  \`/collections/\${segment.toLowerCase().replace(/\\s+/g, "-")}\`;

export function RelatedCollections() {
  return (
    <nav aria-label="Related collections">
      {product.categoryPath.map((segment) => (
        <a key={segment} href={collectionHref(segment)}>
          {segment}
        </a>
      ))}
      {product.relatedSlugs.map((slug) => (
        <a key={slug} href={\`/products/\${slug}\`}>
          {slug.replace(/-/g, " ")}
        </a>
      ))}
    </nav>
  );
}
`;

export const samplePatches: CodePatch[] = [
  {
    id: "patch-metadata",
    filePath: "app/products/[slug]/page.tsx",
    title: "Keyword-aligned metadata from live product props",
    rationale:
      "Match SERP title patterns for “waterproof trail running shoes” while keeping ratings, inventory, and shipping bound to storefront data.",
    groundedFields: [
      "product.name",
      "product.brand",
      "product.description",
      "product.inventory",
      "product.shippingEstimate",
      "product.ratingValue",
      "product.reviewCount",
    ],
    before: productPageBefore,
    after: metadataAfter,
    status: "pending",
  },
  {
    id: "patch-jsonld",
    filePath: "components/product-json-ld.tsx",
    title: "Add Product + Offer JSON-LD (zero hallucination)",
    rationale:
      "Unblocks rich results and AI citations. Price, SKU, availability, and reviews are read only from meridianTrailShoe props.",
    groundedFields: [
      "product.sku",
      "product.price",
      "product.currency",
      "product.availability",
      "product.ratingValue",
      "product.reviewCount",
      "product.images",
    ],
    before: productJsonLdBefore,
    after: jsonLdAfter,
    status: "pending",
  },
  {
    id: "patch-internal-links",
    filePath: "components/related-collections.tsx",
    title: "Wire internal links from categoryPath + relatedSlugs",
    rationale:
      "Strengthen topical crawl paths to Trail Running / Waterproof collections using existing storefront taxonomy — no invented URLs.",
    groundedFields: ["product.categoryPath", "product.relatedSlugs"],
    before: collectionLinksBefore,
    after: collectionLinksAfter,
    status: "pending",
  },
];

export function buildSampleAudit(options?: {
  id?: string;
  createdAt?: string;
}): AuditResult {
  return {
    id: options?.id ?? "audit_meridian_sample",
    createdAt: options?.createdAt ?? "2026-03-15T12:00:00.000Z",
    productSlug: product.slug,
    productName: product.name,
    targetKeyword,
    source: "sample",
    estimatedCostCents: 4,
    keywords: sampleKeywords,
    serp: sampleSerp,
    geo: sampleGeo,
    issues: sampleIssues,
    patches: samplePatches.map((p) => ({ ...p, status: "pending" })),
    plan: [
      { id: "p1", label: "Pull keyword + SERP context", status: "done" },
      { id: "p2", label: "Score AI-answer (GEO) citations", status: "done" },
      { id: "p3", label: "Diff storefront against ground-truth rules", status: "done" },
      { id: "p4", label: "Propose reviewable code patches", status: "done" },
    ],
  };
}
