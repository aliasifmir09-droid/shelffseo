import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import {
  basicSeoDefinition,
  monthlyUpsells,
  pricingNote,
  starterAddons,
  starterContentResponsibility,
  starterFunnel,
  websitePackages,
  websiteStarterOffer,
} from "@/lib/content/website-packages";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/websites/starter",
  title: "Website Starter from $1,000",
  description: websiteStarterOffer.supporting,
});

export default function WebsiteStarterPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">SEO Starter Website · from $1,000</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            {websiteStarterOffer.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            {websiteStarterOffer.supporting}
          </p>
          <p className="mt-3 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
            {websiteStarterOffer.localMessage}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/start-project?type=website-starter"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Start my $1,000 website
            </Link>
            <Link
              href="/audit"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Get a free website and SEO review
            </Link>
          </div>
          <p className="mt-4 text-xs text-[var(--ss-ink-soft)]">{pricingNote}</p>
        </div>
      </section>

      <section className="ss-container grid gap-10 py-14 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">What’s included</h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            For: {websiteStarterOffer.forWho}
          </p>
          <ul className="mt-5 space-y-2">
            {websiteStarterOffer.includes.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-[var(--ss-ink-soft)]">
            Delivery: {websiteStarterOffer.delivery}
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">What is not included</h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            The $1,000 package is intentionally scoped. These items are quoted separately.
          </p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {websiteStarterOffer.notIncluded.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-3 py-2 text-sm text-[var(--ss-ink-soft)]"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 rounded-xl border border-[var(--ss-border)] bg-white p-4 text-sm text-[var(--ss-ink-soft)]">
            {websiteStarterOffer.deposit}
          </p>
        </div>
      </section>

      <section className="border-y border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <h2 className="text-2xl font-semibold tracking-tight">Website packages</h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {websitePackages.map((pkg) => (
              <article
                key={pkg.id}
                id={pkg.id}
                className={`ss-card flex flex-col p-6 ${
                  pkg.highlighted ? "border-[var(--ss-blue)]" : ""
                }`}
              >
                <h3 className="text-lg font-semibold tracking-tight">{pkg.name}</h3>
                <p className="mt-3 text-2xl font-semibold text-[var(--ss-blue)]">{pkg.price}</p>
                <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">Best for: {pkg.bestFor}</p>
                <p className="mt-1 text-sm text-[var(--ss-ink-soft)]">
                  {pkg.delivery} · {pkg.revisions}
                </p>
                <ul className="mt-5 flex-1 space-y-2 text-sm text-[var(--ss-ink-soft)]">
                  {pkg.includes.slice(0, 8).map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
                <Link
                  href={
                    pkg.id === "starter"
                      ? "/start-project?type=website-starter"
                      : `/contact?intent=${pkg.id}-website`
                  }
                  className="mt-6 rounded-md bg-[var(--ss-navy)] px-3 py-2 text-center text-sm font-semibold text-white"
                >
                  {pkg.id === "starter" ? "Start my $1,000 website" : "Request a quote"}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container grid gap-10 py-14 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">What “basic SEO” means</h2>
            <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
              Included on-page foundations — not ongoing SEO, link building, or ranking guarantees.
            </p>
            <ul className="mt-5 space-y-2">
              {basicSeoDefinition.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Content responsibility</h2>
            <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{starterContentResponsibility}</p>
            <h3 className="mt-8 text-lg font-semibold tracking-tight">Add-ons</h3>
            <ul className="mt-4 space-y-2">
              {starterAddons.map((addon) => (
                <li
                  key={addon.item}
                  className="flex items-start justify-between gap-4 rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm"
                >
                  <span>{addon.item}</span>
                  <span className="shrink-0 font-medium text-[var(--ss-ink)]">{addon.price}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-[var(--ss-ink-soft)]">
              Visual example: see the{" "}
              <Link href="/case-studies/stevdan-prints" className="font-medium text-[var(--ss-ink)]">
                Stevdan Prints case study
              </Link>{" "}
              and{" "}
              <Link href="/portfolio" className="font-medium text-[var(--ss-ink)]">
                live portfolio
              </Link>
              . Applicable terms:{" "}
              <Link href="/service-agreement" className="font-medium text-[var(--ss-ink)]">
                service agreement
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="ss-container py-14">
        <h2 className="text-2xl font-semibold tracking-tight">How the starter project works</h2>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {starterFunnel.map((step, i) => (
            <li
              key={step}
              className="rounded-xl border border-[var(--ss-border)] bg-white p-4 text-sm"
            >
              <p className="font-semibold text-[var(--ss-blue)]">{i + 1}</p>
              <p className="mt-1 text-[var(--ss-ink)]">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="monthly-growth" className="border-t border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container py-14">
          <h2 className="text-2xl font-semibold tracking-tight">
            After launch: monthly SEO and website care
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
            The $1,000 website gets you online. Recurring SEO and care create ongoing visibility
            and stable support.
          </p>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {monthlyUpsells.map((plan) => (
              <article key={plan.id} className="ss-card p-6">
                <h3 className="text-lg font-semibold tracking-tight">{plan.name}</h3>
                <p className="mt-2 text-xl font-semibold text-[var(--ss-blue)]">{plan.price}</p>
                <ul className="mt-4 space-y-2 text-sm text-[var(--ss-ink-soft)]">
                  {plan.includes.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ss-container grid gap-10 py-14 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Best fit customers</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
            Ideal when a local business has no website, an outdated site, poor mobile UX, no
            contact form, unclear services, or weak Google visibility.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {websiteStarterOffer.targetCustomers.map((item) => (
              <li
                key={item}
                className="rounded-full border border-[var(--ss-border)] bg-white px-3 py-1 text-sm"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-xl border border-[var(--ss-border)] bg-white p-4 text-sm text-[var(--ss-ink-soft)]">
            {websiteStarterOffer.salesPitch}
          </p>
        </div>
        <div className="ss-card p-6">
          <h2 className="text-lg font-semibold tracking-tight">Start the Website Starter</h2>
          <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
            Tell us about the business. We confirm scope, collect the 50% deposit, then schedule
            delivery.
          </p>
          <div className="mt-5">
            <LeadForm intent="website-starter" submitLabel="Start my $1,000 website" compact />
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
