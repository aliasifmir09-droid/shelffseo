import type { Metadata } from "next";
import { Suspense } from "react";
import { WorkspaceShell } from "@/components/workspace/workspace-shell";
import { buildSampleAudit } from "@/lib/fixtures/audit-sample";

export const metadata: Metadata = {
  title: "Site & Code Builder",
  description:
    "0–100 Site & Code Builder: modern pages, SEO/GEO, UCP readiness, and reviewable ShelfSEO patches.",
};

export default function WorkspacePage() {
  const initialAudit = buildSampleAudit();
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100svh] items-center justify-center text-sm text-muted-foreground">
          Loading workspace…
        </div>
      }
    >
      <WorkspaceShell initialAudit={initialAudit} />
    </Suspense>
  );
}
