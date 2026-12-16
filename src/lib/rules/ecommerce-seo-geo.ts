export const groundTruthRules = [
  {
    id: "zero-hallucination",
    title: "Zero hallucination",
    body: "Prices, SKUs, inventory, shipping, and reviews bind only to storefront props or DB fields. Missing data becomes a TODO — never a made-up number.",
  },
  {
    id: "json-ld",
    title: "Structured data",
    body: "Product + Offer + AggregateRating in JSON-LD, every field mapped to a named prop. No AggregateRating without both ratingValue and reviewCount.",
  },
  {
    id: "metadata",
    title: "Metadata",
    body: "Titles pair the primary commercial keyword with the real product and brand name. H1 stays the product name from props.",
  },
  {
    id: "internal-links",
    title: "Internal links",
    body: "Link only to collections and products that already exist in categoryPath or relatedSlugs.",
  },
  {
    id: "geo",
    title: "GEO / AI visibility",
    body: "Optimize for citation-worthiness with clear specs and schema. Never invent awards or certifications.",
  },
] as const;
