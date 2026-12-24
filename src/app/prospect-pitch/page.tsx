import type { Metadata } from "next";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { ProspectPitchPage } from "@/components/prospect/prospect-pitch-page";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/prospect-pitch",
  title: "Free prospect pitch — Before vs After",
  description:
    "Shareable Before vs After SEO + Agent Readiness pitch for agencies. ShelfSEO exclusives research suites and GEO trackers miss.",
});

export default function Page() {
  return (
    <MarketingShell>
      <section className="ss-container py-8 sm:py-10">
        <ProspectPitchPage />
      </section>
    </MarketingShell>
  );
}
