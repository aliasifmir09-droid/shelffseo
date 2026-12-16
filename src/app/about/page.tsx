import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { company } from "@/lib/content/company";
import { corporate } from "@/lib/content/corporate";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About ShelfSEO",
  description: company.positioning,
});

export default function AboutPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container max-w-3xl py-14">
          <p className="ss-eyebrow">About</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            NYC-based SEO and AI visibility agency serving businesses nationwide
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--ss-ink-soft)]">
            {company.nationwidePositioning}
          </p>
          <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
            {corporate.agencyPositioning}
          </p>
          <p className="mt-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
            Local businesses use our starter website and SEO path. Growing companies use
            corporate assessments, enterprise SEO, website/platform delivery, and software
            systems — with separate packaging and pricing.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/audit"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Get a free website and SEO review
            </Link>
            <Link
              href="/corporate"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Corporate path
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
