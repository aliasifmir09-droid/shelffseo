import type { Metadata } from "next";
import Link from "next/link";
import { HeroDashboard } from "@/components/marketing/hero-dashboard";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { DualPathsSection } from "@/components/marketing/dual-paths-section";
import { WebsiteStarterSection } from "@/components/marketing/website-starter-section";
import { company } from "@/lib/content/company";
import { caseStudies } from "@/lib/content/case-studies";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "Websites, SEO, and apps for U.S. businesses",
  description: company.positioning,
});

export default function HomePage() {
  return (
    <MarketingShell>
      <section className="relative overflow-hidden border-b border-[var(--ss-border)] bg-white">
        <div className="ss-grid-fade pointer-events-none absolute inset-0 opacity-70" />
        <div className="ss-container relative grid gap-8 py-10 sm:gap-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
          <div>
            <p className="ss-eyebrow">Serving businesses across the United States</p>
            <h1 className="mt-3 max-w-xl text-[1.85rem] font-semibold leading-[1.12] tracking-tight text-[var(--ss-ink)] sm:mt-4 sm:text-5xl lg:text-[3.15rem] lg:leading-[1.08]">
              {company.heroHeadline}
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[var(--ss-ink-soft)] sm:mt-5 sm:text-lg">
              {company.heroSubheadline}
            </p>
            <div className="mt-6 grid gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">
              <Link
                href="/websites/starter"
                className="inline-flex h-12 w-full items-center justify-center rounded-md bg-[var(--ss-blue)] px-5 text-sm font-semibold text-white hover:bg-[var(--ss-blue-dark)] sm:h-11 sm:w-auto"
              >
                Start a website
              </Link>
              <Link
                href="/audit"
                className="inline-flex h-12 w-full items-center justify-center rounded-md border border-[var(--ss-border)] bg-white px-5 text-sm font-semibold text-[var(--ss-ink)] hover:bg-[var(--ss-muted)] sm:h-11 sm:w-auto"
              >
                Get an SEO audit
              </Link>
              <Link
                href="/mobile-app-development"
                className="inline-flex h-12 w-full items-center justify-center rounded-md border border-[var(--ss-border)] bg-white px-5 text-sm font-semibold text-[var(--ss-ink)] hover:bg-[var(--ss-muted)] sm:h-11 sm:w-auto"
              >
                Build an app
              </Link>
            </div>
            <p className="mt-4 text-sm font-medium text-[var(--ss-ink-soft)] sm:mt-5">
              Websites + SEO + Apps · HQ in New York · Nationwide delivery
            </p>
          </div>
          <div className="min-w-0 overflow-hidden">
            <HeroDashboard />
          </div>
        </div>
      </section>

      <DualPathsSection />

      <WebsiteStarterSection compact />

      <section className="border-y border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="ss-eyebrow">Live portfolio</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                Real projects — Petshiwu, Petalswift, JetAeris, Stevdan
              </h2>
            </div>
            <Link href="/portfolio" className="text-sm font-semibold text-[var(--ss-blue)]">
              View portfolio →
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {caseStudies.map((study) => (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                className="ss-card block p-6 hover:border-[var(--ss-blue)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-teal)]">
                  {study.label}
                </p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight">{study.title}</h3>
                <p className="mt-3 text-sm text-[var(--ss-ink-soft)] line-clamp-3">{study.problem}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--ss-border)] bg-[var(--ss-navy)] text-white">
        <div className="ss-container grid gap-10 py-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
              How SEO delivery works
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Audit → Fix → Verify
            </h2>
            <p className="mt-4 text-base text-white/75">{company.differentiation}</p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {[
              ["Detected", "Page-level problems with clear impact"],
              ["Recommended", "Prioritized fixes ready for approval"],
              ["In progress", "Owners, effort, and due dates"],
              ["Verified", "Re-scan proof after deployment"],
            ].map(([title, detail]) => (
              <li
                key={title}
                className="rounded-xl border border-white/15 bg-white/5 p-4 text-sm"
              >
                <p className="font-semibold text-[var(--ss-teal)]">{title}</p>
                <p className="mt-1 text-white/70">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ss-container py-14">
        <div className="max-w-2xl">
          <p className="ss-eyebrow">Clear pricing starts</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            Simple ways to begin
          </h2>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Starter website",
              offer: "From $1,000 — SEO-ready, mobile, contact form, launch support",
              href: "/websites/starter",
              cta: "Start a website",
            },
            {
              title: "SEO audit / Fix Sprint",
              offer: "Find what is costing you rankings and leads — then fix the highest-impact issues",
              href: "/audit",
              cta: "Get an SEO audit",
            },
            {
              title: "App project",
              offer: "MVP, mobile app, portal, or internal tool — scoped after discovery",
              href: "/mobile-app-development",
              cta: "Discuss an app",
            },
          ].map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="ss-card block p-5 hover:border-[var(--ss-blue)]"
            >
              <h3 className="font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{item.offer}</p>
              <p className="mt-4 text-sm font-semibold text-[var(--ss-blue)]">{item.cta} →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--ss-border)] bg-[var(--ss-navy)] text-white">
        <div className="ss-container flex flex-col gap-6 py-14 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Ready to build your digital presence?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/70">
              Start a website, get an SEO audit, or discuss an app — clear next steps within one
              business day.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/websites/starter"
              className="rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ss-navy)]"
            >
              Start a website
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-white/20 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
