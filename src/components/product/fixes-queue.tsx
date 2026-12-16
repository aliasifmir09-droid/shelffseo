"use client";

import { useMemo, useState } from "react";
import {
  fixPriority,
  fixQueue,
  type FixItem,
} from "@/lib/product/overview-sample";
import { cn } from "@/lib/utils";

function DiffPanel({ item }: { item: FixItem }) {
  return (
    <div className="mt-4 space-y-3 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-canvas)] p-4">
      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ss-slate)]">
        <span className="font-semibold text-[var(--ss-ink)]">{item.file}</span>
        <span>· {item.cms}</span>
        <span>· Auto-approve OFF</span>
      </div>
      <p className="text-sm text-[var(--ss-ink)]">
        <strong>Why:</strong> {item.why}
      </p>
      <p className="text-sm text-[var(--ss-ink)]">
        <strong>Expected:</strong> {item.expected}
      </p>
      <div className="grid gap-3 md:grid-cols-2">
        <pre className="overflow-x-auto rounded-lg border border-[#FECDCA] bg-[#FEF3F2] p-3 text-[11px] leading-relaxed text-[#B42318]">
          <span className="font-bold">− before</span>
          {"\n"}
          {item.before}
        </pre>
        <pre className="overflow-x-auto rounded-lg border border-[#ABEFC6] bg-[#ECFDF3] p-3 text-[11px] leading-relaxed text-[#15803D]">
          <span className="font-bold">+ after</span>
          {"\n"}
          {item.after}
        </pre>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="rounded-lg bg-[var(--ss-brand)] px-3 py-2 text-xs font-semibold text-white"
        >
          Approve for deploy
        </button>
        <button
          type="button"
          className="rounded-lg border border-[var(--ss-border)] bg-white px-3 py-2 text-xs font-semibold"
        >
          Request changes
        </button>
        <button
          type="button"
          className="rounded-lg border border-[var(--ss-border)] bg-white px-3 py-2 text-xs font-semibold text-[var(--ss-critical)]"
        >
          Rollback
        </button>
      </div>
      <p className="text-[11px] text-[var(--ss-slate)]">
        Approval log · sample: none yet · Deployment target: staging → production
        after human approve
      </p>
    </div>
  );
}

export function FixesQueue({
  initialTab = "recommended",
  focusId,
}: {
  initialTab?: string;
  focusId?: string;
}) {
  const [tab, setTab] = useState(initialTab);
  const [openId, setOpenId] = useState<string | null>(focusId || fixQueue[0]?.id);

  const sorted = useMemo(
    () => [...fixQueue].sort((a, b) => fixPriority(b) - fixPriority(a)),
    [],
  );

  const filtered = sorted.filter((f) => {
    if (tab === "diffs" || tab === "recommended") return true;
    if (tab === "approvals") return f.status === "awaiting_approval";
    if (tab === "history")
      return f.status === "shipped" || f.status === "rolled_back" || f.status === "approved";
    return true;
  });

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-[28px] font-semibold tracking-tight text-[var(--ss-ink)]">
          Fixes
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-[var(--ss-slate)]">
          Findings become work: priority = impact × confidence × urgency ÷
          effort. Every change has a diff, approval, and rollback.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {[
          { id: "recommended", label: "Recommended" },
          { id: "diffs", label: "Code diffs" },
          { id: "approvals", label: "Approval queue" },
          { id: "history", label: "Deployment history" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-xs font-semibold",
              tab === t.id
                ? "border-[var(--ss-brand)] bg-[#EFF4FF] text-[var(--ss-brand)]"
                : "border-[var(--ss-border)] bg-white text-[var(--ss-slate)]",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <ul className="space-y-3">
        {filtered.map((item) => {
          const priority = fixPriority(item);
          const open = openId === item.id;
          return (
            <li
              key={item.id}
              className="rounded-xl border border-[var(--ss-border)] bg-white p-4"
            >
              <button
                type="button"
                className="flex w-full flex-col gap-2 text-left sm:flex-row sm:items-start sm:justify-between"
                onClick={() => setOpenId(open ? null : item.id)}
              >
                <div>
                  <p className="text-sm font-semibold text-[var(--ss-ink)]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-[var(--ss-slate)]">
                    {item.surface} · {item.cms} · {item.owner} ·{" "}
                    <span className="capitalize">
                      {item.status.replace(/_/g, " ")}
                    </span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-[11px] tabular-nums">
                  <span className="rounded-md bg-[var(--ss-canvas)] px-2 py-1 font-semibold">
                    Priority {priority.toFixed(1)}
                  </span>
                  <span className="rounded-md bg-[var(--ss-canvas)] px-2 py-1">
                    impact {item.impact}
                  </span>
                  <span className="rounded-md bg-[var(--ss-canvas)] px-2 py-1">
                    conf {(item.confidence * 100).toFixed(0)}%
                  </span>
                  <span className="rounded-md bg-[var(--ss-canvas)] px-2 py-1">
                    urgency {(item.urgency * 100).toFixed(0)}%
                  </span>
                  <span className="rounded-md bg-[var(--ss-canvas)] px-2 py-1">
                    effort {item.effort}
                  </span>
                </div>
              </button>
              {open ? <DiffPanel item={item} /> : null}
            </li>
          );
        })}
      </ul>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed border-[var(--ss-border)] p-8 text-center text-sm text-[var(--ss-slate)]">
          Nothing in this queue. Run a scan to generate fixes.
        </p>
      ) : null}
    </div>
  );
}
