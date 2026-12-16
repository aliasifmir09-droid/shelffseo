# E-Commerce SEO, GEO & Storefront Code Rules

## 1. Ground-Truth Data Integrity (Zero Hallucination)
- Never hardcode or guess prices, currency, stock availability, shipping rules, return policies, SKUs, GTINs, or review ratings.
- Bind all commercial attributes directly to existing product/catalog objects, database fields, or CMS props.
- Only include schema properties (aggregateRating, review, price, availability) that reflect real, visible content on the page.

## 2. Structured Data (JSON-LD) Standards
- Render `<script type="application/ld+json">` in server-rendered/initial HTML output.
- Single-product pages: Use Product + Offer (name, image, offers.price, priceCurrency, availability, sku, brand, description).
- Product variants: Use ProductGroup with hasVariant rather than duplicate standalone Product blocks.
- Collection/category pages: Use CollectionPage / ItemList and BreadcrumbList (never single-product Merchant Listing schema).

## 3. On-Page SEO & AI Visibility (GEO)
- Ensure one descriptive `<title>`, meta description, canonical tag, and a single `<h1>` aligned with buyer search intent.
- Format key specs, compatibility, dimensions, and shipping/return rules in clean semantic HTML (`<table>`, `<ul>`, `<dl>`).
- Add contextual internal links to parent collections and compatible accessories using descriptive anchor text.

## 4. DataForSEO & Credit Guardrails
- Use Plan mode before executing paid API calls.
- Cap live SERP pulls at top 10 organic results and 10–15 keyword ideas per run.
- Keep diffs minimal and run the project build/typecheck after editing.

## 5. ShelfSEO review hygiene
- Keep Auto-approve OFF unless the human explicitly enables it.
- Propose the smallest patch that fixes the issue (schema, metadata, or internal links).
