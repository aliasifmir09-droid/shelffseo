import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { seoServices, seoJourney } from "@/lib/content/seo-services";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/seo",
  title: "SEO services",
  description: 'Page-by-page SEO audits, technical fixes, local and ecommerce SEO, AI visibility, and monthly growth — with clear detected, recommended, in-progress, and verified states.',
});

export default function Page() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Services</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">SEO and AI visibility</h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">Page-by-page SEO audits, technical fixes, local and ecommerce SEO, AI visibility, and monthly growth — with clear detected, recommended, in-progress, and verified states.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/audit" className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white">Get a free audit</Link>
            <Link href="/contact" className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold">Request a quote</Link>
          </div>
        </div>
      </section>
      <section className="ss-container py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {seoServices.map((item) => (
            <Link key={item.slug} href={`/seo/${item.slug}`} className="ss-card block p-5 hover:border-[var(--ss-blue)]">
              <h2 className="text-lg font-semibold tracking-tight">{item.name}</h2>
              <p className="mt-2 text-sm text-[var(--ss-ink-soft)] line-clamp-3">{item.description}</p>
              <p className="mt-4 text-sm font-medium text-[var(--ss-blue)]">{item.startingPrice}</p>
            </Link>
          ))}
        </div>
      </section>
    </MarketingShell>
  );
}
