import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { caseStudies, getCaseStudy } from "@/lib/content/case-studies";
import { pageMetadata } from "@/lib/seo/site";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return pageMetadata({
    path: `/case-studies/${study.slug}`,
    title: study.title,
    description: study.problem,
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const journey = [
    { step: "01 Baseline", title: "Before", body: study.before },
    { step: "02 Problem", title: "Business problem", body: study.problem },
    { step: "03 Work", title: "What we changed", body: study.changed.join(" · ") },
    { step: "04 Timeline", title: "Delivery window", body: study.timeline },
    { step: "05 Result", title: "After", body: study.after },
  ];

  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
          <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
            <span className="ss-dual-pill ss-dual-pill-seo">Proof</span>
            <span className="font-mono text-[10px] text-white/35">×</span>
            <span className="ss-dual-pill ss-dual-pill-ai">Detected → Verified</span>
          </div>
          <p className="ss-eyebrow">{study.label}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            {study.title}
          </h1>
          <p className="mt-4 text-sm font-medium text-[var(--ss-ink-soft)]">{study.client}</p>
          <p className="mt-2 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
            {study.platform} · {study.launchStatus}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={study.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ss-near-black)]"
            >
              Visit live site
            </a>
            <Link
              href="/contact?intent=seo-opportunity#request-call"
              className="rounded-md border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Request a call-back
            </Link>
          </div>
        </div>
      </section>

      <section className="ss-container max-w-3xl space-y-10 py-14">
        <div>
          <p className="ss-eyebrow">Detected → Verified journey</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            What changed for the business
          </h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            Honest delivery evidence only — no invented ranking or revenue lifts.
          </p>
          <ol className="mt-6 space-y-3">
            {journey.map((item) => (
              <li
                key={item.step}
                className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-4"
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ss-blue)]">
                  {item.step}
                </p>
                <h3 className="mt-1 text-sm font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ss-ink-soft)]">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
            <h2 className="text-sm font-semibold tracking-tight">Scope</h2>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{study.scope}</p>
          </div>
          <div className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
            <h2 className="text-sm font-semibold tracking-tight">ShelfSEO role</h2>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{study.teamRole}</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight">What we audited</h2>
          <ul className="mt-3 space-y-2 text-sm text-[var(--ss-ink-soft)]">
            {study.audited.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight">Verified evidence</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{study.results}</p>
          <ul className="mt-4 space-y-2 text-sm text-[var(--ss-ink-soft)]">
            {study.evidence.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-[var(--ss-teal)]/30 bg-white px-4 py-3"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-[var(--ss-ink-soft)]">
            {study.evidenceNote}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-5">
          <h2 className="text-sm font-semibold tracking-tight">Next growth opportunity</h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            Continue with SEO expansion, conversion improvements, or product work after the live
            foundation is verified — scoped to the business goal, not vanity metrics.
          </p>
        </div>

        <blockquote className="ss-card border-[var(--ss-blue)] p-6">
          <p className="text-base text-[var(--ss-ink)]">“{study.quote}”</p>
          <footer className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ss-ink-soft)]">
            {study.quoteRole}
          </footer>
        </blockquote>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact?intent=seo-opportunity#request-call"
            className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Call me about a similar project
          </Link>
          <Link
            href="/free-seo-checker"
            className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
          >
            Free SEO checker
          </Link>
          <Link
            href="/case-studies"
            className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
          >
            All case studies
          </Link>
        </div>
      </section>
    </MarketingShell>
  );
}
