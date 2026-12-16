import type { Metadata } from "next";
import { Suspense } from "react";
import { FixesQueue } from "@/components/product/fixes-queue";
import { AppShell } from "@/components/site/app-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/fixes",
  title: "Fix queue — reviewable diffs",
  description:
    "ShelfSEO fixes — priority queue, code diffs, approvals, and rollbacks with Auto-approve OFF.",
  noIndex: true,
});

async function Body({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; focus?: string }>;
}) {
  const { tab, focus } = await searchParams;
  return <FixesQueue initialTab={tab || "recommended"} focusId={focus} />;
}

export default function FixesPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; focus?: string }>;
}) {
  return (
    <AppShell title="Fixes" hideTitle>
      <Suspense fallback={<p className="text-sm text-[var(--ss-slate)]">Loading…</p>}>
        <Body searchParams={searchParams} />
      </Suspense>
    </AppShell>
  );
}
