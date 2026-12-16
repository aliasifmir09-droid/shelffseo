"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { MiniBars, Sparkline } from "@/components/dashboard/sparkline";
import { DEMO_PLATFORM } from "@/lib/fixtures/demo-platform";

const baseSeries = [38, 41, 39, 44, 47, 45, 52, 49, 56, 58, 55, 61];

const issues = [
  {
    id: "ucp",
    title: "Agent / UCP signals missing",
    severity: "critical" as const,
    impact: -12,
    detail: "AI shopping agents can’t verify or buy from this catalog yet.",
  },
  {
    id: "schema",
    title: "Product schema incomplete",
    severity: "high" as const,
    impact: -8,
    detail: "Price, availability, and FAQ markup aren’t bound for discovery.",
  },
  {
    id: "titles",
    title: "Title / meta alignment gaps",
    severity: "medium" as const,
    impact: -5,
    detail: "Templates share weak titles across digital product pages.",
  },
  {
    id: "cwv",
    title: "LCP / image priority",
    severity: "medium" as const,
    impact: -4,
    detail: "Hero media isn’t prioritized for Core Web Vitals.",
  },
];

const upcoming = [
  { day: "Mon", label: "Re-scan sample PDP", when: "Today" },
  { day: "Tue", label: "Ship UCP starter diff", when: "Tomorrow" },
  { day: "Wed", label: "Unlock Autopilot run", when: "In 2 days" },
  { day: "Thu", label: "Compare AI citations", when: "In 3 days" },
];

/**
 * Free-trial customer dashboard — Tallylane-grade overview for SEO/AI visibility.
 * Soft cards, dark hero, KPI sparklines, and a what-if fix simulator.
 */
export function FreeTrialOverview() {
  const router = useRouter();
  const [fixed, setFixed] = useState<Record<string, boolean>>({
    ucp: false,
    schema: false,
    titles: false,
    cwv: false,
  });
  const [horizon, setHorizon] = useState<7 | 14 | 30>(14);
  const [ownUrl, setOwnUrl] = useState("");

  const openIssues = issues.filter((i) => !fixed[i.id]);
  const recovered = issues
    .filter((i) => fixed[i.id])
    .reduce((sum, i) => sum + Math.abs(i.impact), 0);

  const readiness = Math.min(92, 56 + recovered);
  const aiVisibility = Math.min(88, 41 + Math.round(recovered * 0.85));
  const projectedSeries = useMemo(() => {
    const boost = recovered / 30;
    return baseSeries.map((v, i) =>
      Math.round(v + boost * (i / (baseSeries.length - 1)) * horizon),
    );
  }, [recovered, horizon]);

  const lowest = Math.min(...projectedSeries);

  function toggleFix(id: string) {
    setFixed((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function analyzeOwnDomain(e: React.FormEvent) {
    e.preventDefault();
    const raw = ownUrl.trim();
    if (!raw) return;
    const withProto = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    router.push(
      `/free-url-test?url=${encodeURIComponent(withProto)}&scan=1`,
    );
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#F5D0A0] bg-[#FFF8EB] px-4 py-3 text-sm text-[#7A4F01]">
        <p className="font-bold text-[#5C3B00]">
          Demo workspace — not live data for your domains
        </p>
        <p className="mt-1 text-xs leading-relaxed sm:text-sm">
          Scores below use curated <strong>{DEMO_PLATFORM.brand}</strong> sample
          metrics (readiness, AI visibility, forecast). They do not reflect your
          crawl, indexation, or real LLM citations. Paste your domain to verify
          on a real URL before you commit.
        </p>
      </div>

      <form
        onSubmit={analyzeOwnDomain}
        className="flex flex-col gap-3 rounded-2xl border border-[#E8EAF2] bg-white p-4 shadow-[0_8px_30px_rgba(15,23,42,0.04)] sm:flex-row sm:items-end"
      >
        <div className="min-w-0 flex-1">
          <label
            htmlFor="own-domain-analyze"
            className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#008CA3]"
          >
            Verify on your domain
          </label>
          <input
            id="own-domain-analyze"
            type="text"
            value={ownUrl}
            onChange={(e) => setOwnUrl(e.target.value)}
            placeholder="https://yourstore.com"
            autoComplete="off"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#D7E0EE] bg-[#F8FAFD] px-3.5 text-sm text-[#0B1220] placeholder:text-[#8A9BB3] focus:border-[#00B8D4] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="h-11 shrink-0 rounded-xl bg-[#00B8D4] px-5 text-sm font-bold text-[#04131A] hover:bg-[#33CBE0]"
        >
          Analyze my site
        </button>
        <Link
          href="/compare"
          className="h-11 shrink-0 rounded-xl border border-[#D7E0EE] bg-white px-4 text-center text-sm font-semibold leading-[2.75rem] text-[#0B1220] hover:border-[#00B8D4]"
        >
          Compare vs research suites
        </Link>
      </form>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#008CA3]">
            Free trial · sample demo only
          </p>
          <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl">
            Visibility <span className="italic text-[#008CA3]">overview</span>
          </h1>
          <p className="mt-1 text-sm text-[#6B7C94]">
            {DEMO_PLATFORM.brand} sample baseline · subscribe unlocks Autopilot,
            code diffs, and live APIs when secrets are bound.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-[#E6EDF7] bg-white p-0.5 text-xs font-semibold shadow-[0_1px_0_rgba(15,23,42,0.03)]">
            {([7, 14, 30] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setHorizon(d)}
                className={`rounded-[10px] px-3 py-1.5 transition ${
                  horizon === d
                    ? "bg-[#0B1220] text-white"
                    : "text-[#4A5B73] hover:text-[#0B1220]"
                }`}
              >
                Next {d}d
              </button>
            ))}
          </div>
          <Link
            href={`/free-url-test?url=${encodeURIComponent(DEMO_PLATFORM.url)}&scan=1`}
            className="rounded-xl bg-[#0B1220] px-3.5 py-2 text-sm font-semibold text-white hover:bg-[#152036]"
          >
            Rescan demo
          </Link>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.05fr_1.35fr]">
        {/* Dark hero card — Tallylane balance-card energy */}
        <div className="relative overflow-hidden rounded-2xl bg-[linear-gradient(145deg,#07111F_0%,#0B2A36_55%,#083844_100%)] p-5 text-white shadow-[0_12px_40px_rgba(7,17,31,0.28)]">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-8 -top-10 h-40 w-40 rounded-full bg-[#00B8D4]/25 blur-3xl"
          />
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7AD4E4]">
            Readiness score
          </p>
          <p className="mt-3 font-[family-name:var(--font-display)] text-5xl font-bold tabular-nums tracking-tight">
            {readiness}
            <span className="text-2xl text-[#7AD4E4]">/100</span>
          </p>
          <p className="mt-2 text-sm text-[#A8B6CC]">
            {recovered > 0
              ? `+${recovered} pts from previewed AI fixes in this trial.`
              : "Toggle fixes in the simulator to preview growth."}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-[#8A9BB3]">
                AI visibility
              </p>
              <p className="mt-1 text-2xl font-bold tabular-nums">
                {aiVisibility}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-[#8A9BB3]">
                Open issues
              </p>
              <p className="mt-1 text-2xl font-bold tabular-nums">
                {openIssues.length}
              </p>
            </div>
          </div>
        </div>

        {/* Forecast chart card */}
        <div className="rounded-2xl border border-[#E6EDF7] bg-white/90 p-5 shadow-[0_8px_30px_rgba(15,23,42,0.04)] backdrop-blur-sm">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-[#6B7C94]">
                Visibility forecast
              </p>
              <p className="mt-1 text-3xl font-bold tabular-nums text-[#0B1220]">
                {projectedSeries[projectedSeries.length - 1]}
                <span className="ml-2 text-sm font-semibold text-[#0F766E]">
                  ↗ +{Math.max(0, projectedSeries.at(-1)! - baseSeries[0])}
                </span>
              </p>
            </div>
            <span className="rounded-lg bg-[#E6FAFD] px-2.5 py-1 text-[11px] font-bold text-[#008CA3]">
              Sample trial
            </span>
          </div>
          <div className="mt-4">
            <Sparkline
              points={projectedSeries}
              className="h-28 w-full"
              stroke="#00B8D4"
              fill="rgba(0,184,212,0.12)"
            />
          </div>
          <div className="mt-2 flex justify-between text-[11px] font-medium text-[#8A9BB3]">
            <span>Today</span>
            <span>Day {horizon}</span>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E6EDF7] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.03)]">
          <p className="text-xs font-semibold text-[#6B7C94]">Mentions</p>
          <p className="mt-1 text-2xl font-bold tabular-nums text-[#0B1220]">
            {60 + recovered * 2}
          </p>
          <p className="text-xs font-semibold text-[#0F766E]">+54 this period</p>
          <MiniBars
            values={[12, 18, 14, 22, 28, 24, 31, 36]}
            className="mt-3 flex h-10 items-end gap-1"
          />
        </div>
        <div className="rounded-2xl border border-[#E6EDF7] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.03)]">
          <p className="text-xs font-semibold text-[#6B7C94]">Site health</p>
          <p className="mt-1 text-2xl font-bold tabular-nums text-[#0B1220]">
            {Math.min(96, 56 + recovered)}%
          </p>
          <p className="text-xs text-[#6B7C94]">
            {openIssues.length} open · {issues.length - openIssues.length}{" "}
            preview-fixed
          </p>
          <div className="mt-3 flex h-10 items-center">
            <div className="relative h-10 w-10">
              <svg viewBox="0 0 36 36" className="h-10 w-10 -rotate-90">
                <circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke="#E6EDF7"
                  strokeWidth="4"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke="#00B8D4"
                  strokeWidth="4"
                  strokeDasharray={`${Math.min(96, 56 + recovered)}, 100`}
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <p className="ml-3 text-xs font-semibold text-[#008CA3]">
              Trial health ring
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-[#E6EDF7] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.03)]">
          <p className="text-xs font-semibold text-[#6B7C94]">Lowest forecast</p>
          <p className="mt-1 text-2xl font-bold tabular-nums text-[#0B1220]">
            {lowest}
          </p>
          <p className="text-xs text-[#6B7C94]">Before full fix unlock</p>
          <Sparkline
            points={[42, 40, 38, 41, 39, 37, 40, lowest]}
            className="mt-3 h-10 w-full"
            stroke="#155EEF"
            fill="rgba(21,94,239,0.1)"
          />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_0.9fr]">
        {/* What-if simulator */}
        <div className="rounded-2xl border border-[#E6EDF7] bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-[#0B1220]">
                Fix impact <span className="italic text-[#008CA3]">simulator</span>
              </h2>
              <p className="mt-1 text-sm text-[#6B7C94]">
                Preview AI fixes in free trial — subscribe to unlock Autopilot
                &amp; code diffs.
              </p>
            </div>
            <Link
              href="/pricing"
              className="rounded-xl bg-[#00B8D4] px-3.5 py-2 text-xs font-bold text-[#04131A] hover:bg-[#33CBE0]"
            >
              Subscribe to unlock
            </Link>
          </div>

          <ul className="mt-4 space-y-2">
            {issues.map((issue) => {
              const on = fixed[issue.id];
              return (
                <li
                  key={issue.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E6EDF7] bg-[#F8FAFD] px-3.5 py-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                          issue.severity === "critical"
                            ? "bg-[#FEE2E2] text-[#B42318]"
                            : issue.severity === "high"
                              ? "bg-[#FFEDD5] text-[#C2410C]"
                              : "bg-[#E6FAFD] text-[#008CA3]"
                        }`}
                      >
                        {issue.severity}
                      </span>
                      <p className="text-sm font-semibold text-[#0B1220]">
                        {issue.title}
                      </p>
                    </div>
                    <p className="mt-1 text-xs text-[#6B7C94]">{issue.detail}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleFix(issue.id)}
                    className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                      on
                        ? "bg-[#0B1220] text-[#7AD4E4]"
                        : "border border-[#D7E0EE] bg-white text-[#0B1220] hover:border-[#00B8D4]"
                    }`}
                  >
                    {on ? "Previewed" : `Preview +${Math.abs(issue.impact)}`}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#E6EDF7] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.03)]">
            <h3 className="text-sm font-bold text-[#0B1220]">Upcoming</h3>
            <ul className="mt-3 space-y-2">
              {upcoming.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl bg-[#F8FAFD] px-3 py-2.5"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1220] text-[10px] font-bold text-[#7AD4E4]">
                    {item.day}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0B1220]">
                      {item.label}
                    </p>
                    <p className="text-[11px] text-[#6B7C94]">{item.when}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#99E6F0] bg-[linear-gradient(135deg,#E6FAFD,#F0FBFD)] p-4">
            <p className="text-[11px] font-bold uppercase tracking-wide text-[#008CA3]">
              Trial gate
            </p>
            <p className="mt-1 text-sm font-bold text-[#0B1220]">
              {openIssues.length} sample issues · fixes &amp; Autopilot paywalled
            </p>
            <p className="mt-1 text-xs text-[#4A5B73]">
              Simulator previews impact only. Live DataForSEO / OpenRouter,
              code diffs, and Autopilot unlock on subscribe when secrets are
              bound — verify one real domain first.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href="/pricing"
                className="rounded-xl bg-[#00B8D4] px-3 py-2 text-xs font-bold text-[#04131A] hover:bg-[#33CBE0]"
              >
                Subscribe to unlock
              </Link>
              <Link
                href="/free-url-test"
                className="rounded-xl border border-[#D7E0EE] bg-white px-3 py-2 text-xs font-semibold text-[#0B1220]"
              >
                Test a real URL
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Projects table strip */}
      <div className="overflow-hidden rounded-2xl border border-[#E6EDF7] bg-white shadow-[0_1px_0_rgba(15,23,42,0.03)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6EDF7] px-4 py-3">
          <h3 className="text-sm font-bold text-[#0B1220]">Trial projects</h3>
          <Link
            href="/tools"
            className="text-xs font-semibold text-[#008CA3] hover:text-[#0B1220]"
          >
            Open full toolkit →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-[720px] w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#E6EDF7] bg-[#F8FAFD] text-[11px] font-bold uppercase tracking-wide text-[#6B7C94]">
                <th className="px-4 py-2.5">Project</th>
                <th className="px-3 py-2.5">Readiness</th>
                <th className="px-3 py-2.5">AI Vis.</th>
                <th className="px-3 py-2.5">Issues</th>
                <th className="px-3 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#E6EDF7]">
                <td className="px-4 py-3">
                  <p className="font-semibold">{DEMO_PLATFORM.brand}</p>
                  <p className="font-mono text-[11px] text-[#6B7C94]">
                    {DEMO_PLATFORM.host}
                  </p>
                </td>
                <td className="px-3 py-3 font-bold tabular-nums">{readiness}</td>
                <td className="px-3 py-3 font-bold tabular-nums text-[#008CA3]">
                  {aiVisibility}
                </td>
                <td className="px-3 py-3 tabular-nums">{openIssues.length}</td>
                <td className="px-3 py-3">
                  <span className="rounded-md bg-[#E6FAFD] px-2 py-0.5 text-[11px] font-bold text-[#008CA3]">
                    Free trial
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3">
                  <p className="font-semibold">Prospect Store</p>
                  <p className="font-mono text-[11px] text-[#6B7C94]">
                    prospect-store.example
                  </p>
                </td>
                <td className="px-3 py-3 font-bold tabular-nums">61</td>
                <td className="px-3 py-3 font-bold tabular-nums text-[#008CA3]">
                  34
                </td>
                <td className="px-3 py-3 tabular-nums">7</td>
                <td className="px-3 py-3">
                  <span className="rounded-md bg-[#F8FAFD] px-2 py-0.5 text-[11px] font-bold text-[#4A5B73]">
                    Pitch ready
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
