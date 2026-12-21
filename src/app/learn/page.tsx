import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/site/marketing-page";
import { highIntentPages } from "@/lib/content/high-intent-plan";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/learn",
  title: "SEO guides — Google content rules and free-report explainers",
  description:
    "ShelfSEO guides for publishing people-first content within Google’s spam policies, plus explainers for the free SEO report, scores, and fix order.",
});

export default function LearnHubPage() {
  return (
    <MarketingPage
      eyebrow="Learn"
      title="Guides for publishing and fixing search"
      description="Long explainers of Google’s helpful-content and spam rules, then the free-report guides. Written so an owner can act. No ranking promise."
      primaryCta={{ href: "/free-seo-checker", label: "Open free SEO checker" }}
    >
      <section className="mb-10 space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Google policy guides</h2>
        <p className="text-sm leading-relaxed text-[var(--ss-slate)]">
          Long explainers of Google’s public helpful-content and spam rules. Written for owners who
          need to publish without scaled pages, fake authors, or ranking promises.
        </p>
        <ul className="space-y-3">
          <li>
            <Link
              href="/learn/google-people-first-content"
              className="block rounded-xl border border-[var(--ss-border)] bg-white p-4 transition hover:border-[var(--ss-brand)]"
            >
              <p className="text-base font-semibold text-[var(--ss-ink)]">
                People-first content Google’s systems are built to reward
              </p>
              <p className="mt-1 text-sm text-[var(--ss-slate)]">
                Who, how, and why — plus a pre-publish check. Length is not a ranking factor.
              </p>
            </Link>
          </li>
          <li>
            <Link
              href="/learn/google-spam-policies"
              className="block rounded-xl border border-[var(--ss-border)] bg-white p-4 transition hover:border-[var(--ss-brand)]"
            >
              <p className="text-base font-semibold text-[var(--ss-ink)]">
                Spam policies to check before you publish
              </p>
              <p className="mt-1 text-sm text-[var(--ss-slate)]">
                Scaled pages, doorway templates, keyword stuffing, scraped rewrites, and link spam.
              </p>
            </Link>
          </li>
        </ul>
      </section>
      <h2 className="mb-3 text-xl font-semibold tracking-tight">Free-report explainers</h2>
      <ol className="space-y-3">
        {highIntentPages.map((page) => (
          <li key={page.path}>
            <Link
              href={page.path}
              className="block rounded-xl border border-[var(--ss-border)] bg-white p-4 transition hover:border-[var(--ss-brand)]"
            >
              <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--ss-brand)]">
                #{page.rank} · {page.dealValue} deal value · {page.intent}
              </p>
              <p className="mt-1 text-base font-semibold text-[var(--ss-ink)]">
                {page.title}
              </p>
              <p className="mt-1 text-sm text-[var(--ss-slate)]">{page.why}</p>
            </Link>
          </li>
        ))}
      </ol>
    </MarketingPage>
  );
}
