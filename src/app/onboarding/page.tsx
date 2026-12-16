import type { Metadata } from "next";
import { Suspense } from "react";
import { OnboardingForm } from "@/components/onboarding/onboarding-form";
import { MarketingFooter } from "@/components/site/marketing-footer";
import { MarketingHeader } from "@/components/site/marketing-header";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/onboarding",
  title: "Set up your site scan",
  description:
    "Choose country, language, device, and business type before ShelfSEO crawls your public pages.",
});

export default function OnboardingPage() {
  return (
    <div className="min-h-[100svh] bg-[var(--ss-canvas)] text-[var(--ss-ink)]">
      <MarketingHeader />
      <main className="mx-auto max-w-xl px-5 py-14 sm:px-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--ss-brand)]">
          Step 1 of 2
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Scan preferences
        </h1>
        <p className="mt-2 text-sm text-[var(--ss-slate)]">
          One focused setup — then we crawl public pages and prepare your
          overview. Integrations can connect after the first report.
        </p>
        <Suspense
          fallback={
            <p className="mt-8 text-sm text-[var(--ss-slate)]">Loading…</p>
          }
        >
          <OnboardingForm />
        </Suspense>
      </main>
      <MarketingFooter />
    </div>
  );
}
