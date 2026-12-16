import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import {
  sampleCaseStudies,
  sampleDashboardExample,
  sampleTestimonials,
} from "@/lib/content/proof";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/work",
  title: "Work and sample proof",
  description:
    "Sample-labeled case studies, testimonials, and dashboard examples. Real customer proof is added only with permission.",
});

export default function WorkPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Work · sample-labeled</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Proof that shows the work — not invented logos or awards
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            Until real customer permission is available, every example below is clearly labeled
            Sample. Competitors show charts; ShelfSEO shows detected issues, approved fixes,
            deployments, and verified results.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/audit"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Analyze my website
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
        <h2 className="text-2xl font-semibold tracking-tight">Sample case studies</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {sampleCaseStudies.map((study) => (
            <article key={study.id} className="ss-card flex h-full flex-col p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-teal)]">
                {study.type}
              </p>
              <h3 className="mt-2 text-lg font-semibold tracking-tight">{study.title}</h3>
              <p className="mt-1 text-sm text-[var(--ss-ink-soft)]">{study.industry}</p>
              <p className="mt-4 text-sm text-[var(--ss-ink-soft)]">
                <span className="font-semibold text-[var(--ss-ink)]">Challenge:</span>{" "}
                {study.challenge}
              </p>
              <ul className="mt-3 space-y-1 text-sm text-[var(--ss-ink-soft)]">
                {study.work.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-[var(--ss-ink-soft)]">{study.result}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container py-14">
          <h2 className="text-2xl font-semibold tracking-tight">Sample testimonials</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {sampleTestimonials.map((item) => (
              <blockquote key={item.role} className="ss-card p-6">
                <p className="text-sm leading-relaxed text-[var(--ss-ink)]">“{item.quote}”</p>
                <footer className="mt-4 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ss-ink-soft)]">
                  {item.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="ss-container py-14">
        <article className="ss-card border-[var(--ss-violet)] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-violet)]">
            Dashboard reporting example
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
