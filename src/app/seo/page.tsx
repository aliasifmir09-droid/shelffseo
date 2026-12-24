import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { seoServices, seoJourney } from "@/lib/content/seo-services";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/seo",
  title: "SEO services for NYC and nationwide",
  description:
    "NYC SEO company for audits, Fix Sprints, local and national SEO, and AI search visibility. Serving New York and businesses nationwide.",
});

const geoPillars = [
  {
    href: "/nyc-seo-agency",
    name: "NYC SEO company",
    detail: "Rank in New York City — borough, Maps, and professional-service SEO.",
  },
  {
    href: "/seo/new-york",
    name: "New York SEO company",
    detail: "SEO for New York businesses metro-wide and statewide.",
  },
  {
    href: "/national-seo",
    name: "Nationwide SEO company",
    detail: "National SEO programs for brands competing across the U.S.",
  },
  {
    href: "/locations",
    name: "All locations",
    detail: "NYC · New York · Nationwide coverage hub.",
  },
];

const seoServiceHref: Record<string, string> = {
  "enterprise-seo": "/enterprise-seo",
  "ecommerce-seo": "/ecommerce-seo",
  "saas-seo": "/saas-seo",
  "b2b-seo": "/b2b-seo",
  "ai-search-visibility": "/ai-search-visibility",
  "nyc-local-seo": "/nyc-local-seo",
  "national-seo": "/national-seo",
  "shopify-seo": "/shopify-seo",
  "wordpress-seo": "/wordpress-seo",
  "google-business-profile": "/google-business-profile",
};

const primary = [
  {
    href: "/seo/seo-audit",
    name: "SEO audit and fix",
    detail: "Find the highest-impact ranking problems, then scope a Fix Sprint.",
  },
  {
    href: "/seo/local-seo",
    name: "Local SEO",
    detail: "Maps, service-area pages, and local demand across the U.S.",
  },
  {
    href: "/national-seo",
    name: "National SEO",
    detail: "Category and commercial demand capture across U.S. markets.",
  },
  {
    href: "/ai-search-visibility",
    name: "AI search visibility",
    detail: "Maximize mentions and citations in AI answers alongside classic SEO.",
  },
  {
    href: "/websites/starter",
    name: "SEO-first websites",
    detail: "Starter from $1,000 — built to rank, convert, and get found.",
  },
  {
    href: "/corporate",
    name: "Corporate SEO and platforms",
    detail: "Enterprise SEO, AI reach programs, and executive reporting.",
  },
];

export default function Page() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">SEO company · NYC · New York · Nationwide</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            SEO services for businesses that need to rank in NYC, New York, and nationwide
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            ShelfSEO is an SEO company based in New York City. We grow rankings, AI answer
            visibility, and leads — with Detected → Verified reporting so you see what improved.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/growth"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Connect a website
            </Link>
            <Link
              href="/free-seo-checker"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Free SEO checker
            </Link>
            <Link
              href="/audit"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              SEO audit
            </Link>
            <Link
              href="/ai-search-visibility"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Grow AI search reach
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Request a quote
            </Link>
          </div>
        </div>
      </section>

      <section className="ss-container py-14">
        <h2 className="text-2xl font-semibold tracking-tight">Where we help you rank</h2>
        <p className="mt-3 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
          Start with the market you need to win, then add audits, local programs, or national
          retainers.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {geoPillars.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="ss-card block p-5 hover:border-[var(--ss-blue)]"
            >
              <h3 className="text-lg font-semibold tracking-tight">{item.name}</h3>
              <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{item.detail}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="ss-container pb-14">
        <h2 className="text-2xl font-semibold tracking-tight">Core SEO + AI reach offers</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {primary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="ss-card block p-5 hover:border-[var(--ss-blue)]"
            >
              <h3 className="text-lg font-semibold tracking-tight">{item.name}</h3>
              <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{item.detail}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container py-14">
          <h2 className="text-2xl font-semibold tracking-tight">How delivery works</h2>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {seoJourney.map((step) => (
              <li
                key={step}
                className="rounded-xl border border-[var(--ss-border)] bg-white p-4 text-sm"
              >
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ss-container py-14">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight">Supporting SEO services</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
            Technical SEO, schema, migrations, Core Web Vitals, content, and related specialties
            support maximum Google and AI reach.
          </p>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {seoServices.map((item) => (
            <Link
              key={item.slug}
              href={seoServiceHref[item.slug] ?? `/seo/${item.slug}`}
              className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3 text-sm hover:border-[var(--ss-blue)]"
            >
              <span className="font-medium text-[var(--ss-ink)]">{item.name}</span>
              <span className="mt-1 block text-[var(--ss-ink-soft)]">{item.startingPrice}</span>
            </Link>
          ))}
        </div>
      </section>
    </MarketingShell>
  );
}
