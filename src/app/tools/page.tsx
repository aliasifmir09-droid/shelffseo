import type { Metadata } from "next";
import Link from "next/link";
import { ToolsHub } from "@/components/tools/tools-hub";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "US Google + AI + Agentic Commerce Tools",
  description:
    "98 tools vs Semrush/Ahrefs/Profound/XFunnel: 10+ AI engines, funnel traps, info-gain, local AI grids, white-label digests, and Shopify/GitHub diffs.",
};

export default function ToolsPage() {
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
          <nav className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/workspace"
              className="hidden text-sm text-muted-foreground hover:text-foreground sm:inline"
            >
              Workspace
            </Link>
            <Link
              href="/workspace"
              className={cn(buttonVariants({ size: "sm" }), "rounded-md")}
            >
              Open workspace
            </Link>
          </nav>
        </div>
      </header>
      <ToolsHub />
    </>
  );
}
