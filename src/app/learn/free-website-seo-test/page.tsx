import type { Metadata } from "next";
import Link from "next/link";
import { LearnArticle } from "@/components/learn/learn-article";
import { companyContact } from "@/lib/content/company-contact";
import { freeReportCluster } from "@/lib/content/free-report-cluster";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/learn/free-website-seo-test",
  title: "Free Website SEO Test Checklist — Before & After Your Report",
  description: `Free website SEO test checklist. Prepare your URL, run ShelfSEO’s free full report, then call ${companyContact.phone} for fixes. Covers on-page, technical, and AI readiness.`,
});

export default function FreeWebsiteSeoTestPage() {
  return (
    <LearnArticle
      path="/learn/free-website-seo-test"
      eyebrow="Guide · free website SEO test"
      title="Free website SEO test checklist"
      description="Use this checklist before and after ShelfSEO’s free full SEO report so you get a clear problem list — and know when to call for the solution."
    >
      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          Before you run the free website SEO test
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          <li>Pick the homepage or a money page (service, product, or location page).</li>
          <li>Use the live public URL (https), not a staging link behind a password.</li>
          <li>Have your phone ready — the report ends with a call path for solutions.</li>
          <li>
            Open the{" "}
            <Link href="/free-seo-checker" className="font-semibold text-[var(--ss-blue)] hover:underline">
              free SEO report
            </Link>{" "}
            or{" "}
            <Link href="/free-seo-checker" className="font-semibold text-[var(--ss-blue)] hover:underline">
              free SEO checker
            </Link>
            .
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          During the free test — what to capture
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          <li>Your SEO score out of 100</li>
          <li>Count of errors, warnings, and notices</li>
          <li>The top three problems that affect customers or Google visibility</li>
          <li>Whether the site itself may need a rebuild vs SEO-only fixes</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          Areas the free website SEO test reviews
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {freeReportCluster.checks.map((item) => (
            <li key={item.t} className="rounded-md border border-[var(--ss-border)] p-3">
              <p className="text-sm font-semibold">{item.t}</p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ss-ink-soft)]">
                {item.d}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          After the free website SEO test
        </h2>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          Call ShelfSEO at {companyContact.phone} with your URL and top issues.
          We turn the free problem report into a website and SEO solution plan.
          {freeReportCluster.nycBlock}
        </p>
      </section>
    </LearnArticle>
  );
}
