import type { Metadata } from "next";
import { FreeTrialOverview } from "@/components/dashboard/free-trial-overview";
import { AppShell } from "@/components/site/app-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/projects",
  title: "Free trial dashboard (sample)",
  description:
    "Labeled sample free-trial workspace — not the ShelfSEO marketing homepage. Use /free-url-test for a public scan.",
  noIndex: true,
});

export default function ProjectsPage() {
  return (
    <AppShell title="Projects" hideTitle>
      <FreeTrialOverview />
    </AppShell>
  );
}
