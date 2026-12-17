import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { getNycLanding } from "@/lib/content/nyc-landings";
import { pageMetadata } from "@/lib/seo/site";

const page = getNycLanding("/nyc-website-development")!;

export const metadata: Metadata = pageMetadata({
  path: page.path,
  title: page.title,
  description: page.description,
});

export default function NycLandingPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">NYC · headquarters market</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">{page.headline}</h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">{page.description}</p>
          <p className="mt-3 text-sm font-medium text-[var(--ss-ink)]">
            NYC-based team serving businesses nationwide — with deep focus on New York professional services and growing companies.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={page.ctaHref} className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white">{page.cta}</Link>
            <Link href="/contact#book" className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold">Book an NYC consultation</Link>
            <Link href="/websites/starter" className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold">Start a website project</Link>
          </div>
                  <div className="ss-dev-terminal" aria-hidden>
            <div>
              <span className="ss-dev-prompt">$</span> shelfseo build --seo --ai
              <span className="ss-dev-cursor" />
            </div>
            <div className="ss-dev-muted">→ structure · crawl · measure · ship</div>
          </div>
</div>
      </section>
      <section className="ss-container grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Who this is for</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{page.audience}</p>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">NYC search behavior</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{page.behavior}</p>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Local examples</h2>
          <ul className="mt-5 space-y-2">{page.examples.map((b) => <li key={b} className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3 text-sm text-[var(--ss-ink-soft)]">{b}</li>)}</ul>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">What we deliver</h2>
          <ul className="mt-5 space-y-2">{page.services.map((b) => <li key={b} className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm">{b}</li>)}</ul>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Pricing approach</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{page.pricing}</p>
          <p className="mt-6 text-sm text-[var(--ss-ink-soft)]">
            Traditional agencies design and deliver a website. ShelfSEO audits, designs, builds, optimizes, deploys, measures, and shows what improved.
          </p>
        </div>
        <aside className="ss-card h-fit p-6">
          <h2 className="text-lg font-semibold">Start here</h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">Full lead form for NYC and U.S. prospects.</p>
          <div className="mt-5"><LeadForm path="seo" intent={page.path} submitLabel={page.cta} defaultLocation="New York" defaultState="NY" /></div>
        </aside>
      </section>
    </MarketingShell>
  );
}
