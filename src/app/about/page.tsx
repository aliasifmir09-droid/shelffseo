import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { company } from "@/lib/content/company";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About ShelfSEO",
  description: company.positioning,
});

export default function AboutPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container max-w-3xl py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">About</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            {company.positioning}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--ss-ink-soft)]">
            {company.nationwidePositioning}
          </p>
          <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
            {company.tagline}
          </p>
          <p className="mt-4 text-base font-medium leading-relaxed text-[var(--ss-ink)]">
            {company.differentiation}
          </p>
          <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
            {company.footerMessage}
          </p>
          <p className="mt-4 text-sm font-medium text-[var(--ss-ink)]">
            HQ: 37-68 74th St, Jackson Heights, NY 11372 · Nationwide delivery.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
            Local businesses use our starter website and SEO path. Nationwide brands use
            national SEO programs. Corporate teams use enterprise assessments, platforms, and
            software systems — with separate packaging and pricing.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/company"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Content system index
            </Link>
            <Link
              href="/audit"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Analyze my website
            </Link>
            <Link
              href="/start-project"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Start a project
            </Link>
          </div>
          <p className="mt-6 text-sm text-[var(--ss-ink-soft)]">
            Contact:{" "}
            <a className="font-medium text-[var(--ss-ink)]" href={`mailto:${company.email}`}>
              {company.email}
            </a>{" "}
            · {company.location}
          </p>
        </div>
      </section>
    </MarketingShell>
  );
}
