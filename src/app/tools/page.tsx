import type { Metadata } from "next";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { SiteCheckBand } from "@/components/marketing/site-check-band";
import { ToolsHub } from "@/components/tools/tools-hub";
import { toolCount } from "@/lib/tools/catalog";
import { pageMetadata } from "@/lib/seo/site";

const count = toolCount();

export const metadata: Metadata = pageMetadata({
  path: "/tools",
  title: `${count} SEO tools`,
  description: `Open every ShelfSEO tool. ${count} tools for keywords, rankings, audits, content, local SEO, and AI search. Sample figures stay labeled until the ranking API is connected.`,
});

export default function ToolsPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-[var(--ss-bg)]">
        <div className="ss-container py-6 sm:py-8">
          <p className="ss-eyebrow">SEO toolkit · {count} tools</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--ss-ink)] sm:text-4xl">
            All {count} SEO tools
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ss-ink-soft)] sm:text-base">
            Every tool is listed on this page. Open a card to use it. Rank, keyword, and backlink
            tools show sample figures until the ranking API is connected, and those figures stay
            labeled.
          </p>
        </div>
      </section>
      <div id="toolkit">
        <ToolsHub embedded />
      </div>
      <SiteCheckBand id="tools-free-report" compact toolCount={count} />
    </MarketingShell>
  );
}
