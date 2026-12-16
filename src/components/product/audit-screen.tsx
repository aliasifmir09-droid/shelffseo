"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SeverityBadge } from "@/components/product/severity-badge";
import { auditIssues, type AuditIssue } from "@/lib/product/overview-sample";
import { cn } from "@/lib/utils";

function IssueDrawer({
  issue,
  onClose,
}: {
  issue: AuditIssue;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-y-0 right-0 z-40 flex w-full max-w-md flex-col border-l border-[var(--ss-border)] bg-white shadow-2xl"
      role="dialog"
      aria-label={issue.issue}
    >
      <div className="flex items-start justify-between gap-3 border-b border-[var(--ss-border)] px-5 py-4">
        <div>
          <SeverityBadge severity={issue.severity} />
          <h2 className="mt-2 text-lg font-semibold text-[var(--ss-ink)]">
            {issue.issue}
          </h2>
          <p className="mt-1 text-xs text-[var(--ss-slate)]">
            {issue.urls} URLs · {issue.category}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md px-2 py-1 text-sm font-semibold text-[var(--ss-slate)] hover:bg-[var(--ss-canvas)]"
        >
          Close
        </button>
      </div>
      <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4 text-sm">
        <section>
          <h3 className="text-xs font-bold uppercase tracking-wide text-[var(--ss-slate)]">
            1 · Plain-English explanation
          </h3>
          <p className="mt-1 text-[var(--ss-ink)]">{issue.explanation}</p>
        </section>
        <section>
          <h3 className="text-xs font-bold uppercase tracking-wide text-[var(--ss-slate)]">
            2 · Why it matters
          </h3>
          <p className="mt-1 text-[var(--ss-ink)]">{issue.why}</p>
        </section>
        <section>
          <h3 className="text-xs font-bold uppercase tracking-wide text-[var(--ss-slate)]">
            3 · Evidence
          </h3>
          <p className="mt-1 rounded-lg bg-[var(--ss-canvas)] px-3 py-2 text-xs font-medium text-[var(--ss-ink)]">
            {issue.evidence}
          </p>
          <p className="mt-2 text-xs text-[var(--ss-slate)]">
            First {issue.firstDetected} · Last {issue.lastDetected}
          </p>
        </section>
        <section>
          <h3 className="text-xs font-bold uppercase tracking-wide text-[var(--ss-slate)]">
            4 · Impact &amp; fix
          </h3>
          <p className="mt-1">{issue.impact}</p>
          <p className="mt-1 text-xs text-[var(--ss-slate)]">
            Owner: {issue.owner} · Status: {issue.status.replace("_", " ")}
          </p>
        </section>
        <section className="rounded-lg border border-[var(--ss-border)] bg-[var(--ss-canvas)] p-3 text-xs text-[var(--ss-slate)]">
          Risk: Auto-approve OFF. Diff requires human approval. Rollback available
          after deploy.
        </section>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-[var(--ss-border)] px-5 py-4">
        {issue.fixAvailable ? (
          <Link
            href={`/fixes?focus=${issue.id}`}
            className="rounded-lg bg-[var(--ss-brand)] px-3 py-2 text-xs font-semibold text-white"
          >
            Preview fix
          </Link>
        ) : null}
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
          Re-scan
        </button>
      </div>
    </div>
  );
}

export function AuditScreen({
  initialCategory,
}: {
  initialCategory?: string;
}) {
  const [selected, setSelected] = useState<AuditIssue | null>(null);
  const [category, setCategory] = useState(initialCategory || "all");

  const rows = useMemo(() => {
    if (category === "all") return auditIssues;
    return auditIssues.filter((i) =>
      i.category.toLowerCase().includes(category.replace(/-/g, " ")),
    );
  }, [category]);

  const health = 64;

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[28px] font-semibold tracking-tight text-[var(--ss-ink)]">
            Site health
          </h1>
          <p className="mt-1 text-sm text-[var(--ss-slate)]">
            Issues with evidence, owners, and reviewable fixes — not a black-box
            score alone.
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3">
          <div
            className="relative flex h-14 w-14 items-center justify-center rounded-full"
            style={{
              background: `conic-gradient(var(--ss-brand) ${health * 3.6}deg, var(--ss-border) 0)`,
            }}
            aria-label={`Health ${health} of 100`}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-bold tabular-nums">
              {health}
            </span>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--ss-slate)]">
              Health summary
            </p>
            <p className="text-sm font-semibold text-[var(--ss-ink)]">
              {rows.length} issues in view
            </p>
          </div>
        </div>
      </header>

      <div className="flex flex-wrap gap-2">
        {["all", "crawlability", "structured-data", "performance", "indexation"].map(
          (c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={cn(
                "rounded-lg border px-3 py-1.5 text-xs font-semibold capitalize",
                category === c
                  ? "border-[var(--ss-brand)] bg-[#EFF4FF] text-[var(--ss-brand)]"
                  : "border-[var(--ss-border)] bg-white text-[var(--ss-slate)]",
              )}
            >
              {c.replace("-", " ")}
            </button>
          ),
        )}
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--ss-border)] bg-white">
        <table className="min-w-full text-left text-[13px]">
          <thead className="border-b border-[var(--ss-border)] bg-[var(--ss-canvas)] text-[11px] font-semibold uppercase tracking-wide text-[var(--ss-slate)]">
            <tr>
              <th className="px-3 py-2.5">Issue</th>
              <th className="px-3 py-2.5">Severity</th>
              <th className="px-3 py-2.5">URLs</th>
              <th className="px-3 py-2.5">Category</th>
              <th className="px-3 py-2.5">Evidence</th>
              <th className="px-3 py-2.5">Owner</th>
              <th className="px-3 py-2.5">Status</th>
              <th className="px-3 py-2.5">Fix</th>
              <th className="px-3 py-2.5">Impact</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.id}
                className="cursor-pointer border-b border-[var(--ss-border)] last:border-0 hover:bg-[var(--ss-canvas)]"
                onClick={() => setSelected(row)}
              >
                <td className="px-3 py-3 font-semibold text-[var(--ss-ink)]">
                  {row.issue}
                </td>
                <td className="px-3 py-3">
                  <SeverityBadge severity={row.severity} />
                </td>
                <td className="px-3 py-3 tabular-nums">{row.urls}</td>
                <td className="px-3 py-3 text-[var(--ss-slate)]">{row.category}</td>
                <td className="max-w-[200px] truncate px-3 py-3 text-[var(--ss-slate)]">
                  {row.evidence}
                </td>
                <td className="px-3 py-3">{row.owner}</td>
                <td className="px-3 py-3 capitalize">
                  {row.status.replace("_", " ")}
                </td>
                <td className="px-3 py-3">
                  {row.fixAvailable ? (
                    <span className="font-semibold text-[var(--ss-brand)]">Yes</span>
                  ) : (
                    "—"
                  )}
                </td>
                <td className="px-3 py-3 tabular-nums text-[var(--ss-slate)]">
                  {row.impact}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {rows.length === 0 ? (
        <p className="rounded-xl border border-dashed border-[var(--ss-border)] bg-white p-8 text-center text-sm text-[var(--ss-slate)]">
          No issues in this filter.{" "}
          <button
            type="button"
            className="font-semibold text-[var(--ss-brand)]"
            onClick={() => setCategory("all")}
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
          <IssueDrawer issue={selected} onClose={() => setSelected(null)} />
        </>
      ) : null}
    </div>
  );
}
