import type { Metadata } from "next";
import { Suspense } from "react";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { FreeUrlTest } from "@/components/url-test/free-url-test";
import { toolCount } from "@/lib/tools/catalog";
import { pageMetadata } from "@/lib/seo/site";

const count = toolCount();

export const metadata: Metadata = pageMetadata({
  path: "/free-url-test",
  title: "Free SEO report — check your website with our toolkit",
  description: `Paste your website URL for a free SEO report. Powered by ShelfSEO’s ${count}-tool SEO toolkit and live SEO API — see problems, then get help fixing them.`,
});

export default function FreeUrlTestPage() {
  return (
    <MarketingShell>
      <PageHero
        eyebrow={`Free SEO report · ${count} tools`}
        title="Paste your URL. Get a free SEO report."
        description={`Like Semrush-style site checks: enter your website, get clear findings from ShelfSEO’s ${count}-tool toolkit and SEO API, then talk to us about fixes. Demo scans are labeled when live API keys are not connected.`}
        primaryCta={{ href: "#site-checker", label: "Run free report" }}
        secondaryCta={{ href: "/tools", label: `Browse ${count} tools` }}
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
    </MarketingShell>
  );
}
