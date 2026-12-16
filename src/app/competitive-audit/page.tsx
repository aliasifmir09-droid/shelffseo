import type { Metadata } from "next";
import { CompetitiveAuditPage } from "@/components/competitive/audit-page";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/competitive-audit",
  title: "SEO market audit — competitor parity map",
  description:
    "What leading SEO, crawl, content, and traffic platforms offer — and ShelfSEO parity.",
});

export default function CompetitiveAuditRoute() {
  return <CompetitiveAuditPage />;
}
