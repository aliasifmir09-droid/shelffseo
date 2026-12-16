import type { Metadata } from "next";
import { MarketingPage } from "@/components/site/marketing-page";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/solutions/agencies",
  title: "Agencies — white-label digests & prospect pitch",
  description:
    "ShelfSEO for agencies — white-label digests, prospect pitch, multi-project hubs.",
});

export default function AgenciesSolutionPage() {
  return (
    <MarketingPage
      eyebrow="Solutions · Agencies"
      title="Win clients with Before vs After — not another dashboard login"
      description="Otterly and Surfacd sell portals. ShelfSEO gives agencies prospect pitch links, white-label win digests, and diffs you can show in the sales call."
      primaryCta={{ href: "/prospect-pitch", label: "Open prospect pitch" }}
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {[
          {
            t: "Prospect pitch workspace",
            d: "Shareable Before/After audit + live diff preview for any domain.",
          },
          {
            t: "White-label weekly digest",
            d: "Your logo/name on citation wins, shipped diffs, and attributed orders.",
          },
          {
            t: "Multi-project hub",
            d: "Semrush-style Projects rail for each client storefront.",
          },
          {
            t: "Execution proof",
            d: "Bot crawl → revenue attribution samples clients actually care about.",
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
