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
  clientSite,
  variant = "light",
}: {
  tool: ShelfSeoTool;
  initialPayload: ToolPayload;
  clientSite?: string;
  variant?: "light" | "dash";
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
          body: JSON.stringify(clientSite ? { website: clientSite } : {}),
        });
        if (!res.ok) {
          const err = (await res.json().catch(() => null)) as { error?: string } | null;
          throw new Error(err?.error || `Refresh failed (${res.status})`);
        }
        setPayload((await res.json()) as ToolPayload);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Refresh failed");
      }
    });
  }

  return (
    <div className={variant === "dash" ? "ss-dash-tool-live" : "space-y-4 text-[#0B1220]"}>
      <div className={variant === "dash" ? "ss-dash-panel" : "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8EAF2] bg-white px-4 py-3 shadow-[0_1px_0_rgba(15,23,42,0.03)]"}>
          <div className="min-w-0">
            <Link
              href={variant === "dash" ? "/account" : "/tools"}
              className={variant === "dash" ? "ss-dash-crumb" : "text-xs font-semibold text-[#008CA3] hover:text-[#0B1220]"}
            >
              {variant === "dash" ? "← Back to report" : "← All tools"}
            </Link>
            <p className={variant === "dash" ? "ss-dash-muted" : "mt-1 text-sm text-[#6B7C94]"}>
              {clientSite
                ? `Live results for ${clientSite}. Same website as the saved report.`
                : `Sample preview. The free scan shows the mistakes on your website. Contact ShelfSEO for the solution.`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="border-[#D7E0EE] font-mono text-[10px] text-[#008CA3]"
            >
              {payload.source === "sample"
                ? "sample data"
                : payload.source === "live-crawl"
                  ? "live page"
                  : "DataForSEO"}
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

        {error ? (
          <p className="rounded-xl border border-[#FEE2E2] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B42318]">
            {error}
          </p>
        ) : null}

        <p className={variant === "dash" ? "ss-dash-muted" : "text-sm text-[#4A5B73]"}>{payload.subtitle}</p>

        <div className={variant === "dash" ? "ss-dash-panel" : "mt-6 overflow-hidden rounded-xl border border-[#D7E0EE] bg-white shadow-[0_1px_0_rgba(15,23,42,0.04)]"}>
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

        <div className={variant === "dash" ? "ss-dash-panel" : "mt-8 overflow-hidden rounded-xl border border-[#D7E0EE] bg-white shadow-[0_1px_0_rgba(15,23,42,0.04)]"}>
          <div className={variant === "dash" ? "ss-dash-panel-head" : "border-b border-[#E6EDF7] bg-[#F8FAFD] px-4 py-2 font-mono text-[11px] text-[#6B7C94]"}>
            {payload.source === "sample"
              ? "Sample rows · not this website"
              : `Live rows for ${clientSite || "this website"}`}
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
                        className={
                          variant === "dash"
                            ? "px-4 py-2.5 align-top text-[#e8eef8]"
                            : "px-4 py-2.5 align-top text-[#0B1220]"
                        }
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

        <div className={variant === "dash" ? "ss-dash-tool-split" : "mt-8 grid gap-6 lg:grid-cols-2"}>
          <section className={variant === "dash" ? "ss-dash-panel" : "rounded-xl border border-[#D7E0EE] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.04)]"}>
            <h2 className={variant === "dash" ? undefined : "text-sm font-semibold tracking-tight text-[#0B1220]"}>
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
          <section className={variant === "dash" ? "ss-dash-panel" : "rounded-xl border border-[#D7E0EE] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.04)]"}>
            <h2 className={variant === "dash" ? undefined : "text-sm font-semibold tracking-tight text-[#0B1220]"}>
              What to fix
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
    </div>
  );
}
