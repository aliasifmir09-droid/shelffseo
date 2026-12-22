import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { getLanding } from "@/lib/content/national-landings";
import { pageMetadata } from "@/lib/seo/site";

const page = getLanding("/mobile-app-development")!;

export const metadata: Metadata = pageMetadata({
  path: page.path,
  title: page.title,
  description:
    "ShelfSEO builds iPhone and Android apps for U.S. businesses from New York. App projects start at $8,000.",
});

export default function NationalLandingPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Nationwide U.S. · NYC headquarters</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">{page.headline}</h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">{page.description}</p>
          <p className="mt-3 text-sm font-medium text-[var(--ss-ink-soft)]">NYC-based team serving businesses nationwide.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={page.ctaHref} className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white">{page.ctaLabel}</Link>
            <Link href="/mobile-apps" className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold">View app packages from $8,000</Link>
            <Link href="/contact#request-call" className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold">Contact form</Link>
          </div>
        </div>
      </section>
      <section className="ss-container grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Service details</h2>
          <ul className="mt-5 space-y-2">{page.serviceDetails.map((b) => <li key={b} className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm">{b}</li>)}</ul>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Local examples and patterns</h2>
          <ul className="mt-5 space-y-2">{page.examples.map((b) => <li key={b} className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3 text-sm text-[var(--ss-ink-soft)]">{b}</li>)}</ul>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Search behavior and market context</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">{page.localContext}</p>
          <p className="mt-4 text-sm">
            <Link href="/nyc-app-development" className="font-medium text-[var(--ss-blue)]">
              NYC app developer
            </Link>
            {" · "}
            <Link href="/hire-app-developer" className="font-medium text-[var(--ss-blue)]">
              Hire an app developer
            </Link>
            {" · "}
            <Link href="/mobile-apps" className="font-medium text-[var(--ss-blue)]">
              App packages
            </Link>
            {" · "}
            <Link href="/websites" className="font-medium text-[var(--ss-blue)]">
              Website developer
            </Link>
          </p>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Pricing</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{page.pricing}</p>
        </div>
        <aside className="ss-card h-fit p-6">
          <h2 className="text-lg font-semibold">Start here</h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">Full lead form. No manual email required.</p>
          <div className="mt-5"><LeadForm path={page.formPath} intent={page.path} submitLabel={page.ctaLabel} /></div>
        </aside>
      </section>
    </MarketingShell>
  );
}
