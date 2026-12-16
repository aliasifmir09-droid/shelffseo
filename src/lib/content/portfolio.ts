export type PortfolioProject = {
  slug: string;
  title: string;
  label: "Live portfolio project";
  category: string;
  summary: string;
  challenge: string;
  work: string[];
  seoWork: string[];
  result: string;
  visual: string;
  url: string;
};

/** Live ShelfSEO-related properties — no invented client concepts. */
export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "stevdan-prints",
    title: "Stevdan Prints",
    label: "Live portfolio project",
    category: "Ecommerce · print",
    summary:
      "Nationwide online print store with live prices, artwork upload, checkout, and Hicksville, NY facility fulfillment.",
    challenge:
      "Move print sales online with live quantity pricing, proofs, and shipping — not a static brochure.",
    work: [
      "Product catalog with live qty pricing",
      "Artwork upload and browser design tool",
      "Checkout, accounts, and order status",
      "Admin CMS for products, prices, and homepage",
    ],
    seoWork: [
      "Product / goal / industry shop paths",
      "Local Hicksville and Long Island intent pages",
      "Generated sitemap and robots",
    ],
    result:
      "Live at stevdanprints.com — business cards, flyers, banners, stickers, U.S. shipping, free ship at $75.",
    visual: "Print ecommerce · live prices · facility fulfillment from Hicksville, NY",
    url: "https://www.stevdanprints.com/",
  },
  {
    slug: "petshiwu",
    title: "Petshiwu",
    label: "Live portfolio project",
    category: "Ecommerce · pets",
    summary:
      "Full-stack pet ecommerce: storefront, admin, inventory, and nationwide delivery messaging with NYC same-day options.",
    challenge:
      "Launch a complete owned commerce stack for 10,000+ pet products — not a thin landing page.",
    work: [
      "Customer storefront with search, cart, checkout",
      "Admin dashboard for catalog and orders",
      "Stock validation, reviews, autoship",
      "Nationwide + NYC same-day delivery messaging",
    ],
    seoWork: [
      "Category and pet-type architecture",
      "Blog and care-guide content surfaces",
      "SEO implementation path for catalog growth",
    ],
    result: "Live at petshiwu.com — nationwide shipping and NYC same-day on locally stocked items.",
    visual: "Pet ecommerce · mega-menu catalog · delivery nationwide",
    url: "https://www.petshiwu.com/",
  },
  {
    slug: "petalswift",
    title: "Petalswift",
    label: "Live portfolio project",
    category: "Local · NYC",
    summary:
      "Same-day NYC flower delivery site with clear cutoff, delivery fees, and expansion messaging.",
    challenge:
      "Win high-intent local flower searches with transparent same-day rules and a strong brand presence.",
    work: [
      "Local-first conversion homepage",
      "Delivery pricing and 2:00pm ET cutoff clarity",
      "Mobile-ready order path messaging",
      "Los Angeles expansion note without fake inventory",
    ],
    seoWork: [
      "Same-day NYC flower delivery positioning",
      "Local offer clarity for Maps and organic intent",
      "Honest launch timing on-site",
    ],
    result: "Live at petalswift.com — NYC same-day flowers, free delivery at $100+.",
    visual: "NYC local flower delivery · same-day rules · brand-first hero",
    url: "https://www.petalswift.com/",
  },
  {
    slug: "jetaeris",
    title: "JetAeris",
    label: "Live portfolio project",
    category: "National · charter",
    summary:
      "USA private jet charter website with trip-first quote funnel, city/route SEO, and Part 135 partner disclosure.",
    challenge:
      "Compete with premium charter brands using trust, calm UI, and a measurable quote path.",
    work: [
      "Cinematic brand-first Next.js site",
      "Trip quote funnel and lead API",
      "Empty-leg and FBO limo messaging",
      "Broker / Part 135 disclosure",
    ],
    seoWork: [
      "City and route SEO page architecture",
      "National USA charter positioning",
      "Quote conversion as primary CTA",
    ],
    result: "Live at jetaeris.com — quote requests for on-demand USA charter.",
    visual: "Premium charter · trip quote · national city/route SEO",
    url: "https://www.jetaeris.com/",
  },
];

export const flagshipCaseStudy = {
  slug: "petshiwu-ecommerce",
  label: "Live portfolio project" as const,
  client: "Petshiwu · nationwide pet delivery",
  url: "https://www.petshiwu.com/",
  challenge:
    "Build a production ecommerce platform for nationwide pet delivery — storefront, admin, inventory, and clear NYC same-day options.",
  found: [
    "Need for full catalog + admin operations",
    "Cart and stock validation requirements",
    "Nationwide vs NYC same-day messaging",
    "Category SEO and content growth surfaces",
  ],
  strategy:
    "Ship a full-stack commerce platform with SEO-ready category architecture and honest delivery rules.",
  design:
    "Modern pet retail UX with mega-menu navigation, PDP galleries, and conversion-minded checkout.",
  development:
    "Customer site, admin dashboard, API, inventory, reviews, autoship, and order lifecycle.",
  seoWork: [
    "Pet-type and category IA",
    "Care guides and blog surfaces",
    "National acquisition messaging",
    "Continuous catalog SEO path",
  ],
  technology: [
    "React + TypeScript storefront",
    "Admin analytics dashboard",
    "Node/Express API + MongoDB",
    "CDN image pipeline",
  ],
  beforeAfter: {
    before: "No complete owned Petshiwu ecommerce + admin stack",
    after:
      "Live petshiwu.com · 10,000+ products messaging · nationwide shipping · NYC same-day options",
  },
  results:
    "Production pet ecommerce platform live for national acquisition — no invented ranking claims.",
  quote:
    "Catalog, stock, and orders stay connected across storefront and admin.",
  quoteRole: "ShelfSEO delivery note · Petshiwu",
};

export function getPortfolioProject(slug: string) {
  return portfolioProjects.find((p) => p.slug === slug);
}
