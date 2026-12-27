import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { SampleReportBoard } from "@/components/report/sample-report-board";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/sample-report",
  title: "Sample SEO report — fictional demo data",
  description:
    "A clearly labeled fictional ShelfSEO sample report. Not a live customer workspace. Shows the domain overview layout a free report uses.",
});

export default function SampleReportPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-8">
          <p className="ss-eyebrow">Public product sample · fictional data</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Sample website report
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[var(--ss-ink-soft)]">
            This page uses invented site findings and invented Google figures for a fictional
            website named sample.example. It is not a customer workspace. A real report needs an
            email login.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/free-seo-checker"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Check my website
            </Link>
            <Link
              href="/contact#request-call"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Request a call-back
            </Link>
          </div>
        </div>
      </section>

      <section className="ss-container py-6">
        <SampleReportBoard />
        <p className="mt-6 max-w-3xl text-sm text-[var(--ss-ink-soft)]">
          Client dashboards stay private after login. This public sample exists so you can see the
          report layout without opening a customer account.
        </p>
      </section>
    </MarketingShell>
  );
}
