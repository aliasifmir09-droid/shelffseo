"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  sampleAgenticFeedReport,
  type FeedCheckStatus,
} from "@/lib/agentic/feed-validator";
import type { ShelfSeoTool } from "@/lib/tools/catalog";
import { cn } from "@/lib/utils";

function statusClass(status: FeedCheckStatus) {
  switch (status) {
    case "pass":
      return "border-emerald-200 bg-emerald-50 text-emerald-900";
    case "warn":
      return "border-amber-200 bg-amber-50 text-amber-950";
    case "todo":
      return "border-sky-200 bg-sky-50 text-sky-950";
    default:
      return "border-red-200 bg-red-50 text-red-950";
  }
}

export function AgenticFeedTool({ tool }: { tool: ShelfSeoTool }) {
  const report = sampleAgenticFeedReport();

  return (
    <div className="digital-lattice min-h-[100svh] text-[#07111F]">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <Link
          href="/tools"
          className="text-xs text-[#4A5B73] hover:text-[#008CA3]"
        >
          ← All tools
        </Link>
        <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#008CA3]">
              ShelfSEO exclusive · Agentic commerce
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
              {tool.name}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#4A5B73]">
              {tool.summary} Sample until live catalog/Merchant feeds are bound.
            </p>
          </div>
          <Badge variant="outline" className="font-mono text-[10px]">
            sample · score {report.readinessScore}
          </Badge>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {report.programs.map((p) => (
            <div
              key={p.name}
              className="rounded-xl border border-[#C5D3E8] bg-white/90 px-4 py-3"
            >
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#4A5B73]">
                {p.name}
              </p>
              <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold">
                {p.score}
              </p>
            </div>
          ))}
        </div>

        <ul className="mt-8 space-y-3">
          {report.checks.map((check) => (
            <li
              key={check.id}
              className={cn(
                "rounded-xl border px-4 py-3",
                statusClass(check.status),
              )}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold">{check.attribute}</span>
                <Badge variant="outline" className="font-mono text-[10px]">
                  {check.program}
                </Badge>
                <span className="font-mono text-[10px] uppercase">
                  {check.status}
                </span>
              </div>
              <p className="mt-1.5 text-sm opacity-90">{check.evidence}</p>
              <p className="mt-1 text-sm font-medium">{check.fix}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-2">
          <Link
            href="/tools/agent-readiness"
            className={cn(buttonVariants({ size: "sm" }), "rounded-md")}
          >
            Open Agent Readiness
          </Link>
          <Link
            href="/tools/diff-pusher"
            className={cn(
              buttonVariants({ size: "sm", variant: "outline" }),
              "rounded-md",
            )}
          >
            Push Shopify / GitHub diff
          </Link>
          <Link
            href="/workspace"
            className={cn(
              buttonVariants({ size: "sm", variant: "outline" }),
              "rounded-md",
            )}
          >
            Workspace
          </Link>
        </div>
      </div>
    </div>
  );
}
