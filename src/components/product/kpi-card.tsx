import Link from "next/link";
import { Sparkline } from "@/components/dashboard/sparkline";
import { MethodologyTooltip } from "@/components/product/methodology-tooltip";
import { cn } from "@/lib/utils";

export function KpiCard({
  label,
  value,
  suffix,
  delta,
  up,
  href,
  spark,
  definition,
}: {
  label: string;
  value: string;
  suffix?: string;
  delta: string;
  up: boolean;
  href: string;
  spark: number[];
  definition: {
    source: string;
    range: string;
    calculation: string;
    confidence: string;
  };
}) {
  return (
    <article className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-4 shadow-[0_1px_0_rgba(16,24,40,0.04)]">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[12px] font-medium text-[var(--ss-slate)]">
          {label}
          <MethodologyTooltip label={label} {...definition} />
        </p>
        <Sparkline
          points={spark}
          className="h-8 w-16 shrink-0"
          stroke="var(--ss-brand)"
          fill="rgba(37,99,235,0.12)"
        />
      </div>
      <p className="mt-2 font-sans text-[28px] font-semibold tabular-nums tracking-tight text-[var(--ss-ink)]">
        {value}
        {suffix ? (
          <span className="text-base font-medium text-[var(--ss-slate)]">
            {suffix}
          </span>
        ) : null}
      </p>
      <p
        className={cn(
          "mt-1 text-xs font-semibold tabular-nums",
          up ? "text-[var(--ss-success)]" : "text-[var(--ss-critical)]",
        )}
      >
        {delta}
      </p>
      <Link
        href={href}
        className="mt-3 inline-block text-xs font-semibold text-[var(--ss-brand)] hover:underline"
      >
        View details →
      </Link>
    </article>
  );
}
