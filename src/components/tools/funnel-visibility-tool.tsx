"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  FUNNEL_PROMPTS_SAMPLE,
  sampleComparisonTableDiff,
  type FunnelStage,
} from "@/lib/geo/funnel-visibility";
import type { ShelfSeoTool } from "@/lib/tools/catalog";
import { cn } from "@/lib/utils";

const stages: FunnelStage[] = ["Discovery", "Comparison", "Ready-to-Buy"];

export function FunnelVisibilityTool({ tool }: { tool: ShelfSeoTool }) {
  const diff = sampleComparisonTableDiff();
  const traps = FUNNEL_PROMPTS_SAMPLE.filter((p) => p.you === "trap").length;

  return (
    <div className="digital-lattice min-h-[100svh] text-[#07111F]">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <Link href="/tools" className="text-xs text-[#4A5B73] hover:text-[#008CA3]">
          ← All tools
        </Link>
        <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#008CA3]">
          XFunnel-style · ecom orders
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
          {tool.name}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4A5B73]">{tool.summary}</p>
        <Badge className="mt-3 bg-red-700 text-white">
          {traps} comparison traps (sample)
        </Badge>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {stages.map((stage) => {
            const items = FUNNEL_PROMPTS_SAMPLE.filter((p) => p.stage === stage);
            return (
              <section
                key={stage}
                className="rounded-xl border border-[#C5D3E8] bg-white/90 p-4"
              >
                <h2 className="font-[family-name:var(--font-display)] text-lg font-bold">
                  {stage}
                </h2>
                <ul className="mt-3 space-y-3">
                  {items.map((item) => (
                    <li key={item.prompt} className="text-sm">
                      <p className="font-medium">{item.prompt}</p>
                      <p className="mt-1 font-mono text-[10px] uppercase text-[#4A5B73]">
                        {item.you} · AI: {item.aiWinner}
                      </p>
                      <p className="mt-1 text-[#008CA3]">{item.fix}</p>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <section className="mt-10 overflow-hidden rounded-xl border border-[#C5D3E8] bg-[#07111F] text-[#E8EEF8]">
          <div className="border-b border-white/10 px-4 py-2 font-mono text-[11px] text-[#8BA3C4]">
            Comparison table / Liquid-ready diff · props-bound
          </div>
          <div className="grid md:grid-cols-2">
            <pre className="overflow-auto border-b border-white/10 p-4 font-mono text-[11px] text-red-200 md:border-b-0 md:border-r md:border-white/10">
              {diff.before}
            </pre>
            <pre className="overflow-auto p-4 font-mono text-[11px] text-emerald-200">
              {diff.after}
            </pre>
          </div>
        </section>

        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/tools/information-gain-enricher"
            className={cn(buttonVariants({ size: "sm" }), "rounded-md")}
          >
            Spec enricher
          </Link>
          <Link
            href="/tools/diff-pusher"
            className={cn(
              buttonVariants({ size: "sm", variant: "outline" }),
              "rounded-md",
            )}
          >
            Push Shopify / GitHub
          </Link>
        </div>
      </div>
    </div>
  );
}
