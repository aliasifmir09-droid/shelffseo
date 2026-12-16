import type { Metadata } from "next";
import { IntentGuide } from "@/components/site/intent-guide";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/learn/product-schema-rich-results",
  title: "Fix product schema for Google rich results & AI shopping",
  description:
    "Playbook to fix Product and Offer JSON-LD on ecommerce PDPs — evidence, safe diffs, Auto-approve OFF, and re-scan proof.",
});

const faqs = [
  {
    q: "Which Product schema fields matter most for shopping?",
    a: "Name, image, and Offer fields for price, priceCurrency, and availability are the minimum for rich-result and agent eligibility. AggregateRating and GTIN help when true.",
  },
  {
    q: "Can ShelfSEO invent prices in JSON-LD?",
    a: "No. Diffs bind to existing storefront props. Missing fields become TODOs — never fabricated offers.",
  },
  {
    q: "Do I need a developer?",
    a: "Merchants can review plain-English findings. Deploying theme/Liquid or GitHub diffs needs someone who can approve a PR or Shopify change. Paid fix sprints cover execution.",
  },
];

export default function ProductSchemaPage() {
  return (
    <IntentGuide
      eyebrow="Schema · Fix playbook"
      h1="Fix product schema for Google rich results and AI shopping"
      lede="Incomplete Product/Offer markup is one of the highest-ROI storefront fixes: competitors with complete offers win rich results and agent citations while your PDPs stay invisible."
      audience="Technical SEO, storefront engineers, and brand leads who can approve theme or GitHub changes on a live catalog."
      notFor="Anyone looking for a free schema generator with no ownership of production risk."
      sections={[
        {
          heading: "The commercial problem",
          body: (
            <>
              <p>
                When PDPs lack <code>Offer.price</code>,{" "}
                <code>availability</code>, or coherent Product JSON-LD, Google
                Shopping eligibility and AI shopping answers degrade. This is a{" "}
                <strong>revenue protection</strong> issue, not a checkbox audit
                item.
              </p>
            </>
          ),
        },
        {
          heading: "How ShelfSEO approaches the fix",
          body: (
            <ol>
              <li>Crawl PDPs and collect evidence (missing fields, conflicts).</li>
              <li>Score page health and queue affected URL counts.</li>
              <li>
                Generate a reviewable Liquid/JSON-LD or framework diff bound to
                live product props.
              </li>
              <li>Human approve (Auto-approve OFF) → deploy → re-scan.</li>
            </ol>
          ),
        },
        {
          heading: "Copy angles that filter tire-kickers",
          body: (
            <ul>
              <li>
                Lead with <strong>affected URL counts and competitor rich-result
                evidence</strong>, not “learn schema.org.”
              </li>
              <li>
                State <strong>Auto-approve OFF</strong> and rollback in the first
                screen — serious buyers ask about production safety first.
              </li>
              <li>
                Price the outcome as paid plans / fix sprints after a free scan
                that already shows findings.
              </li>
            </ul>
          ),
        },
        {
          heading: "Objection handling",
          body: (
            <ul>
              <li>
                <strong>“Our app already injects schema.”</strong> Conflicting
                JSON-LD is common. ShelfSEO flags clashes and proposes a single
                coherent Offer.
              </li>
              <li>
                <strong>“We’ll write it manually.”</strong> Fine for 5 PDPs. At
                500+ SKUs you need a templatized diff and re-scan loop.
              </li>
            </ul>
          ),
        },
      ]}
      faqs={faqs}
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Fix product schema for Google rich results and AI shopping",
          description:
            "Crawl evidence, reviewable JSON-LD diffs, human approval, re-scan.",
          step: [
            {
              "@type": "HowToStep",
              name: "Crawl PDPs for Offer gaps",
            },
            {
              "@type": "HowToStep",
              name: "Generate bound Product/Offer JSON-LD diff",
            },
            {
              "@type": "HowToStep",
              name: "Approve with Auto-approve OFF and re-scan",
            },
          ],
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
