import type { Metadata } from "next";
import Link from "next/link";
import { AuditIntake } from "@/components/dashboard/audit-intake";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { SiteCheckBand } from "@/components/marketing/site-check-band";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/audit",
  title: "Free SEO audit & website check — NYC SEO company",
  description:
    "Paste your website URL for a free SEO problem scan from ShelfSEO, an NYC SEO company — score, issues, and clear next steps. Paid audits start at $99–$249.",
});

const steps = [
  {
    title: "1. Enter your URL",
    detail: "Log in with your email. One email gets one free report.",
  },
  {
    title: "2. See the problems",
    detail: "The scan reads the public page and lists the problems found on that URL.",
  },
  {
    title: "3. Call us to fix it",
    detail: "A specialist follows up within one business day if you request a call.",
  },
];

const checked = [
  "Title and meta description issues",
  "Indexability signals (robots, canonical patterns where visible)",
  "Heading structure and thin-page signals",
  "Mobile / performance heuristics",
  "Basic structured-data presence",
  "Obvious conversion blockers on key templates",
];

export default function AuditPage() {
  return (
    <MarketingShell>
      <SiteCheckBand id="instant-site-check" />
      <section className="ss-page-hero">
        <div className="ss-container py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Free website and SEO check · NYC SEO company</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            See the top three problems affecting your website visibility
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            Log in with your email for one free SEO report on one website. ShelfSEO is an SEO
            company in NYC. After the report, we can follow up with an audit, Website Starter, SEO
            Fix Sprint, or monthly options.
          </p>
          <p className="mt-4 max-w-2xl text-sm text-[var(--ss-ink-soft)]">
            Need SEO in NYC after the check?{" "}
            <Link href="/nyc-seo-agency" className="font-medium text-[var(--ss-ink)]">
              See our NYC SEO company programs
            </Link>
            . We respond within one business day. See our{" "}
            <Link href="/privacy" className="font-medium text-[var(--ss-ink)]">
              privacy policy
            </Link>{" "}
            for how form data is stored.
          </p>
        </div>
      </section>

      <section className="border-b border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container grid gap-4 py-10 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.title} className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
              <h2 className="font-semibold tracking-tight">{step.title}</h2>
              <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ss-container grid gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <AuditIntake />
        </div>
        <div className="space-y-6">
          <div className="rounded-xl border border-[var(--ss-border)] bg-white p-6">
            <h2 className="text-lg font-semibold tracking-tight">What the free result includes</h2>
            <ul className="mt-4 space-y-2 text-sm text-[var(--ss-ink-soft)]">
              <li>• A score and the problems found on that website</li>
              <li>• Plain-language notes on titles, pages, and speed signals</li>
              <li>• A next step: fix, starter website, or paid audit</li>
            </ul>
            <p className="mt-4 text-sm text-[var(--ss-ink-soft)]">
              The free report is automated and saved to your account. A specialist reviews paid
              audits before recommendations become a scoped proposal.
            </p>
          </div>
          <div className="rounded-xl border border-[var(--ss-border)] bg-white p-6">
            <h2 className="text-lg font-semibold tracking-tight">What we check</h2>
            <ul className="mt-4 space-y-2 text-sm text-[var(--ss-ink-soft)]">
              {checked.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-navy)] p-6 text-white">
            <h2 className="text-lg font-semibold tracking-tight">Free vs paid audit</h2>
            <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <p className="font-semibold text-[var(--ss-teal)]">Free check</p>
                <p className="mt-2 text-white/75">
                  One logged-in report for one website. Good for deciding whether to fix, rebuild,
                  or go deeper.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[var(--ss-teal)]">Paid audit · $99–$249</p>
                <p className="mt-2 text-white/75">
                  Full public crawl summary, prioritized backlog, and fixed-price repair options
                  reviewed by a specialist.
                </p>
              </div>
            </div>
            <Link
              href="/seo/seo-audit"
              className="mt-5 inline-flex text-sm font-semibold text-white underline-offset-2 hover:underline"
            >
              Paid SEO audit details →
            </Link>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/free-seo-report"
              className="inline-flex text-sm font-semibold text-[var(--ss-blue)]"
            >
              Free full SEO report →
            </Link>
            <Link
              href="/nyc-seo-agency"
              className="inline-flex text-sm font-semibold text-[var(--ss-blue)]"
            >
              SEO in NYC →
            </Link>
            <Link
              href="/sample-report"
              className="inline-flex text-sm font-semibold text-[var(--ss-blue)]"
            >
              Sample report →
            </Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
