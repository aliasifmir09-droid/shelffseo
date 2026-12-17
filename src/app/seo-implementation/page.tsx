import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/seo-implementation",
  title: "SEO implementation",
  description:
    "ShelfSEO connects crawlability, metadata, schema, internal links, Core Web Vitals, approvals, deployment, and re-scan verification.",
});

export default function SeoImplementationPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">SEO implementation</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            From findings to deployed, verified fixes
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            We do not only design your website. We connect the website to search visibility,
            customer conversion, implementation, and measurable improvement.
          </p>
        </div>
      </section>
      <section className="ss-container py-14">
        <ol className="grid gap-3 md:grid-cols-2">
          {[
            "Crawlability and indexation",
            "Metadata and heading systems",
            "Schema generation and validation",
            "Internal linking",
            "Core Web Vitals",
            "Diff review and approval",
            "Deployment connectors",
            "Re-scan and before/after reporting",
          ].map((item, i) => (
            <li
              key={item}
              className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm"
            >
              <span className="font-semibold text-[var(--ss-blue)]">{i + 1}.</span> {item}
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/seo-fix-sprint"
            className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            SEO Fix Sprint
          </Link>
          <Link
            href="/sample-report"
            className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
          >
            Sample dashboard
          </Link>
        </div>
      </section>
    </MarketingShell>
  );
}
