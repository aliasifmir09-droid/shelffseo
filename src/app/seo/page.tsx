import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { seoServices, seoJourney } from "@/lib/content/seo-services";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/seo",
  title: "SEO services — Google rankings and AI search reach",
  description:
    "ShelfSEO SEO services: audits, Fix Sprints, local and national SEO, AI search visibility, technical SEO, and SEO-first websites for max reach.",
});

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
          <p className="ss-eyebrow">SEO company · max reach</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            SEO services that maximize Google and AI search reach
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            ShelfSEO is an SEO agency. We grow rankings, AI answer visibility, and leads — with
            Detected → Verified reporting so you see what improved.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/audit"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Get a free SEO audit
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
              href={`/seo/${item.slug}`}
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
