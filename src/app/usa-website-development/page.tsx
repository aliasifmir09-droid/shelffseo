import type { Metadata } from "next";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { NationalLandingView } from "@/components/marketing/national-landing-view";
import { getLanding } from "@/lib/content/national-landings";
import { pageMetadata } from "@/lib/seo/site";

const page = getLanding("/usa-website-development")!;

export const metadata: Metadata = pageMetadata({
  path: page.path,
  title: page.title,
  description: page.description,
});

export default function NationalLandingPage() {
  return (
    <MarketingShell>
      <NationalLandingView page={page} showBuildCue />
    </MarketingShell>
  );
}
