import type { Metadata } from "next";
import { OpsAdminDashboard } from "@/components/ops/ops-admin-dashboard";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/ops",
  title: "Ops command center",
  description:
    "ShelfSEO internal ops VX — auto-ingested customer contacts, issue triage, Detected → Verified.",
  noIndex: true,
});

export default function OpsPage() {
  return <OpsAdminDashboard />;
}
