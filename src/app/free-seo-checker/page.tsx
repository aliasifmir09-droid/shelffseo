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
  title: "Free SEO Checker Online — Website SEO Audit & Full Report",
  description: `Free SEO checker online. Instant website SEO audit with a free full problem report — score, errors, warnings, notices. Call ${companyContact.phone} for ShelfSEO to fix it. No signup to see problems.`,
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
        description={`Check any website for free. ${freeReportSlogans.support}`}
        primaryCta={{ href: "#site-checker", label: "Run free SEO checker" }}
        secondaryCta={{
          href: companyContact.phoneHref,
          label: `Call ${companyContact.phone}`,
        }}
      />
      <section id="site-checker" className="ss-container scroll-mt-24 py-10 sm:py-14">
        <Suspense
          fallback={
            <div className="ss-card p-8 text-sm text-[var(--ss-ink-soft)]">
              Loading free SEO checker…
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
