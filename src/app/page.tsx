import type { Metadata } from "next";
import Link from "next/link";
import { HeroDashboard } from "@/components/marketing/hero-dashboard";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { DualPathsSection } from "@/components/marketing/dual-paths-section";
import { WebsiteProcess } from "@/components/marketing/website-process";
import { WebsiteStarterSection } from "@/components/marketing/website-starter-section";
import { company } from "@/lib/content/company";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "SEO, websites, and AI visibility for U.S. businesses",
  description: company.positioning,
});

export default function HomePage() {
  return (
    <MarketingShell>
      <section className="relative overflow-hidden border-b border-[var(--ss-border)] bg-white">
        <div className="ss-grid-fade pointer-events-none absolute inset-0 opacity-70" />
        <div className="ss-container relative grid gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
          <div>
            <p className="ss-eyebrow">Nationwide U.S. · NYC headquarters</p>
            <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-[var(--ss-ink)] sm:text-5xl lg:text-[3.15rem] lg:leading-[1.08]">
              {company.heroHeadline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ss-ink-soft)] sm:text-lg">
              {company.heroSubheadline}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--ss-ink-soft)]">
              {company.nationwidePositioning}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/audit"
                className="inline-flex h-11 items-center rounded-md bg-[var(--ss-blue)] px-5 text-sm font-semibold text-white hover:bg-[var(--ss-blue-dark)]"
              >
                Analyze my website
              </Link>
              <Link
                href="/websites"
                className="inline-flex h-11 items-center rounded-md border border-[var(--ss-border)] bg-white px-5 text-sm font-semibold text-[var(--ss-ink)] hover:bg-[var(--ss-muted)]"
              >
                Start a website project
              </Link>
              <Link
                href="/contact#book"
                className="inline-flex h-11 items-center rounded-md border border-[var(--ss-border)] bg-white px-5 text-sm font-semibold text-[var(--ss-ink)] hover:bg-[var(--ss-muted)]"
              >
                Book an NYC consultation
              </Link>
            </div>
            <p className="mt-5 text-sm font-medium text-[var(--ss-ink-soft)]">
              NYC-based team serving businesses nationwide.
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

      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container grid gap-10 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="ss-eyebrow">NYC headquarters niche</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              {company.nycHeadline}
            </h2>
            <p className="mt-4 text-base text-[var(--ss-ink-soft)]">{company.nycSupporting}</p>
            <p className="mt-3 text-sm font-medium text-[var(--ss-ink)]">{company.nycNiche}</p>
            <p className="mt-4 text-sm text-[var(--ss-ink-soft)]">{company.nycAdvantage}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {company.nycFocusIndustries.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-[var(--ss-border)] bg-[var(--ss-bg)] px-3 py-1.5 text-xs font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/nyc-seo-agency"
                className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
              >
                NYC SEO agency
              </Link>
              <Link
                href="/nyc-website-from-1000"
                className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
              >
                NYC website from $1,000
              </Link>
              <Link
                href="/brooklyn-seo"
                className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
              >
                Brooklyn SEO
              </Link>
            </div>
          </div>
          <div className="ss-card p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-teal)]">
              NYC competitive edge
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[var(--ss-ink-soft)]">
              <li>• Faster audits than age-and-award agencies</li>
              <li>• SEO-first websites with Fix Sprint follow-through</li>
              <li>• AI visibility as a measurable service</li>
              <li>• Clear fixed scopes and $1,000 local entry offer</li>
              <li>• Dashboard: Detected → Recommended → Verified</li>
            </ul>
            <p className="mt-5 text-xs text-[var(--ss-ink-soft)]">
              {company.googleBusinessProfileNote}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--ss-border)] bg-[var(--ss-navy)] text-white">
        <div className="ss-container grid gap-10 py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
              SEO-first website development
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              {company.positioning}
            </h2>
            <p className="mt-4 text-base text-white/75">{company.differentiation}</p>
            <p className="mt-3 text-sm text-white/60">{company.tagline}</p>
            <p className="mt-4 font-mono text-xs leading-relaxed text-white/55">
              {company.workflow}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/websites"
                className="rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ss-navy)]"
              >
                Website packages
              </Link>
              <Link
                href="/portfolio"
                className="rounded-md border border-white/20 px-4 py-2.5 text-sm font-semibold text-white"
              >
                Sample portfolio
              </Link>
            </div>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {[
              ["Detected", "Page-level issues with clear impact"],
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

      <WebsiteStarterSection compact />

      <WebsiteProcess compact />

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
          <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {company.upsells.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3 text-sm"
              >
                <p className="font-semibold">{item.label}</p>
                <p className="mt-1 text-[var(--ss-ink-soft)]">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ss-container py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="ss-eyebrow">Main services</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            SEO, websites, AI visibility, and digital development for the U.S.
          </h2>
          <p className="mt-4 text-base text-[var(--ss-ink-soft)]">{company.coreMessage}</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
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
        <div className="ss-container grid gap-8 py-16 lg:grid-cols-3">
          <Link href="/portfolio" className="ss-card p-6 hover:border-[var(--ss-blue)]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-teal)]">
              Sample portfolio
            </p>
            <h3 className="mt-2 text-lg font-semibold">Website concepts and case studies</h3>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
              Local, law, medical, ecommerce, SaaS, and corporate concepts — labeled Sample.
            </p>
          </Link>
          <Link href="/technology" className="ss-card p-6 hover:border-[var(--ss-blue)]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-navy)]">
              Technology
            </p>
            <h3 className="mt-2 text-lg font-semibold">Crawl → fix → verify stack</h3>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
              Honest systems status — no fake proprietary index claims.
            </p>
          </Link>
          <Link href="/integrations" className="ss-card p-6 hover:border-[var(--ss-blue)]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-violet)]">
              Integrations
            </p>
            <h3 className="mt-2 text-lg font-semibold">Connect measured data</h3>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
              Search Console, GA4, Shopify, GitHub, and more — with connection labels.
            </p>
          </Link>
        </div>
      </section>

      <section className="border-b border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container py-16">
          <div className="max-w-2xl">
            <p className="ss-eyebrow">Who we help</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Built for the businesses that buy SEO and digital growth across the U.S.
            </h2>
          </div>
          <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {company.customerGroups.map((group) => (
              <div
                key={group}
                className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm font-medium"
              >
                {group}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container grid gap-10 py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="ss-eyebrow">Customer experience</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Detected → Recommended → In progress → Completed and verified
            </h2>
            <p className="mt-4 text-[var(--ss-ink-soft)]">
              U.S. visitors pick a path, enter a URL, see top findings, submit contact details,
              book a consultation, approve fixed scope, track work in the dashboard, and continue
              with monthly service.
            </p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {[
              ["Enter website", "Get free initial findings"],
              ["See top three problems", "Submit contact details"],
              ["Book consultation", "Approve fixed scope and deposit"],
              ["Track dashboard work", "Receive before/after report"],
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
            Start a website, app, or software project
          </Link>
        </div>
      </section>

      <section className="border-t border-[var(--ss-border)] bg-[var(--ss-navy)] text-white">
        <div className="ss-container flex flex-col gap-6 py-14 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              See what is holding your U.S. website back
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
              href="/start-project"
              className="rounded-md border border-white/20 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Start a project
            </Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
