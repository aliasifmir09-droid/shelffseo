import type { Metadata } from "next";
import { Suspense } from "react";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { FreeReportSeoBody } from "@/components/url-test/free-report-seo-body";
import { FreeUrlTest } from "@/components/url-test/free-url-test";
import { freeReportSlogans } from "@/lib/marketing/slogans";
import { toolCount } from "@/lib/tools/catalog";
import { pageMetadata } from "@/lib/seo/site";

const count = toolCount();

export const metadata: Metadata = pageMetadata({
  path: "/free-seo-report",
  title: "Free SEO Report — Check Your Website Instantly",
  description: `Get a free SEO report for your website. Instant SEO score, errors, warnings, and notices — then hire ShelfSEO for websites and SEO. Better than stopping at a Semrush-style software upsell.`,
});

export default function FreeSeoReportPage() {
  return (
    <MarketingShell>
      <PageHero
        eyebrow={`Free SEO report · ${count}-tool toolkit`}
        title="Free SEO report for your website"
        description={`${freeReportSlogans.support} Run the same free test customers expect from Semrush — then convert problems into a ShelfSEO project.`}
        primaryCta={{ href: "#site-checker", label: "Get free SEO report" }}
        secondaryCta={{ href: "/seo", label: freeReportSlogans.ctaSeo }}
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
      <FreeReportSeoBody />
    </MarketingShell>
  );
}
