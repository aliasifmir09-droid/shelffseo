import type { StorefrontProduct } from "@/lib/audit/types";

/** Ground-truth product props — never invent prices, SKUs, or inventory. */
export const meridianTrailShoe: StorefrontProduct = {
  slug: "meridian-trail-running-shoe",
  name: "Meridian Trail Running Shoe",
  brand: "Northline Outdoors",
  sku: "NL-MTR-42-BLK",
  price: 148,
  currency: "USD",
  availability: "InStock",
  inventory: 86,
  ratingValue: 4.7,
  reviewCount: 312,
  description:
    "Waterproof trail runner with Vibram Megagrip outsole, rock plate, and recycled upper for wet-weather ridge runs.",
  images: [
    "/fixtures/meridian-trail-hero.svg",
    "/fixtures/meridian-trail-detail.svg",
  ],
  categoryPath: ["Footwear", "Trail Running", "Waterproof"],
  shippingEstimate: "2–4 business days",
  relatedSlugs: [
    "ridge-gaiters-pro",
    "summit-merino-crew",
    "cascade-packable-shell",
  ],
};

export const productPageBefore = `import type { Metadata } from "next";
import { meridianTrailShoe as product } from "@/lib/fixtures/storefront-product";

export const metadata: Metadata = {
  title: "Meridian Shoe | Northline",
  description: "Shop our trail shoe.",
};

export default function ProductPage() {
  return (
    <main>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>
        {product.currency} {product.price}
      </p>
      {/* TODO: schema, FAQ, related collection links */}
    </main>
  );
}
`;

export const productJsonLdBefore = `export function ProductJsonLd() {
  return null;
}
`;

export const collectionLinksBefore = `export function RelatedCollections() {
  return (
    <nav aria-label="Related">
      <a href="/collections/footwear">Footwear</a>
    </nav>
  );
}
`;
