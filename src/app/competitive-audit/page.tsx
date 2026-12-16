import type { Metadata } from "next";
import Link from "next/link";
import { CompetitiveAuditPage } from "@/components/competitive/audit-page";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "SEO Market Audit",
  description:
    "What Semrush, Ahrefs, Moz, Surfer, Screaming Frog, and Similarweb offer — and ShelfSEO parity.",
};

export default function CompetitiveAuditRoute() {
  return (
    <>
      <header className="border-b border-border/70 bg-[#f7fbf9]/90">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight"
          >
            ShelfSEO
          </Link>
          <Link
            href="/free-url-test"
            className={cn(buttonVariants({ size: "sm" }), "rounded-md")}
          >
            Free URL test
          </Link>
        </div>
      </header>
      <CompetitiveAuditPage />
    </>
  );
}
