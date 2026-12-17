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
  description: `ShelfSEO SEO toolkit with ${count} tools. Paste your URL for a free SEO report powered by our toolkit and live SEO API — then fix what matters.`,
});

export default function ToolsPage() {
  return (
    <MarketingShell>
      <PageHero
        eyebrow={`SEO toolkit · ${count} tools`}
        title="Free SEO report powered by our SEO toolkit"
        description={`Customers paste a website URL and get a free report — on-page issues, technical signals, schema gaps, and AI search readiness — backed by ShelfSEO’s ${count}-tool suite and live SEO API when connected.`}
        primaryCta={{ href: "/free-url-test", label: "Get free SEO report" }}
        secondaryCta={{ href: "#toolkit", label: "Browse all tools" }}
        showBuildCue
      />
      <SiteCheckBand id="tools-free-report" compact toolCount={count} />
      <div id="toolkit">
        <ToolsHub embedded />
      </div>
    </MarketingShell>
  );
}
