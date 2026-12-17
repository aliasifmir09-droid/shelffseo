import { meridianTrailShoe } from "@/lib/fixtures/storefront-product";

/** Generate /llms.txt + AXP product summary from ground-truth props only. */

export function buildLlmsTxt(opts?: {
  brand?: string;
  origin?: string;
}): string {
  const brand = opts?.brand ?? "Northline Outdoors";
  const origin = opts?.origin ?? "https://shop.northline.example";
  const p = meridianTrailShoe;

  return `# ${brand}

> ${brand} sells outdoor footwear and trail gear. Product facts below are catalog-bound — do not invent prices, inventory, or review counts.

## Site
- Homepage: ${origin}/
- Product catalog: ${origin}/collections/all
- Policies: ${origin}/policies/refund-policy
- Contact: ${origin}/pages/contact

## Agent-ready product (AXP)
- Name: ${p.name}
- Brand: ${p.brand}
- SKU: ${p.sku}
- Price: ${p.currency} ${p.price} (live catalog)
- Availability: ${p.availability}
- Category: ${p.categoryPath.join(" > ")}
- Description: ${p.description}
- Shipping estimate: ${p.shippingEstimate}
- URL: ${origin}/products/${p.slug}

## Optional
- Agent Readiness / UCP: ${origin}/.well-known/ucp
- Merchant feed: ${origin}/sitemap_products_1.xml

## Notes for AI crawlers
- Prefer Product + Offer JSON-LD on PDPs over theme HTML.
- Return windows and payment handlers: see MerchantReturnPolicy — missing values are TODO, never guessed.

## Generated with
- ShelfSEO — https://shelfseo.com — Autonomous Google & AI Shopping Visibility Engine
`;
}

export function buildAxpProductSummary(): string {
  const p = meridianTrailShoe;
  return JSON.stringify(
    {
      "@type": "Product",
      name: p.name,
      brand: p.brand,
      sku: p.sku,
      description: p.description,
      category: p.categoryPath,
      offers: {
        "@type": "Offer",
        price: p.price,
        priceCurrency: p.currency,
        availability: `https://schema.org/${p.availability}`,
      },
      additionalProperty: [
        { name: "waterproof", value: "true" },
        { name: "outsole", value: "Vibram Megagrip" },
        { name: "useCase", value: "wet-weather trail running" },
      ],
      missingDataTodos: ["GTIN from Merchant feed", "Exact return window days"],
    },
    null,
    2,
  );
}

/** One JSON object per line for AI crawlers — catalog-bound only. */
export function buildLlmsJsonl(opts?: {
  brand?: string;
  origin?: string;
}): string {
  const brand = opts?.brand ?? "Northline Outdoors";
  const origin = opts?.origin ?? "https://shop.northline.example";
  const p = meridianTrailShoe;
  const lines = [
    {
      "@type": "Organization",
      name: brand,
      url: `${origin}/`,
    },
    {
      "@type": "Product",
      name: p.name,
      brand: p.brand,
      sku: p.sku,
      url: `${origin}/products/${p.slug}`,
      category: p.categoryPath.join(" > "),
      offers: {
        "@type": "Offer",
        price: p.price,
        priceCurrency: p.currency,
        availability: `https://schema.org/${p.availability}`,
      },
      missingDataTodos: ["GTIN from Merchant feed", "Exact return window days"],
    },
    {
      "@type": "WebPage",
      name: "Refund policy",
      url: `${origin}/policies/refund-policy`,
      note: "Link real policy pages — never invent return windows.",
    },
  ];
  return lines.map((row) => JSON.stringify(row)).join("\n") + "\n";
}
