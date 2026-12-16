"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { KpiCard } from "@/components/product/kpi-card";
import { SeverityBadge } from "@/components/product/severity-badge";
import { overviewSample } from "@/lib/product/overview-sample";
import { cn } from "@/lib/utils";

const decisionKpis = [
  {
    id: "health",
    label: "SEO health",
    value: "72",
    suffix: "/100",
    delta: "+8 vs prior 28d",
    up: true,
    href: "/audit",
    spark: [58, 60, 61, 64, 66, 68, 70, 72],
    definition: {
      source: "Weighted technical + content + indexation (sample)",
      range: "Last scan",
      calculation:
        "Titles, canonicals, schema, crawl, performance, and on-page coverage",
      confidence: "modeled",
    },
  },
  {
    id: "vis",
    label: "Organic visibility",
    value: "18.4%",
    suffix: "",
    delta: "+2.1 pts",
    up: true,
    href: "/visibility?tab=google",
    spark: [14, 15, 15.5, 16, 16.8, 17.2, 17.9, 18.4],
    definition: {
      source: "Tracked keyword set (sample)",
      range: "Last 28 days",
      calculation: "Share of tracked SERP visibility",
      confidence: "medium",
    },
  },
  {
    id: "pages",
    label: "Pages analyzed",
    value: "1,284",
    suffix: "",
    delta: "967 fully scored",
    up: true,
    href: "/pages",
    spark: [400, 620, 800, 950, 1100, 1180, 1240, 1284],
    definition: {
      source: "Public crawl discovery (sample)",
      range: "Last scan",
      calculation: "Unique indexable URLs discovered in crawl",
      confidence: "high",
    },
  },
  {
    id: "critical",
    label: "Critical issues",
    value: "3",
    suffix: "",
    delta: "14 high-priority",
    up: false,
    href: "/audit",
    spark: [8, 7, 6, 5, 4, 4, 3, 3],
    definition: {
      source: "Issue severity model (sample)",
      range: "Open findings",
      calculation: "Blockers that prevent indexing, rich results, or commerce readiness",
      confidence: "medium",
    },
  },
  {
    id: "opps",
    label: "Estimated opportunities",
    value: "36",
    suffix: "",
    delta: "12 new",
    up: true,
    href: "/visibility?tab=opportunities",
    spark: [22, 24, 25, 27, 29, 31, 33, 36],
    definition: {
      source: "Ranking + content + product gaps (sample)",
      range: "Open",
      calculation:
        "Estimated opportunity count — not booked revenue until analytics are connected",
      confidence: "modeled",
    },
  },
  {
    id: "fixes",
    label: "Fixes ready to review",
    value: "14",
    suffix: "",
    delta: "+23 pts available",
    up: true,
    href: "/fixes",
    spark: [4, 6, 8, 9, 11, 12, 13, 14],
    definition: {
      source: "Fix queue (sample)",
      range: "Open",
      calculation: "Actionable diffs with evidence awaiting human approval",
      confidence: "medium",
    },
  },
];

function HealthBars() {
  const segments = [
    { label: "Healthy", value: 842, color: "var(--ss-success)" },
    { label: "Warnings", value: 329, color: "var(--ss-warning)" },
    { label: "Critical", value: 113, color: "var(--ss-critical)" },
  ];
  const total = segments.reduce((s, x) => s + x.value, 0);
  return (
    <div>
      <div className="flex h-3 overflow-hidden rounded-full bg-[var(--ss-canvas)]">
        {segments.map((s) => (
          <div
            key={s.label}
            style={{
              width: `${(s.value / total) * 100}%`,
              background: s.color,
            }}
            title={`${s.label}: ${s.value}`}
          />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-4 text-xs text-[var(--ss-slate)]">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: s.color }}
            />
            {s.label}{" "}
            <strong className="tabular-nums text-[var(--ss-ink)]">
              {s.value}
            </strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Decision-first Overview control center. */
export function OverviewDashboard() {
  const params = useSearchParams();
  const siteHost =
    (params.get("url") || "https://lumina.example").replace(/^https?:\/\//, "") ||
    "lumina.example";
  const country = params.get("country") || "US";
  const language = params.get("language") || "en";
  const device = params.get("device") || "desktop";
  const data = overviewSample;

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-[#FEDF89] bg-[#FFFAEB] px-4 py-3 text-sm text-[#B45309]">
        <strong className="text-[var(--ss-ink)]">Sample workspace.</strong>{" "}
        Counts and scores are labeled demo data until a live crawl finishes for
        your domain. Auto-approve stays OFF.
      </div>

      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[28px] font-semibold tracking-tight text-[var(--ss-ink)] sm:text-[32px]">
            {siteHost}
          </h1>
          <p className="mt-1 text-sm text-[var(--ss-slate)]">
            SEO health report · Last scan: {data.lastScan}
          </p>
          <p className="mt-1 text-xs font-medium text-[var(--ss-slate)]">
            {country} / {language} / {device}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/"
            className="rounded-lg border border-[var(--ss-border)] bg-white px-3.5 py-2 text-sm font-semibold"
          >
            New site
          </Link>
          <Link
            href={`/onboarding?url=${encodeURIComponent(`https://${siteHost}`)}`}
            className="rounded-lg bg-[var(--ss-brand)] px-3.5 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
          >
            Run scan
          </Link>
        </div>
      </header>

      <section
        aria-label="Decision KPIs"
        className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
      >
        {decisionKpis.map((kpi) => (
          <KpiCard key={kpi.id} {...kpi} />
        ))}
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">What needs attention now</h2>
              <p className="mt-1 text-xs text-[var(--ss-slate)]">
                Critical and high-priority issues with affected page counts
              </p>
            </div>
            <Link
              href="/pages"
              className="text-xs font-semibold text-[var(--ss-brand)]"
            >
              Page audit →
            </Link>
          </div>
          <ul className="mt-4 space-y-3">
            {data.priorityActions
              .filter((a) => a.severity === "critical" || a.severity === "high")
              .map((item) => (
                <li
                  key={item.id}
                  className="rounded-lg border border-[var(--ss-border)] bg-[var(--ss-canvas)] p-3"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <SeverityBadge severity={item.severity} />
                    <span className="text-[10px] font-semibold uppercase text-[var(--ss-slate)]">
                      {item.surface}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-semibold">{item.title}</p>
                  <p className="mt-1 text-xs text-[var(--ss-slate)]">
                    {item.evidence}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <Link
                      href={item.fixHref}
                      className="rounded-md bg-[var(--ss-ink)] px-2.5 py-1 text-[11px] font-semibold text-white"
                    >
                      Review
                    </Link>
                    <Link
                      href="/pages"
                      className="rounded-md border border-[var(--ss-border)] bg-white px-2.5 py-1 text-[11px] font-semibold"
                    >
                      Pages
                    </Link>
                  </div>
                </li>
              ))}
          </ul>
        </section>

        <section className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
          <h2 className="text-lg font-semibold">SEO performance trend</h2>
          <p className="mt-1 text-xs text-[var(--ss-slate)]">
            Organic clicks, impressions, rankings — sample until GSC/GA4 connect
          </p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { label: "Clicks", value: "12.4k", delta: "+18%" },
              { label: "Impressions", value: "310k", delta: "+9%" },
              { label: "Avg position", value: "14.2", delta: "−1.1" },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-lg border border-[var(--ss-border)] bg-[var(--ss-canvas)] p-3"
              >
                <p className="text-[11px] text-[var(--ss-slate)]">{m.label}</p>
                <p className="mt-1 text-xl font-semibold tabular-nums">
                  {m.value}
                </p>
                <p className="text-xs font-semibold text-[var(--ss-success)]">
                  {m.delta}
                </p>
              </div>
            ))}
          </div>
          <svg
            viewBox="0 0 320 100"
            className="mt-4 h-24 w-full"
            aria-label="Clicks trend"
          >
            <polyline
              points="0,70 40,65 80,60 120,55 160,48 200,42 240,38 280,30 320,22"
              fill="none"
              stroke="var(--ss-brand)"
              strokeWidth="2.5"
            />
          </svg>
        </section>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
          <h2 className="text-lg font-semibold">Page health distribution</h2>
          <p className="mt-1 text-xs text-[var(--ss-slate)]">
            Healthy · warnings · critical across crawled URLs
          </p>
          <div className="mt-4">
            <HealthBars />
          </div>
          <Link
            href="/pages"
            className="mt-4 inline-block text-sm font-semibold text-[var(--ss-brand)]"
          >
            Open page-by-page audit →
          </Link>
        </section>

        <section className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
          <h2 className="text-lg font-semibold">Competitor comparison</h2>
          <p className="mt-1 text-xs text-[var(--ss-slate)]">
            Not only who is ahead — why, and what to ship
          </p>
          <ul className="mt-3 space-y-3">
            {data.competitorWins.map((c) => (
              <li
                key={c.competitor}
                className="border-b border-[var(--ss-border)] pb-3 last:border-0"
              >
                <p className="text-sm font-semibold">{c.competitor}</p>
                <p className="text-xs text-[var(--ss-slate)]">{c.gap}</p>
                <p className="mt-1 text-xs font-medium text-[var(--ss-brand)]">
                  {c.evidence}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
        <h2 className="text-lg font-semibold">Fix and deployment activity</h2>
        <p className="mt-1 text-xs text-[var(--ss-slate)]">
          Detected → approved → deployed → re-scanned
        </p>
        <ol className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          {data.activity.map((a) => (
            <li
              key={a.id}
              className={cn(
                "rounded-lg border border-[var(--ss-border)] px-3 py-2 text-xs",
                a.kind === "shipped" && "border-[#ABEFC6] bg-[#ECFDF3]",
                a.kind === "approved" && "border-[#B2DDFF] bg-[#EFF8FF]",
                a.kind === "finding" && "border-[#FECDCA] bg-[#FEF3F2]",
                a.kind === "rescanned" && "border-[#99F6E4] bg-[#F0FDFA]",
              )}
            >
              <span className="font-bold uppercase">{a.kind}</span>
              <span className="mt-0.5 block text-[var(--ss-ink)]">{a.label}</span>
              <span className="text-[var(--ss-slate)]">{a.at}</span>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href="/fixes"
            className="rounded-lg bg-[var(--ss-brand)] px-3 py-2 text-xs font-semibold text-white"
          >
            Review fixes
          </Link>
          <Link
            href="/reports"
            className="rounded-lg border border-[var(--ss-border)] px-3 py-2 text-xs font-semibold"
          >
            Executive report
          </Link>
        </div>
      </section>
    </div>
  );
}
