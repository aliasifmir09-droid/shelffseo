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
    <div className="flex min-h-[100svh] flex-col bg-[#eef5f2]">
      <header className="border-b border-border/80 bg-[#f7fbf9]/95">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <div className="min-w-0">
            <Link
              href="/tools"
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              ← All tools
            </Link>
            <h1 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight">
              {tool.name}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Semrush equivalent: {tool.semrushEquivalent}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="font-mono text-[10px]">
              {payload.source === "sample" ? "sample data" : "DataForSEO"}
            </Badge>
            <Button
              size="sm"
              variant="outline"
              className="rounded-md"
              onClick={refresh}
              disabled={isPending}
            >
              {isPending ? "Refreshing…" : "Refresh"}
            </Button>
            <Link
              href="/workspace"
              className={cn(buttonVariants({ size: "sm" }), "rounded-md")}
            >
              Open code workspace
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8">
        {error ? (
          <p className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-900">
            {error}
          </p>
        ) : null}

        <p className="text-muted-foreground">{payload.subtitle}</p>
        <p className="mt-2 text-sm text-muted-foreground">{tool.summary}</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {payload.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-md border border-border/80 bg-card/80 px-4 py-3"
            >
              <p className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {metric.label}
              </p>
              <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight">
                {metric.value}
              </p>
              {metric.hint ? (
                <p className="mt-1 text-xs text-muted-foreground">{metric.hint}</p>
              ) : null}
            </div>
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-md border border-border bg-background">
          <div className="border-b border-border px-4 py-2 font-mono text-[11px] text-muted-foreground">
            results · ~{payload.estimatedCostCents}¢ when live DataForSEO is bound
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  {payload.table.columns.map((col) => (
                    <th key={col} className="px-4 py-2 font-medium">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {payload.table.rows.map((row, i) => (
                  <tr key={i} className="border-t border-border/70">
                    {row.map((cell, j) => (
                      <td key={j} className="px-4 py-2.5 align-top">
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
          <section>
            <h2 className="text-sm font-semibold tracking-tight">Insights</h2>
            <ul className="mt-3 space-y-2">
              {payload.insights.map((insight) => (
                <li
                  key={insight}
                  className="border-l-2 border-primary/40 pl-3 text-sm leading-relaxed text-muted-foreground"
                >
                  {insight}
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-md border border-primary/20 bg-accent/40 p-4">
            <h2 className="text-sm font-semibold tracking-tight">
              Code execution hook
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {payload.codeHook}
            </p>
            <div className="mt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                DataForSEO endpoints
              </p>
              <ul className="mt-2 space-y-1 font-mono text-[11px] text-foreground/80">
                {tool.dataforseo.map((endpoint) => (
                  <li key={endpoint}>{endpoint}</li>
                ))}
              </ul>
            </div>
            <Link
              href="/workspace"
              className={cn(
                buttonVariants({ size: "sm" }),
                "mt-4 inline-flex rounded-md",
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
