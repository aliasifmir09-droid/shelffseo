export function HeroDashboard() {
  const issues = [
    {
      title: "Missing product schema",
      impact: "Rich results & AI shopping readiness",
      priority: "Critical",
      color: "text-[var(--ss-critical)] bg-red-50",
    },
    {
      title: "Slow LCP on mobile PDP",
      impact: "Conversion & Core Web Vitals",
      priority: "High",
      color: "text-amber-700 bg-amber-50",
    },
    {
      title: "Thin service page copy",
      impact: "Local ranking opportunity",
      priority: "Medium",
      color: "text-[var(--ss-blue)] bg-blue-50",
    },
  ];

  return (
    <div className="ss-card overflow-hidden">
      <div className="flex items-center justify-between border-b border-[var(--ss-border)] px-5 py-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ss-ink-soft)]">
            Sample dashboard
          </p>
          <p className="text-sm font-semibold text-[var(--ss-ink)]">
            Growth overview · labeled sample
          </p>
        </div>
        <span className="rounded-full bg-[var(--ss-muted)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ss-ink-soft)]">
          Sample data
        </span>
      </div>
      <div className="grid gap-3 p-5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "SEO health", value: "72", suffix: "/100", tone: "text-[var(--ss-blue)]" },
          { label: "Website performance", value: "1.8", suffix: "s LCP", tone: "text-[var(--ss-teal)]" },
          { label: "Conversion opportunities", value: "14", suffix: "", tone: "text-[var(--ss-violet)]" },
          { label: "Project progress", value: "63", suffix: "%", tone: "text-[var(--ss-green)]" },
        ].map((metric) => (
          <div key={metric.label} className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-4">
            <p className="text-xs font-medium text-[var(--ss-ink-soft)]">{metric.label}</p>
            <p className={`mt-2 text-2xl font-semibold tracking-tight ${metric.tone}`}>
              {metric.value}
              <span className="text-sm font-medium text-[var(--ss-ink-soft)]">{metric.suffix}</span>
            </p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 border-t border-[var(--ss-border)] p-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-sm font-semibold text-[var(--ss-ink)]">Recommended fixes</p>
          <ul className="mt-3 space-y-2">
            {issues.map((issue) => (
              <li
                key={issue.title}
                className="flex items-start justify-between gap-3 rounded-xl border border-[var(--ss-border)] px-3 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-[var(--ss-ink)]">{issue.title}</p>
                  <p className="mt-0.5 text-xs text-[var(--ss-ink-soft)]">{issue.impact}</p>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${issue.color}`}>
                  {issue.priority}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-navy)] p-4 text-white">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
            Customer growth report
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/85">
            Sample before/after: clearer metadata, faster templates, and approved
            schema fixes — ready for stakeholder review.
          </p>
          <div className="mt-5 space-y-3">
            {[
              ["Healthy pages", "128"],
              ["Fixes ready for review", "9"],
              ["Fixes deployed", "6"],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between text-sm">
                <span className="text-white/65">{k}</span>
                <span className="font-semibold">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
