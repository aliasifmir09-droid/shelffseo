import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/sample-report",
  title: "Sample SEO report — fictional demo data",
  description:
    "A clearly labeled fictional ShelfSEO sample report. Not a live customer workspace. Shows Detected → Recommended → In progress → Verified.",
});

const findings = [
  {
    severity: "Critical",
    title: "Duplicate title tags on category templates",
    before: "14 URLs share the same title",
    after: "Unique titles by category + pagination rule",
    state: "Verified",
  },
  {
    severity: "High",
    title: "Missing Product/Offer schema on PDP template",
    before: "0 structured Offer fields on sample PDPs",
    after: "Offer + availability fields on primary template",
    state: "In progress",
  },
  {
    severity: "High",
    title: "Mobile LCP above target on homepage",
    before: "LCP 4.1s (lab sample)",
    after: "Image priority + font subset planned",
    state: "Recommended",
  },
];

export default function SampleReportPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Public product sample · fictional data</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Sample Retail Co. — demo SEO report
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            This page uses invented data for a fictional account named Sample Retail Co. It is not
            a customer workspace and does not contain live client information. A real report needs an
            email login. One email gets one free report for one website.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/audit"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Analyze my website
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

      <section className="ss-container py-14">
        <div className="grid gap-4 sm:grid-cols-4">
          {[
            ["Detected", "7 sample issues"],
            ["Recommended", "3 prioritized fixes"],
            ["In progress", "1 template change"],
            ["Verified", "1 re-scan confirmed"],
          ].map(([label, detail]) => (
            <div
              key={label}
              className="rounded-xl border border-[var(--ss-border)] bg-white p-4"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ss-teal)]">
                {label}
              </p>
              <p className="mt-2 text-sm font-medium text-[var(--ss-ink)]">{detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-[var(--ss-border)] bg-white">
          <div className="border-b border-[var(--ss-border)] bg-[var(--ss-bg)] px-5 py-4">
            <p className="text-sm font-semibold">Sample Retail Co. · sample.example</p>
            <p className="mt-1 text-xs text-[var(--ss-ink-soft)]">
              Fictional workspace · 24 sample URLs · last demo scan labeled for illustration only
            </p>
          </div>
          <ul className="divide-y divide-[var(--ss-border)]">
            {findings.map((item) => (
              <li key={item.title} className="grid gap-3 px-5 py-5 md:grid-cols-[1fr_auto]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ss-critical)]">
                    {item.severity}
                  </p>
                  <h2 className="mt-1 text-base font-semibold tracking-tight">{item.title}</h2>
                  <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
                    Before: {item.before}
                  </p>
                  <p className="mt-1 text-sm text-[var(--ss-ink-soft)]">After: {item.after}</p>
                </div>
                <p className="self-start rounded-md border border-[var(--ss-border)] px-3 py-1.5 text-xs font-semibold">
                  {item.state}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 max-w-3xl text-sm text-[var(--ss-ink-soft)]">
          Client dashboards stay private after onboarding. This public sample exists so prospects
          can understand the reporting model without seeing a fake customer environment at
          /pages or /dashboard.
        </p>
      </section>
    </MarketingShell>
  );
}
