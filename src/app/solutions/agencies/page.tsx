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
      description="ShelfSEO gives agencies prospect pitch links, white-label findings, and a before-and-after view of a client site. The report is built to be shown to the client."
      primaryCta={{ href: "/prospect-pitch", label: "Open prospect pitch" }}
    >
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
