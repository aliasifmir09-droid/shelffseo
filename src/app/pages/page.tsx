import type { Metadata } from "next";
import { PageAudit } from "@/components/product/page-audit";
import { AppShell } from "@/components/site/app-shell";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/pages",
  title: "Page audit — every URL scored",
  description:
    "ShelfSEO page-by-page SEO report: health, issues, traffic priority, and reviewable fixes.",
  noIndex: true,
});

export default function PagesPage() {
  return (
    <AppShell title="Page audit" hideTitle>
      <PageAudit />
    </AppShell>
  );
}
