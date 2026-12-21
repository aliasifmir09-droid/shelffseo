import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { WebsiteStarterSection } from "@/components/marketing/website-starter-section";
import { pricingDisclaimer, pricingRanges } from "@/lib/content/pricing";
import {
  monthlyUpsells,
  websitePackages,
} from "@/lib/content/website-packages";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/pricing",
  title: "Pricing for SEO, websites, and apps",
  description:
    "ShelfSEO pricing for SEO audits, websites from $1,000, applications from $8,000, and monthly SEO maintenance.",
});

export default function PricingPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Pricing</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Clear entry offers. Fixed scopes before work begins.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            {pricingDisclaimer}
          </p>
        </div>
      </section>

      <WebsiteStarterSection />

      <section className="ss-container py-14">
        <h2 className="text-2xl font-semibold tracking-tight">Website packages</h2>
        <div className="mt-6 overflow-x-auto rounded-xl border border-[var(--ss-border)] bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[var(--ss-bg)] text-xs uppercase tracking-wide text-[var(--ss-ink-soft)]">
              <tr>
                <th className="px-4 py-3">Package</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Best for</th>
              </tr>
            </thead>
            <tbody>
              {websitePackages.map((pkg) => (
                <tr key={pkg.id} className="border-t border-[var(--ss-border)]">
                  <td className="px-4 py-3 font-semibold">
                    <Link href={pkg.href} className="text-[var(--ss-blue)]">
                      {pkg.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{pkg.price}</td>
                  <td className="px-4 py-3 text-[var(--ss-ink-soft)]">{pkg.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="monthly-growth" className="border-y border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <h2 className="text-2xl font-semibold tracking-tight">Monthly growth after launch</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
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

      <section className="ss-container py-14">
        <h2 className="text-2xl font-semibold tracking-tight">SEO and other starting ranges</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {pricingRanges.map((tier) => (
            <article key={tier.id} id={tier.id} className="ss-card flex flex-col p-6">
              <h3 className="text-lg font-semibold tracking-tight">{tier.name}</h3>
              <p className="mt-3 text-2xl font-semibold tracking-tight text-[var(--ss-blue)]">
                {tier.range}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                {tier.detail}
              </p>
              <Link
                href={tier.href}
                className="mt-6 inline-flex rounded-md border border-[var(--ss-border)] px-3 py-2 text-sm font-semibold hover:bg-[var(--ss-muted)]"
              >
                Learn more
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/start-project?type=website-starter"
            className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Start my $1,000 website
          </Link>
          <Link
            href="/free-seo-checker"
            className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
          >
            Run the free SEO checker
          </Link>
          <Link
            href="/mobile-app-development"
            className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
          >
            Apps from $8,000
          </Link>
        </div>
        <p className="mt-6 text-sm text-[var(--ss-ink-soft)]">
          SEO pages closest to the current search demand:{" "}
          <Link href="/seo/new-york" className="font-semibold text-[var(--ss-blue)]">
            New York SEO
          </Link>
          {" · "}
          <Link href="/seo-company-nyc" className="font-semibold text-[var(--ss-blue)]">
            NYC SEO company
          </Link>
          {" · "}
          <Link href="/nyc-seo-agency" className="font-semibold text-[var(--ss-blue)]">
            NYC SEO agency
          </Link>
          {" · "}
          <Link href="/national-seo" className="font-semibold text-[var(--ss-blue)]">
            National SEO
          </Link>
        </p>
      </section>
    </MarketingShell>
  );
}
