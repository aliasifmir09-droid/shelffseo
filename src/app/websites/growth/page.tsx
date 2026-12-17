import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { WebsiteProcess } from "@/components/marketing/website-process";
import { websitePackages } from "@/lib/content/website-packages";
import { pageMetadata } from "@/lib/seo/site";

const pkg = websitePackages.find((p) => p.id === "growth")!;

export const metadata: Metadata = pageMetadata({
  path: "/websites/growth",
  title: "Growth Website",
  description:
    "Growth websites from $2,500–$5,000 with custom design, keyword planning, SEO foundations, and conversion-focused pages.",
});

export default function GrowthWebsitePage() {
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
            <p className="ss-eyebrow">Growth Website · {pkg.price}</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              SEO-ready websites for growing U.S. businesses
            </h1>
            <p className="mt-5 text-lg text-[var(--ss-ink-soft)]">{pkg.target}</p>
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
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#request"
                className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Request a Growth Website quote
              </Link>
              <Link
                href="/websites/starter"
                className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
              >
                Compare Starter
              </Link>
            </div>
            <div className="ss-dev-terminal" aria-hidden>
              <div>
                <span className="ss-dev-prompt">$</span> shelfseo build --growth --seo
                <span className="ss-dev-cursor" />
              </div>
              <div className="ss-dev-muted">→ structure · crawl · measure · ship</div>
            </div>
          </div>
          <div id="request" className="ss-card h-fit scroll-mt-24 p-6">
            <h2 className="text-lg font-semibold text-[var(--ss-ink)]">Request Growth Website scope</h2>
            <div className="mt-5">
              <LeadForm
                path="seo"
                intent="growth-website"
                submitLabel="Request a Growth Website quote"
              />
            </div>
          </div>
        </div>
      </section>
      <WebsiteProcess compact />
    </MarketingShell>
  );
}
