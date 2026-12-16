import type { Metadata } from "next";
import { Suspense } from "react";
import { VisibilityScreen } from "@/components/product/visibility-screen";
import { AppShell } from "@/components/site/app-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/visibility",
  title: "Visibility — Google, AI, Commerce",
  description:
    "ShelfSEO visibility: Google share of voice, AI prompts, and agentic commerce readiness.",
  noIndex: true,
});

async function Body({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  return <VisibilityScreen initialTab={tab || "google"} />;
}

export default function VisibilityPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  return (
    <AppShell title="Visibility" hideTitle>
      <Suspense fallback={<p className="text-sm text-[var(--ss-slate)]">Loading…</p>}>
        <Body searchParams={searchParams} />
      </Suspense>
    </AppShell>
  );
}
