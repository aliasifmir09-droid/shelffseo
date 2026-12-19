import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { FreeReportSeoBody } from "@/components/url-test/free-report-seo-body";
import { FreeUrlTest } from "@/components/url-test/free-url-test";
import { companyContact } from "@/lib/content/company-contact";
import { freeReportSlogans } from "@/lib/marketing/slogans";
import { freeReportFaqs, freeReportJsonLd } from "@/lib/seo/free-report";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/free-seo-report",
  title: "Free SEO Report — Log in and analyze one website",
  description: `Log in with one email and get one free SEO report for one website. Paste your URL for SEO score, errors, warnings, notices, on-page, technical, schema, and AI readiness. Call ShelfSEO at ${companyContact.phone} for the solution. NYC & nationwide.`,
});

export default function FreeSeoReportPage() {
  const jsonLd = freeReportJsonLd({
    path: "/free-seo-report",
    name: "Free SEO Report — ShelfSEO",
    description:
      "Free full SEO report of website problems. Call ShelfSEO for the solution.",
    faqs: freeReportFaqs,
  });

  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="border-b border-[var(--ss-border)] bg-[var(--ss-near-black)] text-white">
        <div className="ss-container py-8 sm:py-10">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5EEAD4]">
            Free SEO report · 1 email · 1 website · then contact us
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
            {freeReportSlogans.hero}
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/70 sm:text-base">
            {freeReportSlogans.support}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="#site-checker"
              className="inline-flex min-h-11 items-center rounded-md bg-white px-4 text-sm font-semibold text-[var(--ss-near-black)]"
            >
              Paste your URL below
            </a>
            <Link
              href={companyContact.phoneHref}
              className="inline-flex min-h-11 items-center rounded-md border border-white/20 px-4 text-sm font-semibold text-white"
            >
              Call {companyContact.phone}
            </Link>
            <Link
              href="/contact?intent=seo-opportunity#request-call"
              className="inline-flex min-h-11 items-center rounded-md border border-white/20 px-4 text-sm font-semibold text-white/90"
            >
              Request a call-back
            </Link>
            <Link
              href="/nyc-seo-agency"
              className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-[#93C5FD]"
            >
              SEO in NYC →
            </Link>
          </div>
        </div>
      </section>
      <section id="site-checker" className="ss-container scroll-mt-24 py-8 sm:py-12">
        <Suspense
          fallback={
            <div className="ss-card p-8 text-sm text-[var(--ss-ink-soft)]">
              Loading free SEO report…
            </div>
          }
        >
          <FreeUrlTest />
        </Suspense>
      </section>
      <details className="border-t border-[var(--ss-border)]">
        <summary className="ss-container cursor-pointer list-none py-6 text-sm font-semibold text-[var(--ss-ink)] marker:content-none [&::-webkit-details-marker]:hidden">
          <span className="inline-flex min-h-11 items-center rounded-md border border-[var(--ss-border)] bg-white px-4">
            About this free report · FAQ & how it works
          </span>
        </summary>
        <FreeReportSeoBody variant="report" />
      </details>
    </MarketingShell>
  );
}
