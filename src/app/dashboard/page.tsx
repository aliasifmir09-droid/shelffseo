import type { Metadata } from "next";
import { Suspense } from "react";
import { CustomerDashboard } from "@/components/dashboard/customer-dashboard";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/dashboard",
  title: "SEO and AI visibility dashboard",
  description:
    "ShelfSEO dashboard showing detected issues, recommended fixes, work in progress, and verified results.",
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
      website={params.url || "https://acme-business.example"}
      businessType={params.type || "Local business"}
      location={params.location || "US"}
      services={(params.services || "SEO").split(",").filter(Boolean)}
      initialTab={params.tab || "overview"}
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
