import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { WebsiteProcess } from "@/components/marketing/website-process";
import {
  pricingNote,
  websiteCorporateOffer,
  websitePackages,
} from "@/lib/content/website-packages";
import { pageMetadata, serviceJsonLd } from "@/lib/seo/site";

const pkg = websitePackages.find((p) => p.id === "corporate")!;

export const metadata: Metadata = pageMetadata({
  path: "/websites/corporate",
  title: "Corporate Website and Growth Platform",
  description: websiteCorporateOffer.supporting,
});

export default function CorporateWebsitePage() {
  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceJsonLd({
              name: websiteCorporateOffer.name,
              description: websiteCorporateOffer.supporting,
              path: "/websites/corporate",
              price: 10000,
            }),
          ),
        }}
      />
      <section className="ss-page-hero">
        <span className="ss-hud-corner ss-hud-tl" aria-hidden />
        <span className="ss-hud-corner ss-hud-tr" aria-hidden />
        <div className="ss-container grid gap-10 py-14 lg:grid-cols-2">
          <div>
            <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
              <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
              <span className="font-mono text-[10px] text-white/35">×</span>
              <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
            </div>
            <p className="ss-eyebrow">Corporate · {websiteCorporateOffer.price}</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              {websiteCorporateOffer.headline}
            </h1>
            <p className="mt-5 text-lg text-[var(--ss-ink-soft)]">
              {websiteCorporateOffer.supporting}
            </p>
            <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
              For: {websiteCorporateOffer.forWho}
            </p>
            <p className="mt-2 text-sm font-medium text-white/80">
              Delivery: {websiteCorporateOffer.delivery} · {pkg.revisions}
            </p>
            <p className="mt-4 text-xs text-[var(--ss-ink-soft)]">
              We do not claim composable architecture, automated testing, or
              enterprise infrastructure unless those items are written into the
              scope.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#request"
                className="rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ss-near-black)]"
              >
                Request a corporate growth assessment
              </Link>
              <Link
                href="/nyc-corporate-website-development"
                className="rounded-md border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white"
              >
                NYC corporate websites
              </Link>
            </div>
            <p className="mt-4 text-xs text-white/45">{pricingNote}</p>
          </div>
          <div
            id="request"
            className="ss-card h-fit scroll-mt-24 border-[var(--ss-navy)] p-6"
          >
            <h2 className="text-lg font-semibold text-[var(--ss-ink)]">
              Corporate website inquiry
            </h2>
            <div className="mt-5">
              <LeadForm
                path="corporate"
                intent="corporate-website"
                submitLabel="Request a corporate growth assessment"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="ss-container grid gap-10 py-14 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">What’s included</h2>
          <ul className="mt-5 space-y-2">
            {websiteCorporateOffer.includes.map((item) => (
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
          <h2 className="text-2xl font-semibold tracking-tight">Not included</h2>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {websiteCorporateOffer.notIncluded.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-3 py-2 text-sm text-[var(--ss-ink-soft)]"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 rounded-xl border border-[var(--ss-border)] bg-white p-4 text-sm text-[var(--ss-ink-soft)]">
            {websiteCorporateOffer.deposit}
          </p>
        </div>
      </section>

      <section className="border-y border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <h2 className="text-2xl font-semibold tracking-tight">
            Corporate milestones
          </h2>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {websiteCorporateOffer.milestones.map((step, index) => (
              <li key={step} className="ss-card p-4">
                <p className="font-mono text-[11px] font-bold text-[var(--ss-teal)]">
                  {index + 1}
                </p>
                <p className="mt-2 text-sm font-semibold">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <WebsiteProcess compact />
    </MarketingShell>
  );
}
