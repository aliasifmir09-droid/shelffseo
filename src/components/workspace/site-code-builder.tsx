"use client";

import { Button } from "@/components/ui/button";
import type { SiteBuilderSnapshot } from "@/lib/workspace/site-builder-score";

export function SiteCodeBuilder({
  snapshot,
  scanning,
  onRunAudit,
  onRunAgentReady,
  onOpenFreeScan,
  onOpenStudio,
}: {
  snapshot: SiteBuilderSnapshot;
  scanning?: boolean;
  onRunAudit: () => void;
  onRunAgentReady: () => void;
  onOpenFreeScan: () => void;
  onOpenStudio?: () => void;
}) {
  return (
    <section className="shrink-0 border-b border-[#D7E0EE] bg-[#F4F7FB] px-3 py-3 sm:px-5">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <div className="rounded-lg border border-[#D7E0EE] bg-white px-4 py-2 text-right shadow-[0_1px_0_rgba(15,23,42,0.04)]">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[#6B7C94]">
              Site & Code
            </p>
            <p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#008CA3]">
              {snapshot.score}
              <span className="text-base font-semibold text-[#6B7C94]">
                /100
              </span>
            </p>
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-bold tracking-tight text-[#0B1220]">
                Site & Code Builder
              </h2>
              {snapshot.sampleMode ? (
                <span className="rounded-md border border-[#D7E0EE] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#4A5B73]">
                  Sample / preview
                </span>
              ) : (
                <span className="rounded-md border border-[#99E6F0] bg-[#E6FAFD] px-2 py-0.5 text-[10px] font-semibold text-[#008CA3]">
                  Live signals
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-[#4A5B73]">{snapshot.nextAction}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            className="rounded-md border-[#D7E0EE] bg-white text-[#0B1220] hover:border-[#00B8D4]"
            onClick={onOpenFreeScan}
          >
            Free URL test
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="rounded-md border-[#D7E0EE] bg-white text-[#0B1220] hover:border-[#00B8D4]"
            onClick={onRunAgentReady}
            disabled={scanning}
          >
            {scanning ? "Scanning…" : "Raise UCP score"}
          </Button>
          {onOpenStudio ? (
            <Button
              size="sm"
              variant="outline"
              className="rounded-md border-[#1A2438] bg-[#0B1220] text-[#7AD4E4] hover:bg-[#152036] hover:text-[#B8F0F8]"
              onClick={onOpenStudio}
            >
              No-code + Studio
            </Button>
          ) : null}
          <Button
            size="sm"
            className="rounded-md bg-[#00B8D4] text-[#04131A] hover:bg-[#33CBE0]"
            onClick={onRunAudit}
            disabled={scanning}
          >
            Build modern page diffs
          </Button>
        </div>
      </div>

      <div className="mx-auto mt-3 grid max-w-[1600px] gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {snapshot.pillars.map((pillar) => (
          <div
            key={pillar.id}
            className="rounded-lg border border-[#D7E0EE] bg-white px-3 py-2 shadow-[0_1px_0_rgba(15,23,42,0.04)]"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#0B1220]">
                {pillar.label}
              </p>
              <p className="font-mono text-xs font-bold text-[#008CA3]">
                {pillar.score}
              </p>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#E6EDF7]">
              <div
                className="h-full rounded-full bg-[#00B8D4] transition-all"
                style={{ width: `${pillar.score}%` }}
              />
            </div>
            <p className="mt-1.5 text-[11px] leading-snug text-[#4A5B73]">
              {pillar.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
