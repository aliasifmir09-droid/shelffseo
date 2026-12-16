import Link from "next/link";
import { KpiCard } from "@/components/product/kpi-card";
import { SeverityBadge } from "@/components/product/severity-badge";
import { overviewSample } from "@/lib/product/overview-sample";
import { cn } from "@/lib/utils";

function TrendChart() {
  const { google, ai, commerce } = overviewSample.trend;
  const series = [
    { name: "Google", color: "var(--ss-brand)", values: google },
    { name: "AI", color: "var(--ss-ai)", values: ai },
    { name: "Commerce", color: "var(--ss-commerce)", values: commerce },
  ];
  const w = 320;
  const h = 140;
  const max = 100;

  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-36 w-full" role="img" aria-label="Visibility trend">
        {[25, 50, 75].map((y) => (
          <line
            key={y}
            x1={0}
            x2={w}
            y1={h - (y / max) * h}
            y2={h - (y / max) * h}
            stroke="var(--ss-border)"
            strokeDasharray="4 4"
          />
        ))}
        {series.map((s) => {
          const pts = s.values
            .map((v, i) => {
              const x = (i / Math.max(1, s.values.length - 1)) * w;
              const y = h - (v / max) * (h - 8) - 4;
              return `${x},${y}`;
            })
            .join(" ");
          return (
            <polyline
              key={s.name}
              points={pts}
              fill="none"
              stroke={s.color}
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          );
        })}
      </svg>
      <ul className="mt-2 flex flex-wrap gap-4 text-xs text-[var(--ss-slate)]">
        {series.map((s) => (
          <li key={s.name} className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
            {s.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Control-center Overview — one decision per region. */
export function OverviewDashboard() {
  const data = overviewSample;
  const { severityCounts } = data;

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-[#FEDF89] bg-[#FFFAEB] px-4 py-3 text-sm text-[#B45309]">
        <strong className="font-semibold text-[var(--ss-ink)]">Sample data.</strong>{" "}
        {data.note} Last scan: {data.lastScan}.
      </div>

      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[28px] font-semibold tracking-tight text-[var(--ss-ink)] sm:text-[32px]">
            Visibility overview
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[var(--ss-slate)]">
            What changed in Google, AI answers, and shopping-agent discovery for{" "}
            <span className="font-semibold text-[var(--ss-ink)]">{data.site}</span>.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/free-url-test?scan=1"
            className="rounded-lg bg-[var(--ss-brand)] px-3.5 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
          >
            Run scan
          </Link>
          <Link
            href="/fixes"
            className="rounded-lg border border-[var(--ss-border)] bg-white px-3.5 py-2 text-sm font-semibold text-[var(--ss-ink)] hover:border-[var(--ss-brand)]"
          >
            Review fixes
          </Link>
          <Link
            href="/reports"
            className="rounded-lg border border-[var(--ss-border)] bg-white px-3.5 py-2 text-sm font-semibold text-[var(--ss-ink)] hover:border-[var(--ss-brand)]"
          >
            Export report
          </Link>
        </div>
      </header>

      <section
        aria-label="Key performance indicators"
        className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
      >
        {data.kpis.map((kpi) => (
          <KpiCard key={kpi.id} {...kpi} />
        ))}
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5">
          <h2 className="text-lg font-semibold text-[var(--ss-ink)]">
            Visibility trend
          </h2>
          <p className="mt-1 text-xs text-[var(--ss-slate)]">
            Google / AI / Commerce lines · last 28 days · sample
          </p>
          <div className="mt-4">
            <TrendChart />
          </div>
        </section>

        <section className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-[var(--ss-ink)]">
                Priority actions
              </h2>
              <p className="mt-1 text-xs text-[var(--ss-slate)]">
                {severityCounts.critical} Critical · {severityCounts.high} High ·{" "}
                {severityCounts.medium} Medium
              </p>
            </div>
            <Link
              href="/fixes"
              className="shrink-0 rounded-lg bg-[var(--ss-brand)] px-3 py-1.5 text-xs font-semibold text-white"
            >
              Review fixes
            </Link>
          </div>
          <ul className="mt-4 space-y-3">
            {data.priorityActions.slice(0, 3).map((item) => (
              <li
                key={item.id}
                className="rounded-lg border border-[var(--ss-border)] bg-[var(--ss-canvas)] p-3"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <SeverityBadge severity={item.severity} />
                  <span className="rounded-md bg-white px-1.5 py-0.5 text-[10px] font-semibold text-[var(--ss-slate)]">
                    {item.surface}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-[var(--ss-ink)]">
                  {item.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ss-slate)]">
                  {item.evidence}
                </p>
                <p className="mt-2 text-xs font-medium text-[var(--ss-ink)]">
                  Impact: {item.impact}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link
                    href={item.fixHref}
                    className="rounded-md bg-[var(--ss-ink)] px-2.5 py-1 text-[11px] font-semibold text-white"
                  >
                    Preview fix
                  </Link>
                  <button
                    type="button"
                    className="rounded-md border border-[var(--ss-border)] bg-white px-2.5 py-1 text-[11px] font-semibold text-[var(--ss-slate)]"
                  >
                    Assign
                  </button>
                  <button
                    type="button"
                    className="rounded-md px-2.5 py-1 text-[11px] font-semibold text-[var(--ss-slate)] hover:text-[var(--ss-ink)]"
                  >
                    Dismiss
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5">
          <h2 className="text-lg font-semibold text-[var(--ss-ink)]">
            Where you win
          </h2>
          <ul className="mt-3 space-y-2">
            {data.wins.map((w) => (
              <li
                key={w.topic}
                className="flex items-start justify-between gap-3 border-b border-[var(--ss-border)] py-2 last:border-0"
              >
                <div>
                  <p className="text-sm font-semibold text-[var(--ss-ink)]">
                    {w.topic}
                  </p>
                  <p className="text-xs text-[var(--ss-slate)]">{w.detail}</p>
                </div>
                <span className="shrink-0 text-[10px] font-bold uppercase tracking-wide text-[var(--ss-slate)]">
                  {w.surface}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5">
          <h2 className="text-lg font-semibold text-[var(--ss-ink)]">
            Where competitors win
          </h2>
          <ul className="mt-3 space-y-2">
            {data.competitorWins.map((c) => (
              <li
                key={c.competitor}
                className="border-b border-[var(--ss-border)] py-2 last:border-0"
              >
                <p className="text-sm font-semibold text-[var(--ss-ink)]">
                  {c.competitor}
                </p>
                <p className="text-xs text-[var(--ss-slate)]">{c.gap}</p>
                <p className="mt-1 text-[11px] font-medium text-[var(--ss-brand)]">
                  Evidence: {c.evidence}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5">
          <h2 className="text-lg font-semibold text-[var(--ss-ink)]">
            Latest changes
          </h2>
          <ul className="mt-3 space-y-2">
            {data.latestChanges.map((c) => (
              <li
                key={c.label}
                className="flex justify-between gap-3 text-sm text-[var(--ss-ink)]"
              >
                <span>{c.label}</span>
                <span className="shrink-0 text-xs text-[var(--ss-slate)]">
                  {c.at}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5">
          <h2 className="text-lg font-semibold text-[var(--ss-ink)]">
            Scan and deployment activity
          </h2>
          <ol className="mt-3 space-y-2">
            {data.activity.map((a) => (
              <li key={a.id} className="flex items-center gap-3 text-sm">
                <span
                  className={cn(
                    "rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase",
                    a.kind === "shipped" && "bg-[#DCFCE7] text-[var(--ss-success)]",
                    a.kind === "approved" && "bg-[#DBEAFE] text-[var(--ss-brand)]",
                    a.kind === "finding" && "bg-[#FEF3F2] text-[var(--ss-critical)]",
                    a.kind === "rescanned" && "bg-[#F0FDFA] text-[var(--ss-commerce)]",
                  )}
                >
                  {a.kind}
                </span>
                <span className="flex-1 text-[var(--ss-ink)]">{a.label}</span>
                <span className="text-xs text-[var(--ss-slate)]">{a.at}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-[var(--ss-slate)]">
            Headline metric:{" "}
            <strong className="text-[var(--ss-ink)]">
              verified visibility improvements shipped per workspace
            </strong>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
