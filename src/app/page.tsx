import type { Metadata } from "next";
import Link from "next/link";
import { HeroDashboard } from "@/components/marketing/hero-dashboard";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { DualPathsSection } from "@/components/marketing/dual-paths-section";
import { company } from "@/lib/content/company";
import { caseStudies } from "@/lib/content/case-studies";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "Websites built to be found — SEO and apps for U.S. businesses",
  description: company.positioning,
});

const processSteps = [
  "Audit",
  "Prioritize",
  "Build or fix",
  "Approve",
  "Deploy",
  "Re-scan",
  "Report",
];

const metricPlaceholders = [
  { label: "Pages audited", value: "—" },
  { label: "Issues detected", value: "—" },
  { label: "Fixes completed", value: "—" },
  { label: "Keywords tracked", value: "—" },
  { label: "AI queries tested", value: "—" },
  { label: "Case studies", value: String(caseStudies.length) },
];

const portfolioVisuals: Record<
  string,
  { accent: string; industry: string; role: string; services: string }
> = {
  "stevdan-prints": {
    accent: "#0B1220",
    industry: "Print & merchandise ecommerce",
    role: "Ecommerce website + SEO foundations",
    services: "Storefront, pricing, SEO paths",
  },
  "petshiwu-ecommerce": {
    accent: "#0F766E",
    industry: "Pet products ecommerce",
    role: "Full ecommerce platform",
    services: "Catalog, checkout, SEO growth path",
  },
  "petalswift-nyc-local": {
    accent: "#2563EB",
    industry: "Local flower delivery",
    role: "Local brand website + SEO",
    services: "Site, local pages, conversion CTAs",
  },
  "jetaeris-national-charter": {
    accent: "#1D4ED8",
    industry: "Private aviation",
    role: "National marketing site",
    services: "Website, national SEO architecture",
  },
};

export default function HomePage() {
  return (
    <MarketingShell>
      {/* 1. Premium dark hero */}
      <section className="ss-hero-panel relative overflow-hidden border-b border-white/5 text-white">
        <div className="ss-container relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
          <div className="ss-fade-up">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
              Premium digital growth · United States
            </p>
            <h1 className="mt-5 max-w-xl text-[2.1rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              {company.heroHeadline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              {company.heroSubheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/websites/starter"
                className="inline-flex h-12 items-center rounded-md bg-white px-5 text-sm font-semibold text-[var(--ss-near-black)] hover:bg-white/90"
              >
                Start a website
              </Link>
              <Link
                href="/audit"
                className="inline-flex h-12 items-center rounded-md border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Get an SEO audit
              </Link>
            </div>
            <p className="mt-6 text-sm text-white/45">
              SEO work you can see. AI visibility you can measure.
            </p>
          </div>
          <div className="min-w-0">
            <HeroDashboard />
          </div>
        </div>
      </section>

      {/* 2. Three service cards */}
      <DualPathsSection />

      {/* 3. Numbers */}
      <section className="border-b border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="ss-eyebrow">Measured work</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              SEO work you can see.
            </h2>
            <p className="mt-4 text-base text-[var(--ss-ink-soft)]">
              Live customer data will appear here as projects are completed. Sample figures stay
              labeled SAMPLE elsewhere on the site.
            </p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {metricPlaceholders.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-[var(--ss-border)] bg-white px-5 py-6"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
                  {metric.label}
                </p>
                <p className="mt-3 font-mono text-3xl font-semibold tracking-tight text-[var(--ss-ink)]">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Process */}
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="ss-eyebrow">Operating system</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Organized. Approvals first. Verified after.
            </h2>
          </div>
          <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
            {processSteps.map((step, index) => (
              <li
                key={step}
                className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-5"
              >
                <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--ss-blue)]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-3 text-sm font-semibold tracking-tight">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Portfolio */}
      <section className="border-b border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="ss-eyebrow">Selected work</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Real projects. Live sites.
              </h2>
            </div>
            <Link href="/portfolio" className="text-sm font-semibold text-[var(--ss-blue)]">
              View portfolio →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {caseStudies.map((study) => {
              const visual = portfolioVisuals[study.slug] ?? {
                accent: "#0B1220",
                industry: "Digital growth",
                role: "Website & SEO",
                services: "Design, development, SEO",
              };
              const host = study.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
              return (
                <article
                  key={study.slug}
                  className="overflow-hidden rounded-2xl border border-[var(--ss-border)] bg-white shadow-[var(--ss-shadow)]"
                >
                  <div
                    className="relative aspect-[16/10] overflow-hidden"
                    style={{
                      background: `linear-gradient(145deg, ${visual.accent} 0%, #070B14 70%)`,
                    }}
                  >
                    <div className="absolute inset-x-6 top-6 rounded-xl border border-white/15 bg-white/95 shadow-2xl">
                      <div className="flex items-center gap-1.5 border-b border-black/5 px-3 py-2">
                        <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
                        <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
                        <span className="h-2 w-2 rounded-full bg-[#28C840]" />
                        <span className="ml-3 truncate font-mono text-[10px] text-black/45">
                          {host}
                        </span>
                      </div>
                      <div className="space-y-2 px-4 py-5">
                        <div className="h-2 w-1/3 rounded bg-black/10" />
                        <div className="h-2 w-2/3 rounded bg-black/8" />
                        <div className="mt-4 grid grid-cols-3 gap-2">
                          <div className="aspect-[4/3] rounded-md bg-black/5" />
                          <div className="aspect-[4/3] rounded-md bg-black/5" />
                          <div className="aspect-[4/3] rounded-md bg-black/5" />
                        </div>
                      </div>
                    </div>
                    <p className="absolute bottom-4 left-6 font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
                      Live site preview frame
                    </p>
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ss-teal)]">
                      {visual.industry}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight">{study.client}</h3>
                    <p className="mt-1 text-sm text-[var(--ss-ink-soft)]">{study.title}</p>
                    <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ss-ink-soft)]">
                          Role
                        </dt>
                        <dd className="mt-1 font-medium">{visual.role}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ss-ink-soft)]">
                          Services
                        </dt>
                        <dd className="mt-1 font-medium">{visual.services}</dd>
                      </div>
                    </dl>
                    <div className="mt-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ss-ink-soft)]">
                        Result
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                        {study.results}
                      </p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
                      <Link
                        href={`/case-studies/${study.slug}`}
                        className="text-[var(--ss-blue)]"
                      >
                        View case study →
                      </Link>
                      <a
                        href={study.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[var(--ss-ink-soft)] hover:text-[var(--ss-ink)]"
                      >
                        Open live site
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Pricing entry */}
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="ss-eyebrow">Practical entry point</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Premium agency quality. Clear starting price.
            </h2>
            <p className="mt-4 max-w-xl text-base text-[var(--ss-ink-soft)]">
              The Website Starter is controlled and professional — not a cheap package dressed up as
              a discount.
            </p>
          </div>
          <aside className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-near-black)] p-7 text-white shadow-[var(--ss-shadow)]">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
              Website Starter
            </p>
            <p className="mt-3 text-4xl font-semibold tracking-tight">From $1,000</p>
            <ul className="mt-6 space-y-2.5 text-sm text-white/75">
              {[
                "Up to 5 pages",
                "Mobile design",
                "Contact form",
                "Basic SEO",
                "Analytics",
                "One revision",
                "7–10 business days",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-[var(--ss-green)]">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/websites/starter"
              className="mt-8 inline-flex h-11 items-center rounded-md bg-white px-5 text-sm font-semibold text-[var(--ss-near-black)]"
            >
              Start my website
            </Link>
          </aside>
        </div>
      </section>

      {/* 7. Corporate */}
      <section className="ss-hero-panel border-b border-white/5 text-white">
        <div className="ss-container py-16 sm:py-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
            Corporate teams
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
            For teams that need more than a website.
          </h2>
          <p className="mt-4 max-w-2xl text-base text-white/65">
            Enterprise SEO, corporate websites, ecommerce, apps, digital platforms, and
            executive-ready reporting.
          </p>
          <Link
            href="/corporate"
            className="mt-8 inline-flex h-11 items-center rounded-md border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
          >
            Explore corporate services
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-white">
        <div className="ss-container flex flex-col gap-6 py-16 sm:flex-row sm:items-center sm:justify-between sm:py-20">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Ready for measurable digital growth?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--ss-ink-soft)]">
              Start a website or request an SEO audit. We respond within one business day.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/websites/starter"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Start a website
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
