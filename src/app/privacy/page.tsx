import type { Metadata } from "next";
import { MarketingPage } from "@/components/site/marketing-page";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy",
  description:
    "ShelfSEO privacy practices for free URL tests, trial workspaces, and product usage.",
});

export default function PrivacyPage() {
  return (
    <MarketingPage
      eyebrow="Trust"
      title="Privacy"
      description="We collect the minimum needed to run scans and product accounts. Sample demo workspaces use fictional brands such as Lumina Digital."
    >
      <div className="space-y-3 text-sm leading-relaxed text-[#4A5B73]">
        <p className="rounded-2xl border border-[#E8EAF2] bg-white p-4">
          Free URL tests process the URL you submit to return labeled findings.
          Do not submit secrets or private credentials in scan fields.
        </p>
        <p className="rounded-2xl border border-[#E8EAF2] bg-white p-4">
          When live third-party APIs are enabled, prompts and limited code
          context may be sent to those providers under your bound keys. Review
          provider policies before enabling.
        </p>
        <p className="rounded-2xl border border-[#E8EAF2] bg-white p-4">
          Contact support through your ShelfSEO account owner for data deletion
          requests once billing accounts are live.
        </p>
      </div>
    </MarketingPage>
  );
}
