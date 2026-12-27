import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { SampleToolkitShell } from "@/components/report/sample-toolkit-shell";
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
      <section className="ss-page-hero ss-sample-hero">
        <div className="ss-container py-4">
          <p className="ss-eyebrow">Public product sample · fictional data</p>
          <h1 className="mt-2 max-w-3xl text-2xl font-semibold tracking-tight sm:text-3xl">
            Sample website report
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-white/80">
            Invented site findings and invented Google figures for sample.example. A real report needs an email login.
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link
              href="/free-seo-checker"
              className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-[#0a1220]"
            >
              Check my website
            </Link>
            <Link
              href="/contact#request-call"
              className="rounded-md border border-white/30 px-4 py-2 text-sm font-semibold text-white"
            >
              Request a call-back
            </Link>
          </div>
        </div>
      </section>

      <section className="ss-container ss-sample-board py-4">
        <SampleToolkitShell />
        <p className="mt-6 max-w-3xl text-sm text-[var(--ss-ink-soft)]">
          Client dashboards stay private after login. This public sample exists so you can see the
          report layout without opening a customer account.
        </p>
      </section>
    </MarketingShell>
  );
}
