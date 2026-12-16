import type { Metadata } from "next";
import { IntentGuide } from "@/components/site/intent-guide";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/learn/ucp-acp-feed-validation",
  title: "UCP/ACP feed validation for AI shopping agents",
  description:
    "Validate Universal Commerce Protocol and ACP discovery, feeds, and storefront signals — with reviewable patches and Auto-approve OFF.",
});

const faqs = [
  {
    q: "What are UCP and ACP in shopping agents?",
    a: "They are emerging commerce discovery and capability protocols that help agents find what a merchant can sell and how to interact — alongside classic schema and product feeds.",
  },
  {
    q: "Is UCP required today?",
    a: "Requirements vary by agent and surface. ShelfSEO treats UCP/ACP as readiness signals: validate what you publish, avoid broken manifests, and keep schema/feeds truthful.",
  },
  {
    q: "Can ShelfSEO invent endpoint URLs?",
    a: "No. Missing production base URLs stay as TODOs in patches. We do not fabricate payment handlers or JWKS.",
  },
];

export default function UcpAcpPage() {
  return (
    <IntentGuide
      eyebrow="Agentic commerce · Protocol guide"
      h1="UCP/ACP feed validation for AI shopping agents"
      lede="Shopping agents need discoverable, truthful commerce signals. Broken manifests and stale feeds create silent invisibility — the kind of problem only teams with real catalogs feel."
      audience="Platform engineers, Shopify Plus architects, and agencies shipping agentic commerce readiness for multi-SKU brands."
      notFor="Readers looking for a one-page definition with no implementation ownership."
      sections={[
        {
          heading: "Why this page ranks for high-value buyers",
          body: (
            <p>
              Queries around UCP, ACP, agentic commerce, and feed validation
              attract <strong>builders with budgets</strong>. Broad “AI SEO”
              posts attract tire-kickers. Lead with validation, diffs, and
              safety — not hype.
            </p>
          ),
        },
        {
          heading: "What ShelfSEO validates",
          body: (
            <ul>
              <li>Discovery manifests (e.g. well-known UCP surfaces)</li>
              <li>Feed freshness and missing commercial fields</li>
              <li>Product/Offer schema alignment with feed reality</li>
              <li>Policy/trust signals agents rely on</li>
              <li>Reviewable create/update patches with Auto-approve OFF</li>
            </ul>
          ),
        },
        {
          heading: "CTA that qualifies",
          body: (
            <p>
              Primary: analyze your storefront. Secondary: pricing / agency
              workflow. Avoid “start free forever” as the only message — high-value
              buyers expect paid execution options.
            </p>
          ),
        },
      ]}
      faqs={faqs}
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: "UCP/ACP feed validation for AI shopping agents",
          author: { "@type": "Organization", name: "ShelfSEO" },
          publisher: {
            "@type": "Organization",
            name: "ShelfSEO",
            url: "https://www.shelfseo.com",
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ]}
    />
  );
}
