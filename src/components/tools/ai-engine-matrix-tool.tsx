"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  AI_ENGINE_MATRIX_SAMPLE,
  matrixScore,
  type EnginePresence,
} from "@/lib/geo/ai-engine-matrix";
import type { ShelfSeoTool } from "@/lib/tools/catalog";
import { cn } from "@/lib/utils";

function presenceStyle(p: EnginePresence) {
  switch (p) {
    case "cited":
      return "bg-emerald-50 text-emerald-900 border-emerald-200";
    case "mentioned":
      return "bg-amber-50 text-amber-950 border-amber-200";
    case "missing":
      return "bg-red-50 text-red-950 border-red-200";
    default:
      return "bg-slate-50 text-slate-800 border-slate-200";
  }
}

export function AiEngineMatrixTool({ tool }: { tool: ShelfSeoTool }) {
  const rows = AI_ENGINE_MATRIX_SAMPLE;
  const score = matrixScore(rows);
  const covered = rows.filter((r) => r.presence !== "missing").length;

  return (
    <div className="digital-lattice min-h-[100svh] text-[#07111F]">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <Link href="/tools" className="text-xs text-[#4A5B73] hover:text-[#008CA3]">
          ← All tools
        </Link>
        <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#008CA3]">
          vs Profound 12+ engines
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
          {tool.name}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4A5B73]">{tool.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge className="bg-[#07111F] text-white">Score {score}/100</Badge>
          <Badge variant="outline" className="font-mono text-[10px]">
            {covered}/{rows.length} engines with signal · sample
          </Badge>
        </div>

        <div className="mt-8 overflow-hidden rounded-xl border border-[#C5D3E8] bg-white/95">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-[#F2F6FC] text-[11px] uppercase tracking-wide text-[#4A5B73]">
              <tr>
                <th className="px-4 py-2.5">Engine</th>
                <th className="px-4 py-2.5">Surface</th>
                <th className="px-4 py-2.5">You</th>
                <th className="px-4 py-2.5">Rival wins</th>
                <th className="px-4 py-2.5">ShelfSEO action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.engine} className="border-t border-[#C5D3E8]">
                  <td className="px-4 py-3 font-semibold">{row.engine}</td>
                  <td className="px-4 py-3 text-[#4A5B73]">{row.surface}</td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase",
                        presenceStyle(row.presence),
                      )}
                    >
                      {row.presence}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px] text-[#4A5B73]">
                    {row.rivalWins}
                  </td>
                  <td className="px-4 py-3 text-[#4A5B73]">{row.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/tools/funnel-stage-visibility"
            className={cn(buttonVariants({ size: "sm" }), "rounded-md")}
          >
            Funnel comparison traps
          </Link>
          <Link
            href="/tools/hallucination-guard"
            className={cn(
              buttonVariants({ size: "sm", variant: "outline" }),
              "rounded-md",
            )}
          >
            Hallucination guard
          </Link>
        </div>
      </div>
    </div>
  );
}
