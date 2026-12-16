import type { Metadata } from "next";
import { MarketingPage } from "@/components/site/marketing-page";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/solutions/brands",
  title: "DTC brands — Google & AI shopping presence",
  description:
    "ShelfSEO for DTC brands — US Google presence, AI shopping, hallucination guard.",
});

export default function BrandsSolutionPage() {
  return (
    <MarketingPage
      eyebrow="Solutions · DTC brands"
      title="Own Google and AI answers without a full SEO team"
      description="Get Semrush-breadth research, AI Visibility across 10+ engines, and Autopilot that ships grounded fixes — Auto-approve OFF so brand ops stay in control."
      primaryCta={{ href: "/workspace", label: "Open brand workspace" }}
    >
      <ul className="space-y-3 text-sm text-[#4A5B73]">
        <li className="rounded-xl border border-[#D7E0EE] bg-white px-4 py-3 shadow-[0_1px_0_rgba(15,23,42,0.04)]">
          Hallucination guard when AI invents prices or return windows
        </li>
        <li className="rounded-xl border border-[#D7E0EE] bg-white px-4 py-3 shadow-[0_1px_0_rgba(15,23,42,0.04)]">
          Funnel-stage visibility so comparison traps become conversion pages
        </li>
        <li className="rounded-xl border border-[#D7E0EE] bg-white px-4 py-3 shadow-[0_1px_0_rgba(15,23,42,0.04)]">
          Local AI + Map Pack grids for multi-city brands
        </li>
      </ul>
    </MarketingPage>
  );
}
