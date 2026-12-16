import type { Metadata } from "next";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { MarketingGuide } from "@/components/marketing/marketing-guide";
import { getGuidePage } from "@/lib/content/guide-pages";
import { pageMetadata } from "@/lib/seo/site";

const page = getGuidePage("/ai-visibility-approach")!;

export const metadata: Metadata = pageMetadata({
  path: page.path,
  title: page.title,
  description: page.description,
});

export default function Page() {
  return (
    <MarketingShell>
      <MarketingGuide page={page} />
    </MarketingShell>
  );
}
