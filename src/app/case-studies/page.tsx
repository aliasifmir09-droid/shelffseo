import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { caseStudies } from "@/lib/content/case-studies";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/case-studies",
  title: "Case studies — live portfolio projects",
  description:
    "Live ShelfSEO portfolio projects: Stevdan Prints, Petshiwu, Petalswift, and JetAeris — real websites with honest delivery notes.",
});

export default function CaseStudiesPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Proof</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Live portfolio projects
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            These are real sites we built and operate: Stevdan Prints, Petshiwu, Petalswift, and
            JetAeris. Delivery notes describe what shipped — not invented ranking lifts or fake
            customer quotes.
          </p>
        </div>
      </section>
      <section className="ss-container grid gap-4 py-14 md:grid-cols-2">
        {caseStudies.map((study) => (
          <Link
            key={study.slug}
            href={`/case-studies/${study.slug}`}
            className="ss-card block p-6 hover:border-[var(--ss-blue)]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-teal)]">
              {study.label}
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight">{study.title}</h2>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{study.client}</p>
            <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{study.problem}</p>
            <p className="mt-4 text-sm font-semibold text-[var(--ss-blue)]">Read case study →</p>
          </Link>
        ))}
      </section>
    </MarketingShell>
  );
}
