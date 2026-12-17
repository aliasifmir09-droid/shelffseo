import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { technologyStack } from "@/lib/content/technology";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/technology",
  title: "Technology and security",
  description:
    "How ShelfSEO crawls, diagnoses, prioritizes, approves, deploys, re-scans, and reports — focused on shipping fixes, not claiming global index scale.",
});

export default function TechnologyPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Technology · security · honesty</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Infrastructure for implementation — not invented data scale
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            {technologyStack.positioning}
          </p>
          <p className="mt-4 max-w-2xl text-sm font-medium text-[var(--ss-ink)]">
            {technologyStack.honesty}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/integrations"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              View integrations
            </Link>
            <Link
              href="/security"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Security policy
            </Link>
          </div>
        </div>
      </section>

      <section className="ss-container py-14">
        <h2 className="text-2xl font-semibold tracking-tight">Core workflow</h2>
        <ol className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {technologyStack.workflow.map((step, i) => (
            <li
              key={step}
              className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm"
            >
              <span className="font-semibold text-[var(--ss-blue)]">{i + 1}.</span> {step}
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container py-14">
          <h2 className="text-2xl font-semibold tracking-tight">Public technology systems</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {technologyStack.systems.map((system) => (
              <article key={system.name} className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold tracking-tight">{system.name}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-wide text-[var(--ss-teal)]">
                    {system.status}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{system.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ss-container py-14">
        <h2 className="text-2xl font-semibold tracking-tight">Build phases</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {technologyStack.phases.map((phase) => (
            <article key={phase.name} className="ss-card p-6">
              <h3 className="text-lg font-semibold tracking-tight">{phase.name}</h3>
              <ul className="mt-4 space-y-1 text-sm text-[var(--ss-ink-soft)]">
                {phase.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/contact#corporate-form"
            className="rounded-md bg-[var(--ss-navy)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Request a corporate growth assessment
          </Link>
          <Link
            href="/sample-report"
            className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
          >
            View sample report
          </Link>
        </div>
      </section>
    </MarketingShell>
  );
}
