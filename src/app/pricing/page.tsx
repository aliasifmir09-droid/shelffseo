import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { pricingDisclaimer, pricingRanges } from "@/lib/content/pricing";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/pricing",
  title: "Pricing",
  description:
    "Starting price ranges for ShelfSEO audits, SEO sprints, websites, ecommerce, apps, software, and maintenance.",
});

export default function PricingPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Pricing</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Starting ranges. Fixed scopes before work begins.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            {pricingDisclaimer}
          </p>
        </div>
      </section>
      <section className="ss-container py-14">
        <div className="grid gap-4 lg:grid-cols-3">
          {pricingRanges.map((tier) => (
            <article key={tier.id} id={tier.id} className="ss-card flex flex-col p-6">
              <h2 className="text-lg font-semibold tracking-tight">{tier.name}</h2>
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
            href="/contact"
            className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Request a quote
          </Link>
          <Link
            href="/audit"
            className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
          >
            Get a free audit
          </Link>
        </div>
      </section>
    </MarketingShell>
  );
}
