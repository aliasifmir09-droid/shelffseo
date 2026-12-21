import type { Metadata } from "next";
import Link from "next/link";
import { LearnArticle } from "@/components/learn/learn-article";
import { companyContact } from "@/lib/content/company-contact";
import { freeReportCluster } from "@/lib/content/free-report-cluster";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/learn/seo-score-explained",
  title: "SEO Score Explained — What 0–100 Means on a Free SEO Report",
  description: `SEO score explained in plain English. Learn what a free SEO report score means, how errors lower it, and when to call ShelfSEO at ${companyContact.phone}.`,
});

export default function SeoScoreExplainedPage() {
  return (
    <LearnArticle
      path="/learn/seo-score-explained"
      eyebrow="Guide · SEO score"
      title="SEO score explained — what your free report number means"
      description="Your free SEO report shows a score out of 100. Here is how to read it, what pulls it down, and when a call to ShelfSEO is the right next step."
    >
      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          What an SEO score is
        </h2>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          {freeReportCluster.glossary[0].d} It is not a Google ranking promise.
          It is a health snapshot of the URL you checked so you can see problems
          before you invest in fixes.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          How to read score ranges
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          <li>
            <strong className="text-[var(--ss-ink)]">80–100</strong> — Strong
            baseline. Still review notices and keep improving content and local
            signals.
          </li>
          <li>
            <strong className="text-[var(--ss-ink)]">55–79</strong> — Needs work.
            Warnings and some errors are likely costing clicks or crawl quality.
          </li>
          <li>
            <strong className="text-[var(--ss-ink)]">Under 55</strong> — Critical
            gaps. Call ShelfSEO for a fix plan before spending on ads or more
            content that a broken foundation will waste.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          What usually lowers the score
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          {freeReportCluster.whyGapsMatter.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          Score first, then call for the solution
        </h2>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          Run the{" "}
          <Link href="/free-seo-checker" className="font-semibold text-[var(--ss-blue)] hover:underline">
            free full SEO report
          </Link>
          , read your score and issue list, then call {companyContact.phone}.
          ShelfSEO turns the score into website and SEO work — the solution, not
          another dashboard.
        </p>
      </section>
    </LearnArticle>
  );
}
