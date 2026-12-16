export type CaseStudy = {
  slug: string;
  label: "Live portfolio project";
  title: string;
  client: string;
  url: string;
  problem: string;
  audited: string[];
  changed: string[];
  timeline: string;
  before: string;
  after: string;
  results: string;
  quote: string;
  quoteRole: string;
  type: "website" | "seo-fix" | "local-nationwide" | "ecommerce";
};

/**
 * Real ShelfSEO-related portfolio properties.
 * No invented ranking lifts or third-party client quotes.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "stevdan-prints",
    label: "Live portfolio project",
    title: "Stevdan Prints — nationwide online print store",
    client: "Stevdan Prints, Inc. · Hicksville, NY",
    url: "https://www.stevdanprints.com/",
    type: "website",
    problem:
      "A print facility needed a live-priced online store that could take artwork, collect orders, and ship nationwide — not a brochure site that only collected phone calls.",
    audited: [
      "Need for product pages with live quantity pricing",
      "Artwork upload / design / checkout path",
      "Local pickup (Hicksville) plus U.S. shipping messaging",
      "Admin CMS, order tickets, and proof workflow",
      "SEO foundations for product, goal, and industry entry pages",
    ],
    changed: [
      "Built the online print storefront with live prices and product catalog",
      "Order path: account, artwork upload, design tool, checkout, order status",
      "Facility admin CMS for products, homepage, prices, and shipping",
      "Local intent pages for Hicksville pickup and Long Island / NYC shipping",
      "Generated sitemap/robots and indexed commercial shop paths",
    ],
    timeline: "Ongoing production storefront · continuous catalog and ops iteration",
    before: "Facility-first print sales without a complete self-serve ecommerce path",
    after:
      "Live storefront at stevdanprints.com with live prices, U.S. shipping from Hicksville, and admin order tools",
    results:
      "Shipped a production ecommerce print site: business cards, flyers, banners, stickers, and related products with 1–3 day turnaround messaging and free shipping threshold at $75.",
    quote:
      "Customers can price the job, upload a file, and checkout online — the facility still owns proofing and production.",
    quoteRole: "ShelfSEO delivery note · Stevdan Prints",
  },
  {
    slug: "petshiwu-ecommerce",
    label: "Live portfolio project",
    title: "Petshiwu — nationwide pet ecommerce platform",
    client: "Petshiwu · nationwide pet delivery",
    url: "https://www.petshiwu.com/",
    type: "ecommerce",
    problem:
      "A pet retailer needed a full ecommerce platform — customer storefront, admin, inventory, and nationwide delivery messaging — not a thin marketing page.",
    audited: [
      "Catalog and category architecture across pet types",
      "Cart, stock validation, and checkout requirements",
      "Admin analytics, inventory, and order operations",
      "Nationwide shipping vs NYC same-day messaging",
      "SEO and content surfaces (blog, care guides, category pages)",
    ],
    changed: [
      "Customer storefront with search, filters, PDP gallery, cart, and checkout",
      "Admin dashboard for products, orders, categories, and analytics",
      "Autoship, wishlist, reviews, and stock-alert flows",
      "Nationwide delivery copy (2–5 days) plus NYC same-day on locally stocked items",
      "SEO implementation path for category and content growth",
    ],
    timeline: "Full-stack ecommerce platform · continuous product and ops releases",
    before: "No complete owned ecommerce + admin stack for the Petshiwu brand",
    after:
      "Live site at petshiwu.com promoting 10,000+ pet products with nationwide shipping and NYC same-day options",
    results:
      "Production pet ecommerce platform with storefront, admin, API, and delivery positioning for national acquisition.",
    quote:
      "The storefront and admin are one system — catalog, stock, and orders stay connected.",
    quoteRole: "ShelfSEO delivery note · Petshiwu",
  },
  {
    slug: "petalswift-nyc-local",
    label: "Live portfolio project",
    title: "Petalswift — NYC same-day flower delivery site",
    client: "Petalswift · New York City flower delivery",
    url: "https://www.petalswift.com/",
    type: "local-nationwide",
    problem:
      "A flower delivery brand needed a local SEO-ready site that sells same-day NYC delivery clearly — order cutoff, free-delivery threshold, and expansion messaging for Los Angeles.",
    audited: [
      "Local intent: same-day NYC flower delivery",
      "Delivery rules ($100+ free / $15 under $100) and 2:00pm ET cutoff",
      "Trust and order path for mobile buyers",
      "Expansion messaging without diluting NYC focus",
    ],
    changed: [
      "Local-first homepage and conversion messaging for NYC same-day delivery",
      "Clear delivery pricing and cutoff rules on the primary landing experience",
      "Brand-forward design for a competitive local category",
      "Los Angeles expansion note without inventing fake LA inventory",
    ],
    timeline: "Live marketing site · opens May 1, 2027 (stated on site)",
    before: "No dedicated Petalswift local acquisition site for NYC flower delivery",
    after:
      "Live petalswift.com focused on same-day NYC flowers with transparent delivery terms",
    results:
      "Local lead-generation website positioned for NYC same-day flower searches, with honest launch timing and expansion copy.",
    quote:
      "Local offers only work when delivery rules are obvious before checkout.",
    quoteRole: "ShelfSEO delivery note · Petalswift",
  },
  {
    slug: "jetaeris-national-charter",
    label: "Live portfolio project",
    title: "JetAeris — USA private jet charter website",
    client: "JetAeris · USA private jet charter",
    url: "https://www.jetaeris.com/",
    type: "local-nationwide",
    problem:
      "A national charter brand needed a premium, trip-first website with quote intake, route/city SEO surfaces, and honest Part 135 partner disclosure — not a generic marketplace template.",
    audited: [
      "Quote path: from / to / date / passengers",
      "Trust vs marketplace clutter for high-ticket services",
      "City and route SEO pages as products",
      "Broker / Part 135 partner disclosure requirements",
      "Lead capture for quote requests",
    ],
    changed: [
      "Premium Next.js marketing site with cinematic brand-first hero",
      "Trip-first quote funnel and lead API",
      "Route and city SEO page architecture",
      "Explicit broker / Part 135 partner disclosure",
      "National USA charter positioning with booking open date stated on site",
    ],
    timeline: "Live national marketing site · bookings open 1 April 2027 (stated on site)",
    before: "No owned JetAeris acquisition site for USA charter demand",
    after:
      "Live jetaeris.com with quote requests, empty-leg messaging, and national city/route SEO structure",
    results:
      "Corporate-quality national website with measurable quote intake and SEO-ready route/city expansion.",
    quote:
      "High-ticket services need calm trust and a clear trip quote — not a crowded marketplace UI.",
    quoteRole: "ShelfSEO delivery note · JetAeris",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
