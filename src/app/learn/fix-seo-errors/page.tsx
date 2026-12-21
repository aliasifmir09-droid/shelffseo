import type { Metadata } from "next";
import Link from "next/link";
import { LearnArticle } from "@/components/learn/learn-article";
import { companyContact } from "@/lib/content/company-contact";
import { freeReportCluster } from "@/lib/content/free-report-cluster";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/learn/fix-seo-errors",
  title: "How to Prioritize SEO Errors — Fix Order After a Free Report",
  description: `How to prioritize SEO errors, warnings, and notices after a free SEO report. Call ShelfSEO at ${companyContact.phone} when you want the fix done for you.`,
});

export default function FixSeoErrorsPage() {
  return (
    <LearnArticle
      path="/learn/fix-seo-errors"
      eyebrow="Guide · fix SEO errors"
      title="How to prioritize SEO errors after your free report"
      description="A long issue list is overwhelming. Use this fix order so you protect rankings and leads — or call ShelfSEO to implement the solution."
    >
      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          Fix order that protects growth
        </h2>
        <ol className="list-decimal space-y-3 pl-5 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          <li>
            <strong className="text-[var(--ss-ink)]">Errors first</strong> —{" "}
            {freeReportCluster.glossary[1].d}
          </li>
          <li>
            <strong className="text-[var(--ss-ink)]">Then warnings</strong> —{" "}
            {freeReportCluster.glossary[2].d}
          </li>
          <li>
            <strong className="text-[var(--ss-ink)]">Then notices</strong> —{" "}
            {freeReportCluster.glossary[3].d}
          </li>
          <li>
            <strong className="text-[var(--ss-ink)]">Re-scan</strong> — Run the{" "}
            <Link href="/free-seo-checker" className="font-semibold text-[var(--ss-blue)] hover:underline">
              free SEO report
            </Link>{" "}
            again after major fixes to confirm movement.
          </li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          Common high-priority problem areas
        </h2>
        <ul className="space-y-3">
          {freeReportCluster.checks.slice(0, 6).map((item) => (
            <li key={item.t}>
              <p className="font-semibold">{item.t}</p>
              <p className="text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                {item.d}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          When to stop DIY and call ShelfSEO
        </h2>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          If errors involve site structure, schema across many pages, local
          multi-location cleanup, or a site that needs a rebuild, DIY burns time.
          Call {companyContact.phone}. We review your free report and map
          website + SEO work to the issues that matter most.
        </p>
      </section>
    </LearnArticle>
  );
}
