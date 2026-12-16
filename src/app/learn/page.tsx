import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/site/marketing-page";
import { highIntentPages } from "@/lib/content/high-intent-plan";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/learn",
  title: "Guides for ecommerce Google & AI shopping visibility",
  description:
    "High-intent ShelfSEO guides: AI shopping agent readiness, product schema, UCP/ACP feeds, and execution workflows for brands and agencies.",
});

export default function LearnHubPage() {
  return (
    <MarketingPage
      eyebrow="Learn"
      title="Technical guides for teams with real storefronts"
      description="Built for ecommerce brands, multi-store operators, and agencies — not freebie SEO tip hunters. Every guide ends in a scan, page audit, or reviewable fix."
      primaryCta={{ href: "/", label: "Analyze your storefront" }}
    >
      <ol className="space-y-3">
        {highIntentPages.map((page) => (
          <li key={page.path}>
            <Link
              href={page.path}
              className="block rounded-xl border border-[var(--ss-border)] bg-white p-4 transition hover:border-[var(--ss-brand)]"
            >
              <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--ss-brand)]">
                #{page.rank} · {page.dealValue} deal value · {page.intent}
              </p>
              <p className="mt-1 text-base font-semibold text-[var(--ss-ink)]">
                {page.title}
              </p>
              <p className="mt-1 text-sm text-[var(--ss-slate)]">{page.why}</p>
            </Link>
          </li>
        ))}
      </ol>
    </MarketingPage>
  );
}
