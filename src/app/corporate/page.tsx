import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { caseStudies, corporate } from "@/lib/content/corporate";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/corporate",
  title: "Corporate & enterprise digital growth",
  description: corporate.supporting,
});

export default function CorporatePage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Corporate · Enterprise</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            {corporate.headline}
          </h1>
          <p className="mt-4 text-lg font-medium text-[var(--ss-navy)]">
            {corporate.positioning}
          </p>
          <p className="mt-4 max-w-2xl text-base text-[var(--ss-ink-soft)]">
            {corporate.supporting}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={corporate.cta.href}
              className="rounded-md bg-[var(--ss-navy)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              {corporate.cta.label}
            </Link>
            <Link
              href="/capability-deck"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              View capability deck
            </Link>
          </div>
        </div>
      </section>

      <section className="ss-container py-14">
        <h2 className="text-2xl font-semibold tracking-tight">Corporate services</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {corporate.services.map((service) => (
            <Link
              key={service.name}
              href={service.href}
              className="ss-card block p-5 hover:border-[var(--ss-blue)]"
            >
              <h3 className="font-semibold tracking-tight">{service.name}</h3>
              <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{service.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--ss-border)] bg-white">
        <div className="ss-container grid gap-10 py-14 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Corporate Digital Opportunity Assessment
            </h2>
            <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
              {corporate.assessment.price} · {corporate.assessment.timeline}
            </p>
            <ul className="mt-5 space-y-2 text-sm text-[var(--ss-ink-soft)]">
              {corporate.assessment.includes.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-[var(--ss-ink)]">
              Common next steps: {corporate.assessment.leadsTo.join(" · ")}
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              What corporate buyers ask
            </h2>
            <ul className="mt-5 space-y-2 text-sm text-[var(--ss-ink-soft)]">
              {corporate.buyerQuestions.map((q) => (
                <li key={q} className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3">
                  {q}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="ss-container py-14">
        <h2 className="text-2xl font-semibold tracking-tight">Corporate engagement ranges</h2>
        <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
          Serious ranges help filter fit. Final pricing depends on scope. The $1,000 Website
          Starter is a separate local-business offer and is not the enterprise entry point.
        </p>
        <div className="mt-6 overflow-x-auto rounded-xl border border-[var(--ss-border)] bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[var(--ss-bg)] text-xs uppercase tracking-wide text-[var(--ss-ink-soft)]">
              <tr>
                <th className="px-4 py-3">Corporate service</th>
                <th className="px-4 py-3">Starting range</th>
              </tr>
            </thead>
            <tbody>
              {corporate.pricing.map((row) => (
                <tr key={row.service} className="border-t border-[var(--ss-border)]">
                  <td className="px-4 py-3 font-medium">{row.service}</td>
                  <td className="px-4 py-3 text-[var(--ss-ink-soft)]">{row.range}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-y border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container py-14">
          <h2 className="text-2xl font-semibold tracking-tight">Illustrative sample projects</h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            Labeled illustrative samples — not actual customer results.
          </p>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <article key={study.industry} className="ss-card p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-700">
                  Illustrative sample project
                </p>
                <h3 className="mt-2 font-semibold tracking-tight">{study.industry}</h3>
                <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{study.problem}</p>
                <p className="mt-3 text-sm">
                  <span className="font-medium">Scope:</span> {study.scope}
                </p>
                <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{study.result}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ss-container grid gap-10 py-14 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Industries we target</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {corporate.industries.map((item) => (
              <li
                key={item}
                className="rounded-full border border-[var(--ss-border)] bg-white px-3 py-1 text-sm"
              >
                {item}
              </li>
            ))}
          </ul>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight">Trust & process</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["/security", "Security overview"],
              ["/capability-deck", "Capability deck"],
              ["/sla", "Service-level agreement"],
              ["/support-policy", "Support policy"],
              ["/service-agreement", "Service agreement"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="font-medium text-[var(--ss-blue)]">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-[var(--ss-ink-soft)]">
            Security controls and compliance requirements are reviewed during project discovery.
          </p>
        </div>
        <div className="ss-card p-6">
          <h2 className="text-lg font-semibold">{corporate.cta.label}</h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            Do not use the local $1,000 website funnel for corporate outreach. Start with an
            assessment and executive roadmap.
          </p>
          <div className="mt-5">
            <LeadForm
              intent="corporate-assessment"
              submitLabel="Request a corporate growth assessment"
              compact
            />
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
