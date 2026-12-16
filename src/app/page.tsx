import type { Metadata } from "next";
import { FreeTrialOverview } from "@/components/dashboard/free-trial-overview";
import { AppShell } from "@/components/site/app-shell";

export const metadata: Metadata = {
  title: "ShelfSEO — Free trial digital tools dashboard",
  description:
    "Free-trial visibility overview: readiness, AI visibility, fix simulator, and Semrush-grade digital tools in one workspace.",
};

/** Whole product opens in the digital-tools shell — not a separate marketing page. */
export default function HomePage() {
  return (
    <AppShell title="Home" hideTitle>
      <FreeTrialOverview />
    </AppShell>
  );
}
