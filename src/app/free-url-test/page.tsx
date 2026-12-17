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
  path: "/free-url-test",
  title: "Free SEO Report & Website SEO Checker (No Signup)",
  description: `Free SEO checker and website SEO report — paste your URL for a score, errors, warnings, and notices. ${count}-tool toolkit + live SEO API. Then get website development or SEO fixes from ShelfSEO — not another software subscription.`,
});

export default function FreeUrlTestPage() {
  return (
    <MarketingShell>
      <PageHero
        eyebrow={`Free SEO checker · ${count} tools`}
        title={freeReportSlogans.hero}
        description={freeReportSlogans.support}
        primaryCta={{ href: "#site-checker", label: "Run free SEO report" }}
        secondaryCta={{ href: "/websites/starter", label: "Starter website" }}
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
