import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { capabilityDeckSections, corporate } from "@/lib/content/corporate";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/capability-deck",
  title: "Corporate capability deck",
  description:
    "ShelfSEO corporate capability overview for enterprise SEO, websites, software, security, delivery, and support.",
});

export default function CapabilityDeckPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Capability deck</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight">
            ShelfSEO corporate capabilities
          </h1>
          <p className="mt-4 max-w-2xl text-[var(--ss-ink-soft)]">
            A forwardable overview for stakeholders evaluating ShelfSEO for enterprise SEO,
            corporate websites, and software systems.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact?intent=corporate-assessment"
              className="rounded-md bg-[var(--ss-navy)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              {corporate.cta.label}
            </Link>
            <Link
              href="/corporate"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Corporate overview
            </Link>
          </div>
        </div>
      </section>
      <section className="ss-container py-14">
        <ol className="space-y-4">
          {capabilityDeckSections.map((section, i) => (
            <li key={section.title} className="ss-card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-blue)]">
                {i + 1}. {section.title}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                {section.body}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </MarketingShell>
  );
}
