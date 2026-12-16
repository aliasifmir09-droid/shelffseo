import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { seoServices, seoJourney } from "@/lib/content/seo-services";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/seo",
  title: "SEO services",
  description:
    "SEO audit and fix, local and national SEO, AI search visibility, SEO-first websites, and corporate SEO programs for U.S. businesses.",
});

const primary = [
  {
    href: "/seo/seo-audit",
    name: "SEO audit and fix",
    detail: "Find the highest-impact problems, then scope a Fix Sprint.",
  },
  {
    href: "/seo/local-seo",
    name: "Local and national SEO",
    detail: "Maps, service-area pages, and category demand across the U.S.",
  },
  {
    href: "/ai-search-visibility",
    name: "AI search visibility",
    detail: "Appear in AI answers with technical and content readiness.",
  },
  {
    href: "/websites/starter",
    name: "SEO-first websites",
    detail: "Starter from $1,000 — built to be discovered and improved.",
  },
  {
    href: "/corporate",
    name: "Corporate SEO and platforms",
    detail: "Enterprise SEO, digital platforms, and executive reporting.",
  },
];

export default function Page() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Services</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            SEO and AI visibility
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            Five core offers — not an endless catalog. Specialized services stay available as
            supporting pages when a project needs them.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/audit"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Get a free audit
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
        <h2 className="text-2xl font-semibold tracking-tight">Core offers</h2>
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
          <h2 className="text-2xl font-semibold tracking-tight">Supporting services</h2>
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
            Technical SEO, schema, migrations, Core Web Vitals, content, and related specialties
            are quoted when they support a core engagement — not positioned as equal top-level
            promises.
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
