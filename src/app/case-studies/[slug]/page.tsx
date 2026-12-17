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

  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">{study.label}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            {study.title}
          </h1>
          <p className="mt-4 text-sm font-medium text-[var(--ss-ink-soft)]">{study.client}</p>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            {study.platform} · {study.launchStatus}
          </p>
          <a
            href={study.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex text-sm font-semibold text-[var(--ss-blue)]"
          >
            Visit live site →
          </a>
        </div>
      </section>
      <section className="ss-container max-w-3xl space-y-8 py-14">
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
          <h2 className="text-xl font-semibold tracking-tight">Problem</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">{study.problem}</p>
        </div>
        <div>
          <h2 className="text-xl font-semibold tracking-tight">What we audited</h2>
          <ul className="mt-3 space-y-2 text-sm text-[var(--ss-ink-soft)]">
            {study.audited.map((item) => (
              <li key={item} className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold tracking-tight">What we changed</h2>
          <ul className="mt-3 space-y-2 text-sm text-[var(--ss-ink-soft)]">
            {study.changed.map((item) => (
              <li key={item} className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Timeline</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{study.timeline}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-5">
            <h3 className="text-sm font-semibold">Before</h3>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{study.before}</p>
          </div>
          <div className="rounded-xl border border-[var(--ss-teal)] bg-white p-5">
            <h3 className="text-sm font-semibold text-[var(--ss-teal)]">After</h3>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{study.after}</p>
          </div>
        </div>
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Delivery evidence</h2>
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
        <blockquote className="ss-card border-[var(--ss-blue)] p-6">
          <p className="text-base text-[var(--ss-ink)]">“{study.quote}”</p>
          <footer className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ss-ink-soft)]">
            {study.quoteRole}
          </footer>
        </blockquote>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/audit"
            className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Analyze my website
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
