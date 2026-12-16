"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { CodePatch } from "@/lib/audit/types";
import { cn } from "@/lib/utils";

function splitLines(value: string) {
  return value.replace(/\n$/, "").split("\n");
}

function DiffBlock({
  label,
  lines,
  tone,
}: {
  label: string;
  lines: string[];
  tone: "before" | "after";
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-md border",
        tone === "before" ? "border-red-200 bg-[#fff7f7]" : "border-emerald-200 bg-[#ecfdf5]",
      )}
    >
      <div
        className={cn(
          "border-b px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em]",
          tone === "before"
            ? "border-red-200/80 text-red-700/80"
            : "border-emerald-200/80 text-emerald-800/80",
        )}
      >
        {label}
      </div>
      <pre className="max-h-72 overflow-auto p-3 font-mono text-[11px] leading-5 sm:text-[12px]">
        {lines.map((line, i) => (
          <div
            key={`${tone}-${i}`}
            className={cn(
              "whitespace-pre-wrap break-all",
              tone === "before" ? "text-red-950/80" : "text-emerald-950/90",
            )}
          >
            <span className="mr-3 inline-block w-4 select-none opacity-40">
              {tone === "before" ? "−" : "+"}
            </span>
            {line || " "}
          </div>
        ))}
      </pre>
    </div>
  );
}

export function CodeDiffViewer({
  patches,
  selectedId,
  onSelect,
  onApprove,
  onReject,
}: {
  patches: CodePatch[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}) {
  const selected = patches.find((p) => p.id === selectedId) ?? patches[0];

  if (!selected) {
    return (
      <div className="flex h-full items-center justify-center p-8 text-sm text-muted-foreground">
        Run an audit to generate reviewable patches.
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex gap-1 overflow-x-auto border-b border-border px-2 py-2">
        {patches.map((patch) => (
          <button
            key={patch.id}
            type="button"
            onClick={() => onSelect(patch.id)}
            className={cn(
              "shrink-0 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors",
              selected.id === patch.id
                ? "bg-primary text-primary-foreground"
                : "bg-muted/70 text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <span className="block max-w-[160px] truncate font-medium">
              {patch.filePath.split("/").pop()}
            </span>
            <span className="mt-0.5 block text-[10px] opacity-80 capitalize">
              {patch.status}
            </span>
          </button>
        ))}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] text-muted-foreground">
              {selected.filePath}
            </p>
            <h3 className="mt-1 text-base font-semibold tracking-tight">
              {selected.title}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {selected.rationale}
            </p>
          </div>
          <Badge
            variant="outline"
            className={cn(
              "capitalize",
              selected.status === "approved" &&
                "border-emerald-300 bg-emerald-50 text-emerald-900",
              selected.status === "rejected" &&
                "border-red-300 bg-red-50 text-red-900",
            )}
          >
            {selected.status}
          </Badge>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {selected.groundedFields.map((field) => (
            <span
              key={field}
              className="rounded-md bg-accent px-2 py-0.5 font-mono text-[10px] text-accent-foreground"
            >
              {field}
            </span>
          ))}
        </div>

        <div className="mt-5 grid gap-3 xl:grid-cols-2">
          <DiffBlock
            label="Before"
            tone="before"
            lines={splitLines(selected.before)}
          />
          <DiffBlock
            label="After"
            tone="after"
            lines={splitLines(selected.after)}
          />
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Button
            size="sm"
            className="rounded-md"
            disabled={selected.status !== "pending"}
            onClick={() => onApprove(selected.id)}
          >
            Approve patch
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="rounded-md"
            disabled={selected.status !== "pending"}
            onClick={() => onReject(selected.id)}
          >
            Reject
          </Button>
        </div>
      </div>
    </div>
  );
}
