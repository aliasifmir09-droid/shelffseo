"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function MethodologyTooltip({
  label,
  source,
  range,
  calculation,
  confidence,
}: {
  label: string;
  source: string;
  range: string;
  calculation: string;
  confidence: string;
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        type="button"
        className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full border border-[var(--ss-border)] text-[10px] font-bold text-[var(--ss-slate)] hover:border-[var(--ss-brand)] hover:text-[var(--ss-ink)]"
        aria-label={`Definition for ${label}`}
      >
        ?
      </TooltipTrigger>
      <TooltipContent
        side="bottom"
        className="max-w-xs border border-[var(--ss-border)] bg-white p-3 text-left text-[var(--ss-ink)] shadow-lg"
      >
        <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--ss-slate)]">
          {label}
        </p>
        <dl className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--ss-slate)]">
          <div>
            <dt className="font-semibold text-[var(--ss-ink)]">Source</dt>
            <dd>{source}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[var(--ss-ink)]">Date range</dt>
            <dd>{range}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[var(--ss-ink)]">Calculation</dt>
            <dd>{calculation}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[var(--ss-ink)]">Confidence</dt>
            <dd className="capitalize">{confidence}</dd>
          </div>
        </dl>
      </TooltipContent>
    </Tooltip>
  );
}
