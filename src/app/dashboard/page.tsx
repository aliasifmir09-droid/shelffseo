import type { Metadata } from "next";
import { Suspense } from "react";
import { CustomerDashboard } from "@/components/dashboard/customer-dashboard";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/dashboard",
  title: "Customer dashboard",
  description:
    "ShelfSEO customer dashboard for SEO audits, website performance, AI visibility, fixes, and project progress.",
  noIndex: true,
});

async function DashboardInner({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  return (
    <CustomerDashboard
      website={params.url || "https://example.com"}
      businessType={params.type || "Business"}
      location={params.location || "United States"}
      services={(params.services || "SEO,Website").split(",").filter(Boolean)}
    />
  );
}

export default function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  return (
    <Suspense
      fallback={
        <div className="ss-container py-20 text-sm text-[var(--ss-ink-soft)]">
          Loading dashboard…
        </div>
      }
    >
      <DashboardInner searchParams={searchParams} />
    </Suspense>
  );
}
