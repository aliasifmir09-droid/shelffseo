import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { companyContact } from "@/lib/content/company-contact";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/learn/free-seo-report",
  title: "How to Read a Free SEO Report — Then Fix Website Problems",
  description: `Learn what a free full SEO report shows (score, errors, warnings, notices) and how to turn problems into fixes. Call ShelfSEO at ${companyContact.phone} for website and SEO solutions.`,
});

export default function LearnFreeSeoReportPage() {
  const jsonLd = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Learn", path: "/learn" },
    { name: "Free SEO report guide", path: "/learn/free-seo-report" },
  ]);

  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="Guide · free SEO report"
        title="How to read a free SEO report — and get the solution"
        description="A free full report lists website problems. Understanding the score and issue types helps you decide what to fix first — or call ShelfSEO to implement the solution."
        primaryCta={{ href: "/free-seo-report", label: "Get free full report" }}
        secondaryCta={{
          href: companyContact.phoneHref,
          label: `Call ${companyContact.phone}`,
        }}
      />

      <article className="ss-container max-w-3xl space-y-10 py-14 text-[var(--ss-ink)]">
        <section className="space-y-3">
          <h2 className="text-2xl font-semibold tracking-tight">
            What a free full SEO report should include
          </h2>
          <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
            A useful free SEO report is not a teaser that hides findings. It
            should show an overall SEO score, then a prioritized list of
            problems: errors (fix first), warnings (important), and notices
            (improvements). ShelfSEO’s free report follows that structure so
            business owners can see what is hurting visibility.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold tracking-tight">
            SEO score out of 100
          </h2>
          <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
            The score summarizes how healthy the page looks for search and AI
            discovery. A lower score usually means more critical gaps —
            missing titles, weak schema, crawl barriers, or thin content.
            Use the score as a snapshot, then read the issue list for action.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold tracking-tight">
            Errors, warnings, and notices
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-[var(--ss-ink-soft)]">
            <li>
              <strong className="text-[var(--ss-ink)]">Errors</strong> —
              high-impact problems that can block indexing, clicks, or trust.
            </li>
            <li>
              <strong className="text-[var(--ss-ink)]">Warnings</strong> —
              important quality issues that often hold rankings back.
            </li>
            <li>
              <strong className="text-[var(--ss-ink)]">Notices</strong> —
              opportunities to strengthen pages for Google and AI search.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold tracking-tight">
            From free report to solution
          </h2>
          <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
            Seeing problems is step one. Fixing them requires website work and
            SEO execution: better structure, content, schema, local signals, and
            technical health. Call ShelfSEO at{" "}
            <a
              href={companyContact.phoneHref}
              className="font-semibold text-[var(--ss-blue)] hover:underline"
            >
              {companyContact.phone}
            </a>{" "}
            or{" "}
            <Link href="/contact" className="font-semibold text-[var(--ss-blue)] hover:underline">
              contact us
            </Link>{" "}
            after your free full report.
          </p>
        </section>

        <section className="flex flex-wrap gap-3 border-t border-[var(--ss-border)] pt-8">
          <Link
            href="/free-seo-report"
            className="inline-flex h-11 items-center rounded-md bg-[var(--ss-blue)] px-4 text-sm font-semibold text-white"
          >
            Free SEO report
          </Link>
          <Link
            href="/free-seo-checker"
            className="inline-flex h-11 items-center rounded-md border border-[var(--ss-border)] px-4 text-sm font-semibold"
          >
            Free SEO checker
          </Link>
          <Link
            href="/seo"
            className="inline-flex h-11 items-center rounded-md px-3 text-sm font-medium text-[var(--ss-blue)]"
          >
            SEO services
          </Link>
        </section>
      </article>
    </MarketingShell>
  );
}
