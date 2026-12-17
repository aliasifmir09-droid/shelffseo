import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { caseStudies } from "@/lib/content/case-studies";
import { sampleDashboardExample } from "@/lib/content/proof";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/work",
  title: "Work — live portfolio projects",
  description:
    "Live ShelfSEO portfolio: Stevdan Prints, Petshiwu, Petalswift, and JetAeris, plus a fictional sample reporting demo.",
});

export default function WorkPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Work · live portfolio</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Real projects we built — plus honest reporting demos
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            Petshiwu, Petalswift, JetAeris, and Stevdan Prints are live sites. Delivery notes describe
            what shipped. The sample report remains fictional so prospects can see Detected →
            Verified without mistaking it for client data.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/case-studies"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Browse case studies
            </Link>
            <Link
              href="/sample-report"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              View sample report
            </Link>
          </div>
        </div>
      </section>

      <section className="ss-container py-14">
        <h2 className="text-2xl font-semibold tracking-tight">Live case studies</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {caseStudies.map((study) => (
            <Link
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              className="ss-card flex h-full flex-col p-6 hover:border-[var(--ss-blue)]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-teal)]">
                {study.label}
              </p>
              <h3 className="mt-2 text-lg font-semibold tracking-tight">{study.title}</h3>
              <p className="mt-1 text-sm text-[var(--ss-ink-soft)]">{study.client}</p>
              <p className="mt-4 text-sm text-[var(--ss-ink-soft)]">{study.problem}</p>
              <p className="mt-4 text-sm font-semibold text-[var(--ss-blue)]">Read case study →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="ss-container py-14">
        <article className="ss-card border-[var(--ss-violet)] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-violet)]">
            Fictional reporting demo
          </p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight">
            {sampleDashboardExample.title}
          </h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{sampleDashboardExample.detail}</p>
          <Link
            href="/sample-report"
            className="mt-5 inline-flex rounded-md bg-[var(--ss-navy)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            View sample report
          </Link>
        </article>
        <div className="mt-10">
          <Link
            href="/contact#website-seo-form"
            className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Start a project
          </Link>
        </div>
      </section>
    </MarketingShell>
  );
}
