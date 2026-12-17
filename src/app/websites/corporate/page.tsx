import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { WebsiteProcess } from "@/components/marketing/website-process";
import { websitePackages } from "@/lib/content/website-packages";
import { pageMetadata } from "@/lib/seo/site";

const pkg = websitePackages.find((p) => p.id === "corporate")!;

export const metadata: Metadata = pageMetadata({
  path: "/websites/corporate",
  title: "Corporate Website and Growth Platform",
  description:
    "Corporate websites from $10,000–$25,000+ with discovery, design systems, SEO migration, integrations, QA, and ongoing optimization.",
});

export default function CorporateWebsitePage() {
  return (
    <MarketingShell>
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
            <p className="ss-eyebrow">Corporate · {pkg.price}</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              SEO-ready corporate websites with measurable performance
            </h1>
            <p className="mt-5 text-lg text-[var(--ss-ink-soft)]">
              We build SEO-ready websites with structured content, modern architecture, measurable
              performance, and a long-term growth system — scoped honestly for what your team can
              maintain.
            </p>
            <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">{pkg.target}</p>
            <ul className="mt-6 space-y-2">
              {pkg.includes.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3 text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-[var(--ss-ink-soft)]">
              We do not claim composable architecture, automated testing, or enterprise
              infrastructure unless those items are written into the scope.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#request"
                className="rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ss-near-black)]"
              >
                Request a corporate growth assessment
              </Link>
              <Link
                href="/technology"
                className="rounded-md border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white"
              >
                Technology overview
              </Link>
            </div>
            <div className="ss-dev-terminal" aria-hidden>
              <div>
                <span className="ss-dev-prompt">$</span> shelfseo build --corporate --seo
                <span className="ss-dev-cursor" />
              </div>
              <div className="ss-dev-muted">→ structure · crawl · measure · ship</div>
            </div>
          </div>
          <div id="request" className="ss-card h-fit scroll-mt-24 border-[var(--ss-navy)] p-6">
            <h2 className="text-lg font-semibold text-[var(--ss-ink)]">Corporate website inquiry</h2>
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
      <WebsiteProcess compact />
    </MarketingShell>
  );
}
