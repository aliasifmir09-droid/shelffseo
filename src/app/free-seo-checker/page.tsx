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
  path: "/free-seo-checker",
  title: "Free SEO Checker — Website SEO Audit Online",
  description: `Free SEO checker online: paste any website URL for a free website SEO audit. SEO score, prioritized errors, warnings, notices. Powered by ShelfSEO’s ${count} tools — then get real website and SEO fixes.`,
});

export default function FreeSeoCheckerPage() {
  return (
    <MarketingShell>
      <PageHero
        eyebrow="Free SEO checker · no signup"
        title="Free SEO checker for any website"
        description={`Analyze your website’s SEO health in seconds. ${freeReportSlogans.vsSoftware}`}
        primaryCta={{ href: "#site-checker", label: "Analyze website" }}
        secondaryCta={{
          href: "/websites/starter",
          label: freeReportSlogans.ctaWebsite,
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
      <FreeReportSeoBody />
    </MarketingShell>
  );
}
