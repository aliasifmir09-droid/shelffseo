import type { Metadata } from "next";
import { CommercialLandingView } from "@/components/marketing/commercial-landing-view";
import { getCommercialLanding } from "@/lib/content/commercial-landings";
import { pageMetadata } from "@/lib/seo/site";

const page = getCommercialLanding("/financial-district-website-design")!;

export const metadata: Metadata = pageMetadata({
  path: page.path,
  title: page.title,
  description: page.description,
});

export default function CommercialLandingPage() {
  return <CommercialLandingView page={page} />;
}
