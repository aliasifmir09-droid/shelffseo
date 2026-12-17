import type { Metadata } from "next";
import { Suspense } from "react";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { FreeUrlTest } from "@/components/url-test/free-url-test";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/free-url-test",
  title: "Free website SEO check — find problems on your site",
  description:
    "Paste your website URL free. ShelfSEO shows SEO problems holding you back — titles, technical signals, schema gaps, and AI search readiness — then help you fix them.",
});

export default function FreeUrlTestPage() {
  return (
    <MarketingShell>
      <PageHero
        eyebrow="Free website SEO check"
        title="Paste your URL. See what’s blocking traffic."
        description="Like Semrush-style site checks: enter your website, get clear problem findings, then talk to ShelfSEO about fixes. Demo scans are labeled when live crawl keys are not connected."
        primaryCta={{ href: "#site-checker", label: "Run the free check" }}
        secondaryCta={{ href: "/sample-report", label: "View sample report" }}
      />
      <section id="site-checker" className="ss-container scroll-mt-24 py-10 sm:py-14">
        <Suspense
          fallback={
            <div className="ss-card p-8 text-sm text-[var(--ss-ink-soft)]">
              Loading free site check…
            </div>
          }
        >
          <FreeUrlTest />
        </Suspense>
      </section>
    </MarketingShell>
  );
}
