import type { Metadata } from "next";
import { Suspense } from "react";
import { AppShell } from "@/components/site/app-shell";
import { WorkspaceShell } from "@/components/workspace/workspace-shell";
import { buildSampleAudit } from "@/lib/fixtures/audit-sample";

import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/workspace",
  title: "Site & Code Builder",
  description:
    "0–100 Site & Code Builder: modern pages, SEO/GEO, UCP readiness, and reviewable ShelfSEO patches.",
  noIndex: true,
});

export default function WorkspacePage() {
  const initialAudit = buildSampleAudit();
  return (
    <AppShell eyebrow="Workspace · digital tools" title="Site & code builder" hideTitle>
      <Suspense
        fallback={
          <div className="rounded-2xl border border-[#E8EAF2] bg-white p-8 text-sm text-[#6B7C94]">
            Loading workspace…
          </div>
        }
      >
        <WorkspaceShell initialAudit={initialAudit} />
      </Suspense>
    </AppShell>
  );
}
