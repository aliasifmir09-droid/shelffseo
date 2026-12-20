import type { Metadata } from "next";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { GrowthConsole } from "@/components/growth/growth-console";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/growth",
  title: "Automatic SEO growth",
  description:
    "Connect your website. ShelfSEO finds SEO mistakes, writes the fix, and watches later scans so the change stays.",
});

export default function GrowthPage() {
  return (
    <MarketingShell>
      <section className="ss-container py-10">
        <p className="ss-eyebrow">SEO growth</p>
        <h1 className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Connect the website. Find the mistakes. Keep the fixes.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ss-ink-soft)] sm:text-base">
          The site analyzer reads the live page, lists what is wrong, and writes the fix. After the
          fix is applied, a later scan checks that the mistake stayed gone. Page score comes from
          that live read. Rankings are not invented.
        </p>
        <div className="mt-8">
          <GrowthConsole />
        </div>
      </section>
    </MarketingShell>
  );
}
