"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import type { ShelfSeoTool } from "@/lib/tools/catalog";
import type { ToolPayload } from "@/lib/tools/sample-data";
import { cn } from "@/lib/utils";

export function ToolWorkspace({
  tool,
  initialPayload,
}: {
  tool: ShelfSeoTool;
  initialPayload: ToolPayload;
}) {
  const [payload, setPayload] = useState(initialPayload);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function refresh() {
    setError(null);
    startTransition(async () => {
      try {
        const res = await fetch(`/api/tools/${tool.slug}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({}),
        });
        if (!res.ok) throw new Error(`Refresh failed (${res.status})`);
        setPayload((await res.json()) as ToolPayload);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Refresh failed");
      }
    });
  }

  return (
    <div className="flex min-h-[100svh] flex-col bg-[#F4F7FB] text-[#0B1220]">
      <header className="border-b border-[#D7E0EE] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <div className="min-w-0">
            <Link
              href="/tools"
              className="text-xs text-[#4A5B73] hover:text-[#008CA3]"
            >
              ← All tools
            </Link>
            <h1 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#0B1220]">
              {tool.name}
            </h1>
            <p className="mt-1 text-sm text-[#4A5B73]">
              Semrush equivalent: {tool.semrushEquivalent}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="border-[#D7E0EE] font-mono text-[10px] text-[#008CA3]"
            >
              {payload.source === "sample" ? "sample data" : "DataForSEO"}
            </Badge>
            <Button
              size="sm"
              variant="outline"
              className="rounded-md border-[#D7E0EE] bg-white text-[#0B1220] hover:border-[#00B8D4]"
              onClick={refresh}
              disabled={isPending}
            >
              {isPending ? "Refreshing…" : "Refresh"}
            </Button>
            <Link
              href="/workspace"
              className={cn(
                buttonVariants({ size: "sm" }),
                "rounded-md bg-[#0B1220] text-[#7AD4E4] hover:bg-[#152036]",
              )}
            >
              Open code workspace
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8">
        {error ? (
          <p className="mb-4 rounded-md border border-[#D7E0EE] bg-white px-3 py-2 text-sm text-[#0B1220]">
            {error}
          </p>
        ) : null}

        <p className="text-[#4A5B73]">{payload.subtitle}</p>
        <p className="mt-2 text-sm text-[#4A5B73]">{tool.summary}</p>

        <div className="mt-6 overflow-hidden rounded-xl border border-[#D7E0EE] bg-white shadow-[0_1px_0_rgba(15,23,42,0.04)]">
          <div className="grid gap-px bg-[#E6EDF7] sm:grid-cols-2 lg:grid-cols-4">
            {payload.metrics.map((metric) => (
              <div key={metric.label} className="bg-white px-4 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-[#6B7C94]">
                  {metric.label}
                </p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tabular-nums tracking-tight text-[#0B1220]">
                  {metric.value}
                </p>
                {metric.hint ? (
                  <p className="mt-1 text-xs text-[#4A5B73]">{metric.hint}</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-xl border border-[#D7E0EE] bg-white shadow-[0_1px_0_rgba(15,23,42,0.04)]">
          <div className="border-b border-[#E6EDF7] bg-[#F8FAFD] px-4 py-2 font-mono text-[11px] text-[#6B7C94]">
            results · ~{payload.estimatedCostCents}¢ when live DataForSEO is
            bound
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-[#F8FAFD] text-xs uppercase tracking-wide text-[#6B7C94]">
                <tr>
                  {payload.table.columns.map((col) => (
                    <th key={col} className="px-4 py-2 font-semibold">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {payload.table.rows.map((row, i) => (
                  <tr key={i} className="border-t border-[#E6EDF7]">
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className="px-4 py-2.5 align-top text-[#0B1220]"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-[#D7E0EE] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.04)]">
            <h2 className="text-sm font-semibold tracking-tight text-[#0B1220]">
              Insights
            </h2>
            <ul className="mt-3 space-y-2">
              {payload.insights.map((insight) => (
                <li
                  key={insight}
                  className="border-l-2 border-[#00B8D4]/50 pl-3 text-sm leading-relaxed text-[#4A5B73]"
                >
                  {insight}
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-xl border border-[#D7E0EE] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.04)]">
            <h2 className="text-sm font-semibold tracking-tight text-[#0B1220]">
              Code execution hook
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5B73]">
              {payload.codeHook}
            </p>
            <div className="mt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#008CA3]">
                DataForSEO endpoints
              </p>
              <ul className="mt-2 space-y-1 font-mono text-[11px] text-[#4A5B73]">
                {tool.dataforseo.map((endpoint) => (
                  <li key={endpoint}>{endpoint}</li>
                ))}
              </ul>
            </div>
            <Link
              href="/workspace"
              className={cn(
                buttonVariants({ size: "sm" }),
                "mt-4 inline-flex rounded-md bg-[#00B8D4] font-bold text-[#04131A] hover:bg-[#33CBE0]",
              )}
            >
              Turn this into a grounded diff
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
}
