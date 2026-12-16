import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/site/marketing-page";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/methodology",
  title: "Find → Fix → Prove methodology",
  description:
    "How ShelfSEO measures readiness, turns findings into reviewable diffs, and re-scans to prove shipped fixes.",
});

export default function MethodologyPage() {
  return (
    <MarketingPage
      eyebrow="Methodology"
      title="Find → Fix → Prove"
      description="A memorable operating loop for commerce teams: diagnose Google and AI visibility gaps, ship approved fixes, then measure what changed."
      primaryCta={{ href: "/free-url-test", label: "Run a free URL test" }}
    >
      <ol className="space-y-4">
        {[
          {
            step: "1 · Find",
            body: "URL and storefront checks cover technical SEO, schema, content clarity, AI citation readiness, and agentic commerce signals (UCP/ACP). The free readiness score summarizes open blockers — it is not a vanity gauge.",
          },
          {
            step: "2 · Fix",
            body: "Each issue unlocks plain-English steps for store owners and reviewable code diffs for builders. Auto-approve stays OFF until a human approves deploy to Shopify or GitHub.",
          },
          {
            step: "3 · Prove",
            body: "Re-scan after changes. Track rankings, AI mentions, and agent readiness over time so teams connect shipped diffs to traffic and revenue — not charts alone.",
          },
        ].map((item) => (
          <li
            key={item.step}
            className="rounded-2xl border border-[#E8EAF2] bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.03)]"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#008CA3]">
              {item.step}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5B73]">
              {item.body}
            </p>
          </li>
        ))}
      </ol>
      <p className="text-sm text-[#6B7C94]">
        Synthetic demos on{" "}
        <Link href="/projects" className="font-semibold text-[#008CA3]">
          /projects
        </Link>{" "}
        are labeled sample data and are noindex for search.
      </p>
    </MarketingPage>
  );
}
