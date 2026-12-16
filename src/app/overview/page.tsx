import type { Metadata } from "next";
import { Suspense } from "react";
import { OverviewDashboard } from "@/components/product/overview-dashboard";
import { AppShell } from "@/components/site/app-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/overview",
  title: "SEO health overview",
  description:
    "ShelfSEO decision-first overview — health, pages analyzed, critical issues, and fixes ready to review.",
  noIndex: true,
});

export default function OverviewPage() {
  return (
    <AppShell title="SEO health overview" hideTitle>
      <Suspense
        fallback={
          <p className="text-sm text-[var(--ss-slate)]">Loading overview…</p>
        }
      >
        <OverviewDashboard />
      </Suspense>
    </AppShell>
  );
}
