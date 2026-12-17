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
  path: "/free-seo-report",
  title: "Free SEO Report — Full Website Problem Report (No Signup)",
  description: `Free full SEO report for any website. Paste your URL for SEO score, errors, warnings, notices, on-page, technical, schema, and AI readiness. See every problem free — call ShelfSEO at ${companyContact.phone} for the solution. NYC & nationwide.`,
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
      <PageHero
        eyebrow="Free full SEO report · call us for the solution"
        title={freeReportSlogans.hero}
        description={freeReportSlogans.support}
        primaryCta={{ href: "#site-checker", label: "Get free full report" }}
        secondaryCta={{
          href: companyContact.phoneHref,
          label: `Call ${companyContact.phone}`,
        }}
      />
      <section id="site-checker" className="ss-container scroll-mt-24 py-10 sm:py-14">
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
      <FreeReportSeoBody variant="report" />
    </MarketingShell>
  );
}
