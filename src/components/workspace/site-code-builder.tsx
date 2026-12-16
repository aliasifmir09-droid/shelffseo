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
    <section className="shrink-0 border-b border-[#1E5631]/15 bg-[#F5EFE2] px-3 py-3 sm:px-5">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <div className="rounded-xl border border-[#1E5631]/20 bg-white px-4 py-2 text-right">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[#5A5A5A]">
              Site & Code
            </p>
            <p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#1E5631]">
              {snapshot.score}
              <span className="text-base font-semibold text-[#5A5A5A]">
                /100
              </span>
            </p>
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-bold tracking-tight text-[#1A1A1A]">
                Site & Code Builder
              </h2>
              {snapshot.sampleMode ? (
                <span className="rounded-full border border-[#C98A1E]/40 bg-[#FDF3DC] px-2 py-0.5 text-[10px] font-semibold text-[#7A4F01]">
                  Sample / preview
                </span>
              ) : (
                <span className="rounded-full border border-[#1E5631]/30 bg-[#E6F2EA] px-2 py-0.5 text-[10px] font-semibold text-[#1E5631]">
                  Live signals
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-[#5c5a52]">{snapshot.nextAction}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            className="rounded-md"
            onClick={onOpenFreeScan}
          >
            Free URL test
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="rounded-md"
            onClick={onRunAgentReady}
            disabled={scanning}
          >
            {scanning ? "Scanning…" : "Raise UCP score"}
          </Button>
          {onOpenStudio ? (
            <Button
              size="sm"
              variant="outline"
              className="rounded-md border-[#0B0D14]/30 bg-[#0B0D14] text-[#34D399] hover:bg-[#111522] hover:text-[#6EE7B7]"
              onClick={onOpenStudio}
            >
              No-code + Studio
            </Button>
          ) : null}
          <Button
            size="sm"
            className="rounded-md bg-[#1E5631] text-[#F5EFE2] hover:bg-[#174528]"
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
            className="rounded-lg border border-[#1E5631]/15 bg-white px-3 py-2"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#1A1A1A]">
                {pillar.label}
              </p>
              <p className="font-mono text-xs font-bold text-[#1E5631]">
                {pillar.score}
              </p>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#EAE0CA]">
              <div
                className="h-full rounded-full bg-[#1E5631] transition-all"
                style={{ width: `${pillar.score}%` }}
              />
            </div>
            <p className="mt-1.5 text-[11px] leading-snug text-[#5c5a52]">
              {pillar.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
