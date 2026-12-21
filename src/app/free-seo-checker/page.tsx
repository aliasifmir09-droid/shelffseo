import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { FreeReportSeoBody } from "@/components/url-test/free-report-seo-body";
import { FreeUrlTest } from "@/components/url-test/free-url-test";
import { companyContact } from "@/lib/content/company-contact";
import { freeReportFaqs, freeReportJsonLd } from "@/lib/seo/free-report";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/free-seo-checker",
  title: "Free SEO checker online",
  description:
    "Free SEO checker for the URL you submit. Log in with one email for one report. Speed numbers appear only when PageSpeed returns a live result.",
});

export default function FreeSeoCheckerPage() {
  const jsonLd = freeReportJsonLd({
    path: "/free-seo-checker",
    name: "Free SEO Checker — ShelfSEO",
    description:
      "Free SEO checker for the public URL you submit. Log in with one email for one report, then call ShelfSEO for the fixes.",
    faqs: freeReportFaqs,
  });

  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="border-b border-[var(--ss-border)] bg-[var(--ss-near-black)] text-white">
        <div className="ss-container py-5 sm:py-6">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5EEAD4]">
            Free SEO checker · 1 email · 1 website
          </p>
          <h1 className="mt-2 max-w-3xl text-2xl font-semibold tracking-tight sm:text-4xl">
            Free SEO checker for the URL you submit
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            This check reads the public page at that URL and lists the problems it finds. Enter the
            website, then log in with your email. One email gets one free report for one website.
          </p>
          <nav aria-label="Related SEO pages" className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
            <Link href="/seo/new-york" className="text-[#5EEAD4]">
              New York SEO
            </Link>
            <Link href="/seo-company-nyc" className="text-[#5EEAD4]">
              NYC SEO company
            </Link>
            <Link href="/nyc-seo-agency" className="text-[#5EEAD4]">
              NYC SEO agency
            </Link>
            <Link href="/national-seo" className="text-[#5EEAD4]">
              National SEO
            </Link>
            <Link href="/seo/seo-audit" className="text-[#5EEAD4]">
              Paid SEO audit
            </Link>
          </nav>
        </div>
      </section>
      <section id="site-checker" className="ss-container scroll-mt-24 py-5 sm:py-8">
        <noscript>
          <div className="ss-card mb-5 p-5 text-sm text-[var(--ss-ink)]">
            <p className="font-semibold">The free checker needs JavaScript and an email login.</p>
            <p className="mt-2 text-[var(--ss-ink-soft)]">
              One email gets one free report for one website. Call {companyContact.phone} or request a
              call-back from the contact page.
            </p>
          </div>
        </noscript>
        <Suspense
          fallback={
            <div className="ss-card p-8 text-sm text-[var(--ss-ink-soft)]">
              <p>Loading free SEO checker…</p>
              <p className="mt-2">If this stays here, call {companyContact.phone}.</p>
            </div>
          }
        >
          <FreeUrlTest />
        </Suspense>
      </section>
      <details className="border-t border-[var(--ss-border)]">
        <summary className="ss-container cursor-pointer list-none py-6 text-sm font-semibold text-[var(--ss-ink)] marker:content-none [&::-webkit-details-marker]:hidden">
          <span className="inline-flex min-h-11 items-center rounded-md border border-[var(--ss-border)] bg-white px-4">
            About this free checker · FAQ & how it works
          </span>
        </summary>
        <FreeReportSeoBody variant="checker" />
      </details>
    </MarketingShell>
  );
}
