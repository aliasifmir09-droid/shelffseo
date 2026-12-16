import type { Metadata } from "next";
import { IntentGuide } from "@/components/site/intent-guide";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/learn/ai-shopping-agent-readiness",
  title: "AI shopping agent readiness checklist for ecommerce",
  description:
    "How ecommerce brands validate Google, ChatGPT, Perplexity, and shopping-agent readiness — schema, feeds, UCP/ACP, and safe code diffs with Auto-approve OFF.",
});

const faqs = [
  {
    q: "What is AI shopping agent readiness?",
    a: "It is whether product identity, offers, policies, schema, feeds, and discovery manifests are complete enough for search and shopping agents to cite, recommend, and transact without inventing facts.",
  },
  {
    q: "How is this different from an SEO site audit?",
    a: "A classic audit ranks crawl and on-page issues. Agent readiness also checks offer accuracy, feed freshness, hallucination risk, and protocol discovery (UCP/ACP) that determine AI shopping eligibility.",
  },
  {
    q: "Will ShelfSEO change my live theme without approval?",
    a: "No. Auto-approve stays OFF. You review the diff, then deploy to Shopify or GitHub.",
  },
];

export default function AiShoppingAgentReadinessPage() {
  return (
    <IntentGuide
      eyebrow="AI shopping · High-intent guide"
      h1="AI shopping agent readiness checklist for ecommerce brands"
      lede="If shopping agents and AI answers cannot verify your products, they skip you or invent details. This page is for teams protecting live GMV — not hobbyists looking for free SEO tips."
      audience="Established ecommerce brands, Shopify Plus teams, and agencies managing multi-store visibility where AI shopping discovery already affects revenue."
      notFor="People hunting free keyword lists, generic “what is SEO” explainers, or $29 agency packages."
      sections={[
        {
          heading: "Who this is for",
          body: (
            <>
              <p>
                Decision-makers who need a <strong>verified path</strong> from
                diagnosis → reviewable fix → re-scan — with clear ownership for
                SEO, eng, and merchandising.
              </p>
            </>
          ),
        },
        {
          heading: "What “ready” means in practice",
          body: (
            <>
              <p>A storefront is agent-ready when machines can answer:</p>
              <ul>
                <li>What is the product (title, SKU/GTIN, brand)?</li>
                <li>What is the offer (price, currency, availability)?</li>
                <li>Can I trust policies (shipping, returns, identity)?</li>
                <li>Where do I discover capabilities (schema, feeds, UCP/ACP)?</li>
                <li>Can I deep-link into a buyable path without hallucinated fields?</li>
              </ul>
            </>
          ),
        },
        {
          heading: "Technical proof ShelfSEO produces",
          body: (
            <>
              <p>
                ShelfSEO scores readiness with visible sub-scores (product data,
                offers, structured data, feed freshness, trust, transaction
                path) — not a black-box vanity gauge. Findings include crawl
                evidence and, where applicable, a <strong>bound code diff</strong>{" "}
                for Liquid/JSON-LD/theme or GitHub paths.
              </p>
              <p>
                Hallucination guard flags missing price, stock, or policy fields
                so patches never invent payment IDs or return windows.
              </p>
            </>
          ),
        },
        {
          heading: "Objection handling",
          body: (
            <>
              <ul>
                <li>
                  <strong>“We already have a research suite.”</strong> Keep it for
                  research. ShelfSEO is for shipping storefront fixes research suites
                  will not deploy.
                </li>
                <li>
                  <strong>“AI shopping is experimental.”</strong> If competitors
                  already earn citations and rich results, waiting is a revenue
                  decision — not a tech preference.
                </li>
                <li>
                  <strong>“We can’t risk theme changes.”</strong> Auto-approve
                  OFF, human review, rollback path. Paid sprints available when
                  you want ShelfSEO to execute with your team.
                </li>
              </ul>
            </>
          ),
        },
      ]}
      faqs={faqs}
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline:
            "AI shopping agent readiness checklist for ecommerce brands",
          description:
            "Validate schema, feeds, UCP/ACP, and safe diffs for AI shopping discovery.",
          author: { "@type": "Organization", name: "ShelfSEO" },
          publisher: {
            "@type": "Organization",
            name: "ShelfSEO",
            url: "https://www.shelfseo.com",
          },
          mainEntityOfPage:
            "https://www.shelfseo.com/learn/ai-shopping-agent-readiness",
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
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Learn",
              item: "https://www.shelfseo.com/learn",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "AI shopping agent readiness",
              item: "https://www.shelfseo.com/learn/ai-shopping-agent-readiness",
            },
          ],
        },
      ]}
    />
  );
}
