import type { Metadata } from "next";
import { FreeTrialOverview } from "@/components/dashboard/free-trial-overview";
import { AppShell } from "@/components/site/app-shell";

export const metadata: Metadata = {
  title: "Free trial dashboard",
  description:
    "ShelfSEO free-trial visibility overview — readiness, AI visibility, fix simulator, and project KPIs.",
};

export default function ProjectsPage() {
  return (
    <AppShell title="Projects" hideTitle>
      <FreeTrialOverview />
    </AppShell>
  );
}
