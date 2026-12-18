import type { Metadata } from "next";
import { OpsCommandCenter } from "@/components/ops/ops-command-center";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/ops",
  title: "Ops command center",
  description:
    "ShelfSEO internal ops VX — auto-ingested customer contacts, issue triage, Detected → Verified.",
  noIndex: true,
});

export default function OpsPage() {
  return <OpsCommandCenter />;
}
