"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  pageAuditRows,
  pageFilters,
  type PageRow,
} from "@/lib/product/pages-sample";
import { cn } from "@/lib/utils";

function PageDrawer({
  page,
  onClose,
}: {
  page: PageRow;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-y-0 right-0 z-40 flex w-full max-w-md flex-col border-l border-[var(--ss-border)] bg-white shadow-2xl"
      role="dialog"
      aria-label={page.url}
    >
      <div className="flex items-start justify-between gap-3 border-b border-[var(--ss-border)] px-5 py-4">
        <div>
          <p className="font-mono text-sm font-semibold text-[var(--ss-ink)]">
            {page.url}
          </p>
          <p className="mt-1 text-xs text-[var(--ss-slate)]">
            Page health:{" "}
            <strong className="tabular-nums text-[var(--ss-ink)]">
              {page.health}/100
            </strong>
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md px-2 py-1 text-sm font-semibold text-[var(--ss-slate)]"
        >
          Close
        </button>
      </div>
      <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4 text-sm">
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Organic clicks", value: page.clicks.toLocaleString() },
            { label: "Ranking keywords", value: String(page.keywords) },
            { label: "AI citations", value: String(page.aiCitations) },
            { label: "Conversion value", value: page.traffic },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded-lg border border-[var(--ss-border)] bg-[var(--ss-canvas)] p-3"
            >
              <p className="text-[11px] text-[var(--ss-slate)]">{m.label}</p>
              <p className="mt-0.5 font-semibold tabular-nums">{m.value}</p>
            </div>
          ))}
        </div>
        <section>
          <h3 className="text-xs font-bold uppercase tracking-wide text-[var(--ss-slate)]">
            Issues
          </h3>
          <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-[var(--ss-ink)]">
            {page.issueList.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ol>
        </section>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-[var(--ss-border)] px-5 py-4">
        <Link
          href={`/fixes?focus=${page.id}`}
          className="rounded-lg bg-[var(--ss-brand)] px-3 py-2 text-xs font-semibold text-white"
        >
          Preview fixes
        </Link>
        <button
          type="button"
          className="rounded-lg border border-[var(--ss-border)] px-3 py-2 text-xs font-semibold"
        >
          Assign
        </button>
        <button
          type="button"
          className="rounded-lg border border-[var(--ss-border)] px-3 py-2 text-xs font-semibold"
        >
          Export page report
        </button>
      </div>
    </div>
  );
}

export function PageAudit() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<PageRow | null>(null);

  const rows = useMemo(() => {
    if (filter === "all") return pageAuditRows;
    return pageAuditRows.filter((r) => r.filters.includes(filter));
  }, [filter]);

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[28px] font-semibold tracking-tight text-[var(--ss-ink)]">
            Page audit
          </h1>
          <p className="mt-1 text-sm text-[var(--ss-slate)]">
            1,284 pages analyzed · sample table — open any row for evidence and
            fixes
          </p>
        </div>
        <Link
          href="/reports"
          className="text-sm font-semibold text-[var(--ss-brand)]"
        >
          Open SEO report →
        </Link>
      </header>

      <div className="flex flex-wrap gap-2">
        {pageFilters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={cn(
              "rounded-lg border px-2.5 py-1 text-[11px] font-semibold",
              filter === f.id
                ? "border-[var(--ss-brand)] bg-[#EFF4FF] text-[var(--ss-brand)]"
                : "border-[var(--ss-border)] bg-white text-[var(--ss-slate)]",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--ss-border)] bg-white">
        <table className="min-w-full text-left text-[13px]">
          <thead className="border-b border-[var(--ss-border)] bg-[var(--ss-canvas)] text-[11px] font-semibold uppercase tracking-wide text-[var(--ss-slate)]">
            <tr>
              <th className="px-3 py-2.5">URL</th>
              <th className="px-3 py-2.5">Health</th>
              <th className="px-3 py-2.5">Issues</th>
              <th className="px-3 py-2.5">Traffic</th>
              <th className="px-3 py-2.5">Priority</th>
              <th className="px-3 py-2.5">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.id}
                className="border-b border-[var(--ss-border)] last:border-0 hover:bg-[var(--ss-canvas)]"
              >
                <td className="px-3 py-3 font-mono text-[12px] font-medium">
                  {row.url}
                </td>
                <td className="px-3 py-3 tabular-nums font-semibold">
                  {row.health}/100
                </td>
                <td className="px-3 py-3 tabular-nums">{row.issues}</td>
                <td className="px-3 py-3">{row.traffic}</td>
                <td className="px-3 py-3">{row.priority}</td>
                <td className="px-3 py-3">
                  <button
                    type="button"
                    onClick={() => setSelected(row)}
                    className="font-semibold text-[var(--ss-brand)]"
                  >
                    {row.priority === "Critical" || row.priority === "High"
                      ? "Review"
                      : "View"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {rows.length === 0 ? (
        <p className="rounded-xl border border-dashed border-[var(--ss-border)] p-8 text-center text-sm text-[var(--ss-slate)]">
          No pages match this filter.{" "}
          <button
            type="button"
            className="font-semibold text-[var(--ss-brand)]"
            onClick={() => setFilter("all")}
          >
            Show all
          </button>
        </p>
      ) : null}

      {selected ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-30 bg-black/20"
            aria-label="Close drawer"
            onClick={() => setSelected(null)}
          />
          <PageDrawer page={selected} onClose={() => setSelected(null)} />
        </>
      ) : null}
    </div>
  );
}
