import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/site/marketing-page";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/compare",
  title: "Compare ShelfSEO vs research suites & AI trackers",
  description:
    "ShelfSEO vs research suites — charts vs reviewable SEO fixes that ship.",
});

const rows = [
  {
    capability: "SEO toolkit breadth",
    shelf: "Yes — full research toolkit",
    others: "Strong in classic suites",
  },
  {
    capability: "AI Visibility (10+ engines)",
    shelf: "Yes — matrix + funnel traps",
    others: "Ranking trackers",
  },
  {
    capability: "UCP/ACP + /llms.txt + AXP",
    shelf: "Exclusive",
    others: "Missing / thin",
  },
  {
    capability: "Code diffs + Shopify/GitHub push",
    shelf: "Exclusive · Auto-approve OFF",
    others: "Reports only",
  },
  {
    capability: "Hallucination guard → schema fix",
    shelf: "Yes",
    others: "Alerts without patches",
  },
  {
    capability: "White-label agency digests",
    shelf: "Yes",
    others: "Agency AI portals",
  },
  {
    capability: "Free URL top-of-funnel",
    shelf: "Yes",
    others: "Limited trials",
  },
];

export default function ComparePage() {
  return (
    <MarketingPage
      eyebrow="Compare · buyer checklist"
      title="ShelfSEO vs research suites and ranking trackers"
      description="Same options buyers compare — then execution those suites leave broken: agentic feeds, grounded diffs, and Autopilot with Auto-approve OFF."
      primaryCta={{ href: "/competitive-audit", label: "Open full market audit" }}
    >
      <p className="text-sm text-[#4A5B73]">
        Hiring for a website or app instead? Use the{" "}
        <Link
          href="/compare/website-app-agency"
          className="font-semibold text-[#008CA3] hover:underline"
        >
          website &amp; app agency checklist
        </Link>
        .
      </p>
      <div className="overflow-hidden rounded-xl border border-[#D7E0EE] bg-white shadow-[0_1px_0_rgba(15,23,42,0.04)]">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-[#F4F7FB] text-[11px] uppercase tracking-wide text-[#4A5B73]">
            <tr>
              <th className="px-4 py-3">Capability</th>
              <th className="px-4 py-3">ShelfSEO</th>
              <th className="px-4 py-3">Typical alternative</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.capability} className="border-t border-[#D7E0EE]">
                <td className="px-4 py-3 font-semibold text-[#0B1220]">
                  {row.capability}
                </td>
                <td className="px-4 py-3 text-[#008CA3]">{row.shelf}</td>
                <td className="px-4 py-3 text-[#4A5B73]">{row.others}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-6 text-sm text-[#4A5B73]">
        Ready to switch?{" "}
        <Link href="/pricing" className="font-semibold text-[#008CA3]">
          See pricing
        </Link>{" "}
        or{" "}
        <Link href="/prospect-pitch" className="font-semibold text-[#008CA3]">
          run a prospect pitch
        </Link>
        .
      </p>
    </MarketingPage>
  );
}
