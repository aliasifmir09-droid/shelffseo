import type { Metadata } from "next";
import Link from "next/link";
import { LearnArticle } from "@/components/learn/learn-article";
import { companyContact } from "@/lib/content/company-contact";
import { freeReportCluster } from "@/lib/content/free-report-cluster";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/learn/website-seo-audit",
  title: "Website SEO Audit Checklist — What a Full Audit Should Include",
  description: `Website SEO audit checklist: on-page, technical, schema, local, and AI readiness. Start with ShelfSEO’s free full problem report, then call ${companyContact.phone} for a full audit and fixes.`,
});

export default function WebsiteSeoAuditLearnPage() {
  return (
    <LearnArticle
      path="/learn/website-seo-audit"
      eyebrow="Guide · website SEO audit"
      title="What a website SEO audit should include"
      description="A free single-URL report shows problems fast. A full website SEO audit goes deeper across the site. Here is the checklist — and how ShelfSEO bridges both."
    >
      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          Free report vs full website SEO audit
        </h2>
        <p className="text-base leading-relaxed text-[var(--ss-ink-soft)]">
          The{" "}
          <Link href="/free-seo-checker" className="font-semibold text-[var(--ss-blue)] hover:underline">
            free SEO report
          </Link>{" "}
          gives you a prioritized problem list for the URL you paste. A full
          website SEO audit reviews more pages, site architecture, content gaps,
          local presence, and a scoped fix plan. Start free. Call{" "}
          {companyContact.phone} when you want the full audit and implementation.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          Website SEO audit checklist
        </h2>
        <ul className="space-y-3">
          {freeReportCluster.checks.map((item) => (
            <li key={item.t} className="border-b border-[var(--ss-border)] pb-3">
              <p className="font-semibold tracking-tight">{item.t}</p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                {item.d}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          Who needs a website SEO audit
        </h2>
        <div className="space-y-3">
          {freeReportCluster.audiences.map((item) => (
            <div key={item.t}>
              <p className="font-semibold">{item.t}</p>
              <p className="text-sm leading-relaxed text-[var(--ss-ink-soft)]">
                {item.d}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          After the audit — solution path
        </h2>
        <ol className="list-decimal space-y-2 pl-5 text-base leading-relaxed text-[var(--ss-ink-soft)]">
          {freeReportCluster.afterCall.map((item) => (
            <li key={item.t}>
              <strong className="text-[var(--ss-ink)]">{item.t}.</strong> {item.d}
            </li>
          ))}
        </ol>
      </section>
    </LearnArticle>
  );
}
