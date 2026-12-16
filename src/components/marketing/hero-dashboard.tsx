const metrics = [
  { label: "SEO visibility", value: "72" },
  { label: "Organic keywords", value: "186" },
  { label: "AI mentions", value: "12" },
  { label: "Critical issues", value: "3" },
  { label: "Fixes verified", value: "18" },
];

/**
 * Premium sample report panel for the marketing hero.
 * SAMPLE labeling is intentional and prominent.
 */
export function HeroDashboard() {
  return (
    <div className="ss-fade-up-delay overflow-hidden rounded-2xl border border-white/10 bg-[#070B14]/90 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#22C55E]">
            Sample report
          </p>
          <p className="mt-1 text-sm font-semibold text-white">
            Website & SEO visibility overview
          </p>
        </div>
        <span className="rounded-md border border-[#22C55E]/35 bg-[#22C55E]/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#22C55E]">
          SAMPLE
        </span>
      </div>

      <div className="grid gap-3 p-5 sm:grid-cols-2">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/45">
              {metric.label}
            </p>
            <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-white">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10 px-5 py-4">
        <div className="overflow-hidden rounded-xl border border-white/10">
          <div className="grid grid-cols-[1.4fr_0.8fr_0.7fr] gap-2 border-b border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/40">
            <span>Issue</span>
            <span>Status</span>
            <span>Impact</span>
          </div>
          {[
            ["Duplicate titles", "Verified", "High"],
            ["Missing schema", "In progress", "Medium"],
            ["Slow mobile page", "Recommended", "High"],
          ].map(([issue, status, impact]) => (
            <div
              key={issue}
              className="grid grid-cols-[1.4fr_0.8fr_0.7fr] gap-2 border-b border-white/5 px-3 py-2.5 text-xs text-white/75 last:border-b-0"
            >
              <span>{issue}</span>
              <span className="font-mono text-[11px] text-[#22C55E]/90">{status}</span>
              <span className="font-mono text-[11px] text-white/50">{impact}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 font-mono text-[10px] leading-relaxed text-white/40">
          SAMPLE DATA · Not a live customer result. Real evidence appears after audit and re-scan.
        </p>
      </div>
    </div>
  );
}
