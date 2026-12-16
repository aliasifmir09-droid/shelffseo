import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { flagshipCaseStudy } from "@/lib/content/portfolio";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: `/case-studies/${flagshipCaseStudy.slug}`,
  title: "Sample case study · local growth website",
  description: flagshipCaseStudy.challenge,
});

export default function FlagshipCaseStudyPage() {
  const study = flagshipCaseStudy;
  if (!study) notFound();

  const sections = [
    ["Client", study.client],
    ["Challenge", study.challenge],
    ["What we found", study.found.map((f) => `• ${f}`).join("\n")],
    ["Strategy", study.strategy],
    ["Design", study.design],
    ["Development", study.development],
    ["SEO work", study.seoWork.map((f) => `• ${f}`).join("\n")],
    ["Technology", study.technology.map((f) => `• ${f}`).join("\n")],
    ["Before", study.beforeAfter.before],
    ["After", study.beforeAfter.after],
    ["Results", study.results],
  ] as const;

  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">{study.label}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            SEO-first website rebuild with verified fixes
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">{study.challenge}</p>
        </div>
      </section>
      <section className="ss-container max-w-3xl space-y-8 py-14">
        {sections.map(([title, body]) => (
          <div key={title}>
            <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[var(--ss-ink-soft)]">
              {body}
            </p>
          </div>
        ))}
        <blockquote className="ss-card border-[var(--ss-teal)] p-6">
          <p className="text-base text-[var(--ss-ink)]">“{study.quote}”</p>
          <footer className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ss-ink-soft)]">
            {study.quoteRole}
          </footer>
        </blockquote>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/websites"
            className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Explore website packages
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
