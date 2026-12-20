import type { Metadata } from "next";
import { MarketingPage } from "@/components/site/marketing-page";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/solutions/agencies",
  title: "White Label SEO Reports for Agencies",
  description:
    "White-label SEO reports and prospect pitches for agencies. Share a before-and-after audit under your name, without a separate client dashboard login.",
});

export default function AgenciesSolutionPage() {
  return (
    <MarketingPage
      eyebrow="Solutions · Agencies"
      title="White-label SEO reports agencies can show in a sales call"
      description="ShelfSEO gives agencies a white-label SEO report they can show under their own name. The report covers what the crawl found, what to fix, and what comes next. It is a client-facing report, not a separate reseller dashboard."
      primaryCta={{ href: "/prospect-pitch", label: "Open prospect pitch" }}
    >
      <div className="mb-8 max-w-3xl space-y-4 text-sm leading-relaxed text-[#4A5B73]">
        <p>
          Agencies use this when a prospect asks for an SEO audit before a sales call. You share a
          before-and-after view of the client website, with the findings written so a business owner
          can follow them.
        </p>
        <p>
          Each client website stays in its own project. The report can carry the agency name on the
          findings, the fixes already shipped, and the work that still needs a decision. Logo and
          outbound email for agency accounts are set up with ShelfSEO before those accounts go live.
        </p>
        <p>
          This is for agencies that need a white-label SEO report and a sales pitch. It is not a
          promise of rankings, and it does not replace the agency’s own client relationship.
        </p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {[
          {
            t: "Prospect pitch workspace",
            d: "Share a before-and-after audit for a client domain during the sales call.",
          },
          {
            t: "White-label SEO report",
            d: "Put your agency name on the findings, shipped fixes, and next steps.",
          },
          {
            t: "Multi-client projects",
            d: "Keep each client website in its own project, with its own scan history.",
          },
          {
            t: "Execution proof",
            d: "Show what the crawl found, what was fixed, and what still needs work.",
          },
        ].map((item) => (
          <li
            key={item.t}
            className="rounded-xl border border-[#D7E0EE] bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.04)]"
          >
            <h2 className="font-semibold text-[#0B1220]">{item.t}</h2>
            <p className="mt-2 text-sm text-[#4A5B73]">{item.d}</p>
          </li>
        ))}
      </ul>
    </MarketingPage>
  );
}
