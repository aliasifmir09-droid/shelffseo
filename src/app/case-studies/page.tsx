import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { caseStudies } from "@/lib/content/case-studies";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/case-studies",
  title: "Case studies",
  description:
    "Sample-labeled ShelfSEO case studies for website, SEO Fix Sprint, and local-to-nationwide growth projects.",
});

export default function CaseStudiesPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Case studies · sample-labeled</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Proof structure ready for real clients
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            Each study follows Client → Problem → Audited → Changed → Timeline → Before/After →
            Results → Quote. Replace Sample labels when customers approve publication.
          </p>
        </div>
      </section>
      <section className="ss-container grid gap-4 py-14 lg:grid-cols-3">
        {caseStudies.map((study) => (
          <Link
            key={study.slug}
            href={`/case-studies/${study.slug}`}
            className="ss-card block p-6 hover:border-[var(--ss-blue)]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-teal)]">
              {study.label}
            </p>
            <h2 className="mt-2 text-lg font-semibold tracking-tight">{study.title}</h2>
            <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{study.client}</p>
            <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{study.problem}</p>
          </Link>
        ))}
      </section>
    </MarketingShell>
  );
}
