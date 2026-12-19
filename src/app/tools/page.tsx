import type { Metadata } from "next";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { PageHero } from "@/components/marketing/page-hero";
import { SiteCheckBand } from "@/components/marketing/site-check-band";
import { ToolsHub } from "@/components/tools/tools-hub";
import { toolCount } from "@/lib/tools/catalog";
import { pageMetadata } from "@/lib/seo/site";

const count = toolCount();

export const metadata: Metadata = pageMetadata({
  path: "/tools",
  title: `${count} SEO tools + free website report`,
  description: `ShelfSEO SEO toolkit with ${count} tools. Paste your URL for a free report that reads the live page. Rank and keyword tools stay labeled sample until the ranking API is connected.`,
});

export default function ToolsPage() {
  return (
    <MarketingShell>
      <PageHero
        eyebrow={`SEO toolkit · ${count} tools`}
        title="Free SEO report powered by our SEO toolkit"
        description={`Paste a website URL for a free report of on-page issues, technical signals, and schema gaps. The ${count} research tools are listed separately, and any sample figures are labeled.`}
        primaryCta={{ href: "/free-seo-report", label: "Get free full report" }}
        secondaryCta={{ href: "/contact", label: "Call for solution" }}
        showBuildCue
      />
      <SiteCheckBand id="tools-free-report" compact toolCount={count} />
      <div id="toolkit">
        <ToolsHub embedded />
      </div>
    </MarketingShell>
  );
}
