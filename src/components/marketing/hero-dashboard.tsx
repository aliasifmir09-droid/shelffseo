export function HeroDashboard() {
  const metrics = [
    { label: "SEO health score", value: "72", suffix: "/100" },
    { label: "Pages analyzed", value: "1,284", suffix: "" },
    { label: "Critical SEO issues", value: "3", suffix: "" },
    { label: "Organic keywords", value: "186", suffix: "" },
    { label: "Fixes completed", value: "18", suffix: "" },
    { label: "Lead-ready pages", value: "24", suffix: "" },
  ];

  return (
    <div className="ss-card overflow-hidden">
      <div className="flex items-center justify-between border-b border-[var(--ss-border)] px-5 py-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
            Sample website & SEO overview
          </p>
          <p className="text-sm font-semibold text-[var(--ss-ink)]">
            Rankings, technical health, and lead readiness
          </p>
        </div>
        <span className="rounded-full bg-[var(--ss-muted)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ss-ink-soft)]">
          Sample data
        </span>
      </div>

      <div className="grid gap-3 p-5 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-4"
          >
            <p className="text-xs font-medium text-[var(--ss-ink-soft)]">{metric.label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--ss-ink)]">
              {metric.value}
              <span className="text-sm font-medium text-[var(--ss-ink-soft)]">
                {metric.suffix}
              </span>
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-3 border-t border-[var(--ss-border)] p-5 sm:grid-cols-4">
        {[
          { label: "Detected", detail: "SEO issues found on crawl" },
          { label: "Recommended", detail: "Prioritized fix plan" },
          { label: "In progress", detail: "Work under review" },
          { label: "Verified", detail: "Re-scanned and closed" },
        ].map((state, i) => (
          <div key={state.label} className="rounded-xl border border-[var(--ss-border)] p-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ss-blue)]">
              {i + 1}. {state.label}
            </p>
            <p className="mt-1 text-xs text-[var(--ss-ink-soft)]">{state.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
