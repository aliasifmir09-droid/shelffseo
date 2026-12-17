import type { Metadata } from "next";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { NycLandingView } from "@/components/marketing/nyc-landing-view";
import { getNycLanding } from "@/lib/content/nyc-landings";
import { pageMetadata } from "@/lib/seo/site";

const page = getNycLanding("/seo-for-nyc-medical-practices")!;

export const metadata: Metadata = pageMetadata({
  path: page.path,
  title: page.title,
  description: page.description,
});

export default function NycLandingPage() {
  return (
    <MarketingShell>
      <NycLandingView page={page} />
    </MarketingShell>
  );
}
