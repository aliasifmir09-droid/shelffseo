import type { Metadata } from "next";
import { Suspense } from "react";
import { AuditScreen } from "@/components/product/audit-screen";
import { AppShell } from "@/components/site/app-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/audit",
  title: "Site health audit",
  description:
    "ShelfSEO audit — crawl, schema, metadata, and performance issues with evidence and fixes.",
  noIndex: true,
});

async function Body({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  return <AuditScreen initialCategory={category} />;
}

export default function AuditPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <AppShell title="Audit" hideTitle>
      <Suspense fallback={<p className="text-sm text-[var(--ss-slate)]">Loading…</p>}>
        <Body searchParams={searchParams} />
      </Suspense>
    </AppShell>
  );
}
