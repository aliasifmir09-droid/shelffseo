import type { Metadata } from "next";
import { OverviewDashboard } from "@/components/product/overview-dashboard";
import { AppShell } from "@/components/site/app-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/overview",
  title: "Visibility overview",
  description:
    "ShelfSEO execution dashboard — Google, AI answers, and commerce visibility with priority fixes.",
  noIndex: true,
});

export default function OverviewPage() {
  return (
    <AppShell title="Visibility overview" hideTitle>
      <OverviewDashboard />
    </AppShell>
  );
}
