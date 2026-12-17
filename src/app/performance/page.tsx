import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/performance",
  title: "Website performance",
  description:
    "Core Web Vitals, mobile speed, media budgets, and performance checks built into ShelfSEO website delivery.",
});

export default function PerformancePage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Performance</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Fast, responsive sites that support SEO and conversion
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            Performance is part of SEO-first delivery: mobile speed, media budgets, and Core Web
            Vitals checks before launch — then re-scan after fixes.
          </p>
        </div>
      </section>
      <section className="ss-container grid gap-4 py-14 md:grid-cols-3">
        {[
          ["Core Web Vitals", "LCP, CLS, and interaction targets tracked in the project scope."],
          ["Mobile-first delivery", "Primary CTAs and content hierarchy designed for phone users."],
          ["Media discipline", "Image weight, lazy loading, and hero budgets to protect speed."],
        ].map(([title, detail]) => (
          <article key={title} className="ss-card p-6">
            <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
            <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{detail}</p>
          </article>
        ))}
      </section>
      <section className="ss-container pb-16">
        <Link
          href="/websites"
          className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
        >
          Website packages
        </Link>
      </section>
    </MarketingShell>
  );
}
