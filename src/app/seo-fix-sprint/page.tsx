import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/marketing/lead-form";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/seo-fix-sprint",
  title: "SEO Fix Sprint",
  description:
    "Fixed-scope SEO remediation: page-by-page findings, technical fixes, metadata, schema, internal links, performance, and a re-scan report.",
});

export default function SeoFixSprintPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container grid gap-10 py-14 lg:grid-cols-2">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <div>
            <p className="ss-eyebrow">SEO Fix Sprint · from $500–$1,500</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              Fix my SEO problems
            </h1>
            <p className="mt-5 text-lg text-[var(--ss-ink-soft)]">
              A fixed-scope sprint for existing websites: diagnose, prioritize, implement the
              highest-impact fixes, and re-scan so you can see what changed.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-[var(--ss-ink-soft)]">
              {[
                "Page-by-page findings",
                "Technical fixes",
                "Metadata",
                "Schema",
                "Internal links",
                "Performance",
                "Re-scan report",
              ].map((item) => (
                <li key={item} className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] px-4 py-3">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#request"
                className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Fix my SEO problems
              </Link>
              <Link
                href="/audit"
                className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
              >
                Analyze my website first
              </Link>
            </div>
          </div>
          <div id="request" className="ss-card scroll-mt-24 p-6">
            <h2 className="text-lg font-semibold tracking-tight">Request an SEO Fix Sprint</h2>
            <p className="mt-2 text-sm text-[var(--ss-ink-soft)]">
              Final price depends on issue volume and access. Work starts after written scope and
              deposit.
            </p>
            <div className="mt-5">
              <LeadForm path="seo" intent="seo-fix-sprint" submitLabel="Fix my SEO problems" />
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
