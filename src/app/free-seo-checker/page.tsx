import type { Metadata } from "next";
import { Suspense } from "react";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { FreeReportSeoBody } from "@/components/url-test/free-report-seo-body";
import { FreeUrlTest } from "@/components/url-test/free-url-test";
import { companyContact } from "@/lib/content/company-contact";
import { freeReportSlogans } from "@/lib/marketing/slogans";
import { freeReportFaqs, freeReportJsonLd } from "@/lib/seo/free-report";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/free-seo-checker",
  title: "Free SEO checker for one website",
  description: `Free SEO checker online. Log in with one email and get one free website SEO report — score, errors, warnings, notices. Call ${companyContact.phone} for ShelfSEO to fix it.`,
});

export default function FreeSeoCheckerPage() {
  const jsonLd = freeReportJsonLd({
    path: "/free-seo-checker",
    name: "Free SEO Checker — ShelfSEO",
    description:
      "Free SEO checker and website SEO audit online. Full problem report free — call ShelfSEO for the solution.",
    faqs: freeReportFaqs,
  });

  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="Free SEO checker · website SEO audit online"
        title="Free SEO checker — full website problem report"
        description={freeReportSlogans.support}
        primaryCta={{ href: "#site-checker", label: "Run free SEO checker" }}
        secondaryCta={{
          href: companyContact.phoneHref,
          label: `Call ${companyContact.phone}`,
        }}
      />
      <section id="site-checker" className="ss-container scroll-mt-24 py-10 sm:py-14">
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
      <FreeReportSeoBody variant="checker" />
    </MarketingShell>
  );
}
