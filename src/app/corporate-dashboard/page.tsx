import type { Metadata } from "next";
import { Suspense } from "react";
import { CorporateDashboard } from "@/components/dashboard/corporate-dashboard";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/corporate-dashboard",
  title: "Corporate dashboard sample",
  description:
    "Sample ShelfSEO corporate dashboard with executive, marketing, and technical reporting views.",
  noIndex: true,
});

async function Inner({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  return <CorporateDashboard initialTab={params.tab || "executive-summary"} />;
}

export default function CorporateDashboardPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  return (
    <Suspense
      fallback={
        <div className="ss-container py-20 text-sm text-[var(--ss-ink-soft)]">
          Loading corporate dashboard…
        </div>
      }
    >
      <Inner searchParams={searchParams} />
    </Suspense>
  );
}
