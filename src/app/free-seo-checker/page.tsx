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
  title: "Free SEO checker and SEO check online",
  description:
    "SEO checker online for one website. Paste a URL, check up to 40 pages, and see site problems plus estimated Google searches, visits, and links. One email covers one website and 4 checks in 30 days.",
});

export default function FreeSeoCheckerPage() {
  const jsonLd = freeReportJsonLd({
    path: "/free-seo-checker",
    name: "SEO checker online — ShelfSEO",
    description:
      "SEO checker online for one website. One email covers one website and 4 free checks in 30 days, then call ShelfSEO for the fixes.",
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
            Free SEO checker
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Use this free SEO checker on one website. It reads the homepage and a sample of other
            pages, lists the site problems, and shows estimated Google searches, visits, and links.
            Log in with your email. One email covers one website and 4 free checks in 30 days.
            ShelfSEO runs this checker from 37-68 74th St, Jackson Heights, NY 11372.
          </p>
          <nav aria-label="Related SEO pages" className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
            <Link href="/queens-seo" className="text-[#5EEAD4]">
              Queens SEO
            </Link>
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
            <Link href="/seo-for-nyc-law-firms" className="text-[#5EEAD4]">
              SEO for New York law firms
            </Link>
          </nav>
        </div>
      </section>
      <section id="site-checker" className="ss-container scroll-mt-24 py-5 sm:py-8">
        <noscript>
          <div className="ss-card mb-5 p-5 text-sm text-[var(--ss-ink)]">
            <p className="font-semibold">The free checker needs JavaScript and an email login.</p>
            <p className="mt-2 text-[var(--ss-ink-soft)]">
              One email covers one website and 4 free checks in 30 days. Call {companyContact.phone} or request a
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
      <section className="border-t border-[var(--ss-border)] bg-white">
        <div className="ss-container max-w-3xl py-10">
          <h2 className="text-2xl font-semibold tracking-tight">What this SEO check online covers</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
            The free SEO checker reads the homepage and a sample of other pages on one website. It
            lists site problems, then shows estimated Google searches, visits, and links for that
            website. After login, keyword search, a competitor lookup, and the latest rank positions are included. Daily rank history stays with a package.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-[var(--ss-ink-soft)]">
            <li className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3">
              One email covers one website and 4 free checks in 30 days.
            </li>
            <li className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3">
              A failed fetch does not use up that free report.
            </li>
            <li className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3">
              ShelfSEO is at {companyContact.addressLine}. Call {companyContact.phone} if you want the fixes done.
            </li>
          </ul>
          <p className="mt-4 text-sm">
            <Link href="/queens-seo" className="font-semibold text-[var(--ss-blue)]">
              Queens SEO
            </Link>
            {" · "}
            <Link href="/seo-company-nyc" className="font-semibold text-[var(--ss-blue)]">
              SEO company NYC
            </Link>
            {" · "}
            <Link href="/seo-for-nyc-law-firms" className="font-semibold text-[var(--ss-blue)]">
              SEO company for lawyers in New York
            </Link>
          </p>
        </div>
      </section>
      <div className="border-t border-[var(--ss-border)]">
        <FreeReportSeoBody variant="checker" />
      </div>
    </MarketingShell>
  );
}
