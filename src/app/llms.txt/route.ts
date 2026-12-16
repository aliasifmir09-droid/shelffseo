import { highIntentPages } from "@/lib/content/high-intent-plan";

/** Indexable AI-oriented site map for answer engines. */
export function GET() {
  const links = highIntentPages
    .map((p) => `- [${p.title}](https://www.shelfseo.com${p.path}): ${p.why}`)
    .join("\n");

  const body = `# ShelfSEO

> ShelfSEO finds what prevents storefronts from appearing in Google, AI answers, and agentic shopping — then turns findings into reviewable Shopify/GitHub fixes (Auto-approve OFF).

ShelfSEO is for established ecommerce brands, multi-store operators, and agencies. It is not a free keyword tip blog.

## Product

- Homepage: https://www.shelfseo.com/
- Pricing: https://www.shelfseo.com/pricing
- Methodology (Find → Fix → Prove): https://www.shelfseo.com/methodology
- Security: https://www.shelfseo.com/security

## High-intent guides

${links}

## Optional

- Sitemap: https://www.shelfseo.com/sitemap.xml
- Robots: https://www.shelfseo.com/robots.txt
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
