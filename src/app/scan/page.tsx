import type { Metadata } from "next";
import { Suspense } from "react";
import { ScanProgress } from "@/components/onboarding/scan-progress";
import { MarketingFooter } from "@/components/site/marketing-footer";
import { MarketingHeader } from "@/components/site/marketing-header";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/scan",
  title: "Analyzing your website",
  description:
    "ShelfSEO crawl progress — pages discovered, stages completed, issues found.",
  noIndex: true,
});

export default function ScanPage() {
  return (
    <div className="min-h-[100svh] bg-[var(--ss-canvas)] text-[var(--ss-ink)]">
      <MarketingHeader />
      <main className="mx-auto max-w-2xl px-5 py-14 sm:px-8">
        <Suspense
          fallback={
            <p className="text-sm text-[var(--ss-slate)]">Starting scan…</p>
          }
        >
          <ScanProgress />
        </Suspense>
      </main>
      <MarketingFooter />
    </div>
  );
}
