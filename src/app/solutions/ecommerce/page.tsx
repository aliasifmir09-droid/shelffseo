import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/site/marketing-page";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/solutions/ecommerce",
  title: "Ecommerce & Shopify visibility",
  description:
    "ShelfSEO for ecommerce — PDP SEO, AI shopping feeds, Merchant readiness, Shopify diffs.",
});

export default function EcommerceSolutionPage() {
  return (
    <MarketingPage
      eyebrow="Solutions · Ecommerce"
      title="Built for storefronts that need AI shopping readiness"
      description="Research suites help you research. ShelfSEO audits UCP/ACP feeds, rewrites constraint titles, generates /llms.txt, and pushes Shopify/GitHub patches with Auto-approve OFF."
      primaryCta={{ href: "/tools/agentic-feed-validator", label: "Run agentic feed audit" }}
    >
      <ol className="space-y-4">
        {[
          {
            t: "Find what blocks Google + AI shoppers",
            d: "Free URL test + Agent Readiness on any PDP or collection.",
            href: "/free-url-test?scan=1",
          },
          {
            t: "Fix the feed, not just the copy",
            d: "Material, measurements, shipping, returns — ChatGPT Merchant / Perplexity Buy / Shopify Agentic.",
            href: "/tools#agentic",
          },
          {
            t: "Ship with one click",
            d: "Metafield and theme diffs, or GitHub PRs — human approve before live.",
            href: "/tools/diff-pusher",
          },
        ].map((step, i) => (
          <li
            key={step.t}
            className="rounded-xl border border-[#D7E0EE] bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.04)]"
          >
            <p className="font-mono text-[11px] text-[#008CA3]">0{i + 1}</p>
            <h2 className="mt-1 font-semibold text-[#0B1220]">{step.t}</h2>
            <p className="mt-1 text-sm text-[#4A5B73]">{step.d}</p>
            <Link
              href={step.href}
              className="mt-2 inline-block text-sm font-semibold text-[#008CA3]"
            >
              Open →
            </Link>
          </li>
        ))}
      </ol>
    </MarketingPage>
  );
}
