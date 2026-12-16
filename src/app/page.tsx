import type { Metadata } from "next";
import Link from "next/link";
import { HeroDashboard } from "@/components/marketing/hero-dashboard";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { DualPathsSection } from "@/components/marketing/dual-paths-section";
import { WebsiteStarterSection } from "@/components/marketing/website-starter-section";
import { company } from "@/lib/content/company";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "SEO and AI visibility audits that show what to fix next",
  description: company.positioning,
});

export default function HomePage() {
  return (
    <MarketingShell>
      <section className="relative overflow-hidden border-b border-[var(--ss-border)] bg-white">
        <div className="ss-grid-fade pointer-events-none absolute inset-0 opacity-70" />
        <div className="ss-container relative grid gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
          <div>
            <p className="ss-eyebrow">SEO & AI visibility · NYC HQ · Nationwide</p>
            <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-[var(--ss-ink)] sm:text-5xl lg:text-[3.15rem] lg:leading-[1.08]">
              {company.heroHeadline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ss-ink-soft)] sm:text-lg">
              {company.nationwidePositioning}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--ss-ink-soft)]">
              {company.heroSubheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/audit"
                className="inline-flex h-11 items-center rounded-md bg-[var(--ss-blue)] px-5 text-sm font-semibold text-white hover:bg-[var(--ss-blue-dark)]"
              >
                Analyze my website
              </Link>
              <Link
                href="/contact#website-seo-form"
                className="inline-flex h-11 items-center rounded-md border border-[var(--ss-border)] bg-white px-5 text-sm font-semibold text-[var(--ss-ink)] hover:bg-[var(--ss-muted)]"
              >
                Get a free website and SEO review
              </Link>
            </div>
            <p className="mt-5 text-sm text-[var(--ss-ink-soft)]">
              Corporate team?{" "}
              <Link href="/contact#corporate-form" className="font-semibold text-[var(--ss-blue)]">
                Request a corporate growth assessment
              </Link>
              {" · "}
              <Link href="/start-project" className="font-semibold text-[var(--ss-blue)]">
                Start a website, app, or software project
              </Link>
            </p>
          </div>
          <HeroDashboard />
        </div>
      </section>

      <section className="border-b border-[var(--ss-border)] bg-[var(--ss-bg-warm)]">
        <div className="ss-container grid gap-3 py-8 sm:grid-cols-2 lg:grid-cols-3">
          {company.trustPoints.map((point) => (
            <div
              key={point}
              className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm font-medium text-[var(--ss-ink)]"
            >
              {point}
            </div>
          ))}
        </div>
      </section>

      <DualPathsSection />

      <WebsiteStarterSection compact />

      <section className="border-y border-[var(--ss-border)] bg-white">
        <div className="ss-container py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="ss-eyebrow">Nationwide offers</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Clear next steps for local businesses and growing companies
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {company.offers.map((offer) => (
              <article key={offer.href} className="ss-card flex h-full flex-col p-6">
                <h3 className="text-lg font-semibold tracking-tight">{offer.label}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                  {offer.summary}
                </p>
                <Link
                  href={offer.href}
                  className="mt-5 inline-flex rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--ss-blue-dark)]"
                >
                  {offer.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ss-container py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="ss-eyebrow">Primary services</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            SEO and AI visibility that shows what is wrong, what is fixed, and what is next
          </h2>
          <p className="mt-4 text-base text-[var(--ss-ink-soft)]">{company.coreMessage}</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {company.primaryServices.map((service) => (
            <article key={service.name} className="ss-card flex h-full flex-col p-6">
              <h3 className="text-lg font-semibold tracking-tight">{service.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                {service.summary}
              </p>
              <Link
                href={service.href}
                className="mt-5 inline-flex text-sm font-semibold text-[var(--ss-blue)]"
              >
                {service.cta} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--ss-border)] bg-white">
        <div className="ss-container grid gap-10 py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="ss-eyebrow">Customer experience</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Detected → Recommended → In progress → Completed and verified
            </h2>
            <p className="mt-4 text-[var(--ss-ink-soft)]">
              Open your dashboard and immediately see what has been done, what is in
              progress, what still needs work, and what changed after fixes shipped.
            </p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {[
              ["Enter website", "Get free initial findings"],
              ["See top three problems", "Request complete report"],
              ["Book consultation", "Buy SEO fix sprint or monthly SEO"],
              ["Approve fixes", "Re-scan and verify results"],
            ].map(([a, b], i) => (
              <li key={a} className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-4 text-sm">
                <p className="font-semibold text-[var(--ss-blue)]">Step {i + 1}</p>
                <p className="mt-1 text-[var(--ss-ink)]">{a}</p>
                <p className="mt-1 text-[var(--ss-ink-soft)]">{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="development-support" className="ss-container py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="ss-eyebrow">Additional development support</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            When SEO needs a bigger fix, we can build it
          </h2>
          <p className="mt-4 text-base text-[var(--ss-ink-soft)]">
            {company.developmentSupportMessage}
          </p>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {company.developmentSupport.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="rounded-xl border border-[var(--ss-border)] bg-white p-5 hover:border-[var(--ss-blue)]"
            >
              <h3 className="font-semibold tracking-tight">{item.name}</h3>
              <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{item.summary}</p>
            </Link>
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/start-project"
            className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
          >
            Build the website or app I need
          </Link>
        </div>
      </section>

      <section className="border-t border-[var(--ss-border)] bg-[var(--ss-navy)] text-white">
        <div className="ss-container flex flex-col gap-6 py-14 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              See what is holding your site back
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/70">
              Analyze your website, review the top problems, then get help fixing them.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/audit"
              className="rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ss-navy)]"
            >
              Analyze my website
            </Link>
            <Link
              href="/seo-fix-sprint"
              className="rounded-md border border-white/20 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Fix my SEO problems
            </Link>
            <Link
              href="/contact#website-seo-form"
              className="rounded-md border border-white/20 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Request a national SEO assessment
            </Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
