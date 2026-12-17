import type { Metadata } from "next";
import { LearnArticle } from "@/components/learn/learn-article";
import { companyContact } from "@/lib/content/company-contact";
import { freeReportCluster } from "@/lib/content/free-report-cluster";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/learn/free-seo-report",
  title: "How to Read a Free SEO Report — Score, Errors, Warnings, Notices",
  description: `Learn how to read a free full SEO report: SEO score, errors, warnings, and notices. Then call ShelfSEO at ${companyContact.phone} for the solution.`,
});

export default function LearnFreeSeoReportPage() {
  return (
    <LearnArticle
      path="/learn/free-seo-report"
      eyebrow="Guide · free SEO report"
      title="How to read a free SEO report — and get the solution"
      description="A free full report lists website problems. Understanding the score and issue types helps you decide what to fix first — or call ShelfSEO to implement the solution."
    >
      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          What a free full SEO report should include
        </h2>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          A useful free SEO report is not a teaser that hides findings. It should
          show an overall SEO score, then a prioritized list of problems: errors
          (fix first), warnings (important), and notices (improvements).
          ShelfSEO’s free report follows that structure so business owners can
          see what is hurting visibility before they call.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          SEO score out of 100
        </h2>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          {freeReportCluster.glossary[0].d} A lower score usually means more
          critical gaps — missing titles, weak schema, crawl barriers, or thin
          content. Use the score as a snapshot, then read the issue list for
          action.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          Errors, warnings, and notices
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          <li>
            <strong className="text-[var(--ss-ink)]">Errors</strong> —{" "}
            {freeReportCluster.glossary[1].d}
          </li>
          <li>
            <strong className="text-[var(--ss-ink)]">Warnings</strong> —{" "}
            {freeReportCluster.glossary[2].d}
          </li>
          <li>
            <strong className="text-[var(--ss-ink)]">Notices</strong> —{" "}
            {freeReportCluster.glossary[3].d}
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          Why website SEO gaps cost customers
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          {freeReportCluster.whyGapsMatter.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          From free report to solution
        </h2>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          Seeing problems is step one. Fixing them requires website work and SEO
          execution. Call ShelfSEO at {companyContact.phone} or contact us after
          your free full report. {freeReportCluster.nycBlock}
        </p>
      </section>
    </LearnArticle>
  );
}
