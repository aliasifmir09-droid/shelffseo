import type { Metadata } from "next";
import { MarketingPage } from "@/components/site/marketing-page";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/security",
  title: "Security & data handling",
  description:
    "How ShelfSEO handles scans, secrets, Auto-approve OFF defaults, and third-party API usage.",
});

export default function SecurityPage() {
  return (
    <MarketingPage
      eyebrow="Trust"
      title="Security & data handling"
      description="Clear defaults for commerce teams evaluating ShelfSEO: least privilege, reviewable changes, and no invented credentials."
    >
      <ul className="space-y-3 text-sm text-[#4A5B73]">
        <li className="rounded-2xl border border-[#E8EAF2] bg-white p-4">
          <strong className="text-[#0B1220]">Auto-approve OFF</strong> — deploys
          require human approval before Shopify/GitHub execution.
        </li>
        <li className="rounded-2xl border border-[#E8EAF2] bg-white p-4">
          <strong className="text-[#0B1220]">Secrets</strong> — DataForSEO /
          OpenRouter keys stay in environment config; sample mode runs without
          them.
        </li>
        <li className="rounded-2xl border border-[#E8EAF2] bg-white p-4">
          <strong className="text-[#0B1220]">Scans</strong> — free URL checks are
          SSRF-safe demos until live APIs are bound; we do not invent payment IDs
          or credentials in diffs.
        </li>
      </ul>
    </MarketingPage>
  );
}
