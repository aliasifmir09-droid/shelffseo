import type { Metadata } from "next";
import { CompetitiveAuditPage } from "@/components/competitive/audit-page";

export const metadata: Metadata = {
  title: "SEO Market Audit",
  description:
    "What Semrush, Ahrefs, Moz, Surfer, Screaming Frog, and Similarweb offer — and ShelfSEO parity.",
};

export default function CompetitiveAuditRoute() {
  return <CompetitiveAuditPage />;
}
