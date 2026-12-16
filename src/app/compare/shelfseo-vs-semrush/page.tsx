import type { Metadata } from "next";
import { IntentGuide } from "@/components/site/intent-guide";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/compare/shelfseo-vs-semrush",
  title: "ShelfSEO vs Semrush for ecommerce execution",
  description:
    "Honest comparison: Semrush for research breadth; ShelfSEO for storefront AI shopping readiness, schema/feed fixes, and reviewable code diffs with Auto-approve OFF.",
});

const faqs = [
  {
    q: "Should I replace Semrush with ShelfSEO?",
    a: "Usually no. Keep Semrush (or Ahrefs) for keyword and competitive research. Add ShelfSEO when you need storefront execution: schema/feeds, agent readiness, and approved diffs.",
  },
  {
    q: "Who should buy ShelfSEO instead of more Semrush seats?",
    a: "Ecommerce teams and agencies that already know the issues and need a safe path to ship fixes across PDPs and feeds — especially AI shopping readiness.",
  },
];

export default function VsSemrushPage() {
  return (
    <IntentGuide
      eyebrow="Compare · Bottom-funnel"
      h1="ShelfSEO vs Semrush for ecommerce brands that need fixes shipped"
      lede="Semrush is a research powerhouse. ShelfSEO is an execution layer for Google and AI shopping visibility — diagnose blockers, review diffs, deploy with Auto-approve OFF, re-scan."
      audience="SEO leads and ecommerce operators evaluating whether another research seat solves the problem — or whether they need storefront execution."
      notFor="Buyers only shopping for the cheapest keyword tool trial."
      sections={[
        {
          heading: "Side-by-side (honest)",
          body: (
            <ul>
              <li>
                <strong>Semrush:</strong> unmatched database breadth, projects,
                rank tracking, content and backlink research.
              </li>
              <li>
                <strong>ShelfSEO:</strong> page audit → evidence → Shopify/GitHub
                diffs → approval → re-scan; AI shopping / UCP-ACP readiness;
                hallucination guard on product facts.
              </li>
              <li>
                <strong>Overlap:</strong> both surface technical issues. Semrush
                reports; ShelfSEO is built to ship the fix safely.
              </li>
            </ul>
          ),
        },
        {
          heading: "When ShelfSEO wins the deal",
          body: (
            <p>
              When the buying committee asks “who will change the theme/JSON-LD
              without breaking checkout?” — not “who has more keywords in the
              index.”
            </p>
          ),
        },
        {
          heading: "CTA",
          body: (
            <p>
              Analyze your storefront for free findings. Paid plans unlock
              Autopilot, ongoing monitoring, and multi-store agency workflows.
            </p>
          ),
        },
      ]}
      faqs={faqs}
      primaryCta={{ href: "/", label: "Analyze your storefront" }}
      secondaryCta={{ href: "/pricing", label: "Compare plans" }}
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "ShelfSEO vs Semrush for ecommerce execution",
          description:
            "Research suite vs storefront execution with reviewable diffs.",
          url: "https://www.shelfseo.com/compare/shelfseo-vs-semrush",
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
