import type { Metadata } from "next";
import Link from "next/link";
import { HeroDashboard } from "@/components/marketing/hero-dashboard";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { ServiceCard } from "@/components/marketing/service-card";
import { company } from "@/lib/content/company";
import { servicesOverview } from "@/lib/content/services-overview";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "ShelfSEO — Build better. Rank higher. Grow faster.",
  description: company.heroSubheadline,
});

export default function HomePage() {
  return (
    <MarketingShell>
      <section className="relative overflow-hidden border-b border-[var(--ss-border)] bg-white">
        <div className="ss-grid-fade pointer-events-none absolute inset-0 opacity-70" />
        <div className="ss-container relative grid gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
          <div>
            <p className="ss-eyebrow">NYC digital growth company</p>
            <p className="mt-4 text-sm font-semibold tracking-tight text-[var(--ss-blue)]">
              {company.tagline}
            </p>
            <h1 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight text-[var(--ss-ink)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              {company.heroHeadline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ss-ink-soft)] sm:text-lg">
              {company.heroSubheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/audit"
                className="inline-flex h-11 items-center rounded-md bg-[var(--ss-blue)] px-5 text-sm font-semibold text-white hover:bg-[var(--ss-blue-dark)]"
              >
                Get a free website and SEO audit
              </Link>
              <Link
                href="/start-project"
                className="inline-flex h-11 items-center rounded-md border border-[var(--ss-border)] bg-white px-5 text-sm font-semibold text-[var(--ss-ink)] hover:bg-[var(--ss-muted)]"
              >
                Start a project
              </Link>
            </div>
            <p className="mt-6 max-w-lg text-sm text-[var(--ss-ink-soft)]">
              {company.supporting}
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

      <section className="ss-container py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="ss-eyebrow">Services</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Eight ways we help businesses grow online
          </h2>
          <p className="mt-4 text-base text-[var(--ss-ink-soft)]">
            Clear scopes, starting prices where possible, and human approval before
            anything goes live.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-2">
          {servicesOverview.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--ss-border)] bg-white">
        <div className="ss-container grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="ss-eyebrow">How engagement works</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Diagnose → scope → approve → deliver → support
            </h2>
            <p className="mt-4 text-[var(--ss-ink-soft)]">
              Enter a website or project idea, receive a clear plan and fixed price,
              approve the work, track progress in a dashboard, and continue with
              monthly support when you want it.
            </p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {[
              "Share your website or project idea",
              "Get a diagnosis or discovery plan",
              "Receive a fixed scope and price",
              "Approve work before deployment",
              "Track progress in your dashboard",
              "Launch, then keep growing monthly",
            ].map((step, i) => (
              <li
                key={step}
                className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-4 text-sm"
              >
                <span className="font-semibold text-[var(--ss-blue)]">{i + 1}.</span>{" "}
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ss-container py-16">
        <div className="max-w-2xl">
          <p className="ss-eyebrow">Conversion offers</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            Start with the next useful step
          </h2>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {company.offers.map((offer) => (
            <Link
              key={offer.label}
              href={offer.href}
              className="ss-card block p-5 hover:border-[var(--ss-blue)]"
            >
              <h3 className="font-semibold tracking-tight">{offer.label}</h3>
              <p className="mt-3 text-sm font-medium text-[var(--ss-blue)]">{offer.cta} →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--ss-border)] bg-[var(--ss-navy)] text-white">
        <div className="ss-container flex flex-col gap-6 py-14 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Ready to grow online?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/70">
              Get a free audit, request a quote, or book a consultation with the
              ShelfSEO team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/audit"
              className="rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ss-navy)]"
            >
              Get my audit
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-white/20 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Talk to an expert
            </Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
