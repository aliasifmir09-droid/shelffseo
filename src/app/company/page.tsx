import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import {
  blueprintByGroup,
  blueprintGroups,
  blueprintSitemapEntries,
} from "@/lib/content/site-blueprint";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/company",
  title: "ShelfSEO content system — distinct pages for customers and Google",
  description:
    "A curated index of ShelfSEO pages with unique purposes: company, SEO, AI visibility, websites, industries, proof — not mass-generated clones.",
});

export default function CompanyIndexPage() {
  const total = blueprintSitemapEntries().length;

  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Content system</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Distinct pages for customers — and clear signals for Google
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            ShelfSEO does not publish near-identical SEO clones. This hub maps {total}+ pages with
            different audiences, problems, solutions, and CTAs. Launch priority: core services first,
            then industries, then selective locations.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/why-shelfseo"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Why ShelfSEO
            </Link>
            <Link
              href="/seo"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              SEO services
            </Link>
            <Link
              href="/audit"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Free SEO checker
            </Link>
          </div>
        </div>
      </section>

      {blueprintGroups.map((group) => {
        const pages = blueprintByGroup(group.id);
        return (
          <section key={group.id} id={group.id} className="border-b border-[var(--ss-border)]">
            <div className="ss-container py-12">
              <h2 className="text-2xl font-semibold tracking-tight">{group.label}</h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--ss-ink-soft)]">{group.summary}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {pages.map((page) => (
                  <li key={`${group.id}-${page.path}-${page.title}`}>
                    <Link
                      href={page.path}
                      className="ss-card block h-full p-4 hover:border-[var(--ss-blue)]"
                    >
                      <span className="font-semibold tracking-tight">{page.title}</span>
                      <span className="mt-2 block text-sm text-[var(--ss-ink-soft)]">
                        {page.purpose}
                      </span>
                      <span className="mt-3 block text-xs text-[var(--ss-ink-soft)]">
                        Wave {page.wave} · {page.path}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}
    </MarketingShell>
  );
}
