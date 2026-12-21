import type { Metadata } from "next";
import Link from "next/link";
import { LearnArticle } from "@/components/learn/learn-article";
import { companyContact } from "@/lib/content/company-contact";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/learn/free-seo-checker-comparison",
  title: "Free SEO Checker Comparison — What a Better Free Report Includes",
  description: `Free SEO checker comparison checklist: score, category bars, passed checks, fix-first queue, full problem list, and a call path for solutions. See why ShelfSEO’s free full report is built to convert — call ${companyContact.phone}.`,
});

export default function FreeSeoCheckerComparisonPage() {
  return (
    <LearnArticle
      path="/learn/free-seo-checker-comparison"
      eyebrow="Guide · free SEO checker comparison"
      title="Free SEO checker comparison — what better looks like"
      description="Most free SEO checkers stop at a score and a software upsell. Use this checklist to judge any free report — including ShelfSEO’s."
    >
      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          What every strong free SEO checker should include
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[var(--ss-border)]">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-[var(--ss-near-black)] text-white">
              <tr>
                <th className="px-4 py-3">Feature</th>
                <th className="px-4 py-3">Typical free tools</th>
                <th className="px-4 py-3">ShelfSEO free full report</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Overall SEO score /100", "Usually yes", "Yes"],
                ["Errors / warnings / notices", "Often", "Yes"],
                ["Category scores (6 areas)", "Modern tools yes", "Yes"],
                ["What’s already working", "Often", "Yes"],
                ["Fix-these-first queue", "Often", "Yes"],
                ["Full problem text free", "Often gated", "Yes — after email login"],
                ["Download PDF report", "Often PDF", "Yes — free PDF download"],
                [
                  "AI feed readiness (UCP/ACP, /llms.txt, feed attrs)",
                  "Rare / paid add-on",
                  "Yes — inline in free report",
                ],
                [
                  "Core Web Vitals / mobile performance",
                  "Often yes",
                  "Yes — LCP · INP · CLS",
                ],
                [
                  "Live robots.txt + sitemap + /llms.txt",
                  "Often robots/sitemap",
                  "Yes — plus AI crawler rules",
                ],
                ["Next step", "Software subscribe", "Call for solution"],
                ["Website rebuild path", "Rare", "Starter website offer"],
                ["NYC / nationwide agency", "Rare", "Yes — real phone"],
              ].map((row) => (
                <tr key={row[0]} className="border-t border-[var(--ss-border)]">
                  <td className="px-4 py-3 font-medium">{row[0]}</td>
                  <td className="px-4 py-3 text-[var(--ss-ink-soft)]">{row[1]}</td>
                  <td className="px-4 py-3 text-[var(--ss-ink-soft)]">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          Why ShelfSEO’s free report is different
        </h2>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          We match the report layout people expect from modern free checkers —
          score, categories, passed checks, prioritized fixes — then we do what
          software tools will not:{" "}
          <strong className="text-[var(--ss-ink)]">
            fix the website and run SEO when you call
          </strong>
          . Start at the{" "}
          <Link href="/free-seo-checker" className="font-semibold text-[var(--ss-blue)] hover:underline">
            free SEO report
          </Link>{" "}
          or{" "}
          <Link href="/free-seo-checker" className="font-semibold text-[var(--ss-blue)] hover:underline">
            free SEO checker
          </Link>
          , then call {companyContact.phone}.
        </p>
      </section>
    </LearnArticle>
  );
}
