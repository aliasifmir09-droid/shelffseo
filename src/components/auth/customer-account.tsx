"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  CircleDot,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { BrandLogo, BrandMark } from "@/components/brand/brand-logo";
import type { CustomerReport } from "@/lib/auth/reports";
import type { OpsCase } from "@/lib/ops/types";

type NavId = "overview" | "issues" | "seo" | "local" | "reports" | "settings";

const STATUS_LABEL: Record<string, string> = {
  detected: "Detected",
  in_progress: "In progress",
  fixed: "Fixed",
  verified: "Verified",
  closed: "Closed",
};

const NAV: {
  id: NavId;
  label: string;
  icon: typeof LayoutDashboard;
  items: { id: string; label: string }[];
}[] = [
  {
    id: "overview",
    label: "Overview",
    icon: LayoutDashboard,
    items: [
      { id: "summary", label: "Dashboard" },
      { id: "setup", label: "Setup checklist" },
      { id: "activity", label: "Recent activity" },
    ],
  },
  {
    id: "issues",
    label: "Issues",
    icon: Wrench,
    items: [
      { id: "open", label: "Open issues" },
      { id: "in_progress", label: "In progress" },
      { id: "verified", label: "Verified" },
    ],
  },
  {
    id: "seo",
    label: "SEO",
    icon: Search,
    items: [
      { id: "score", label: "SEO score" },
      { id: "technical", label: "Technical" },
      { id: "content", label: "Content" },
    ],
  },
  {
    id: "local",
    label: "Local",
    icon: MapPin,
    items: [
      { id: "gbp", label: "Google Business" },
      { id: "nap", label: "NAP consistency" },
      { id: "reviews", label: "Reviews" },
    ],
  },
  {
    id: "reports",
    label: "Reports",
    icon: Activity,
    items: [
      { id: "latest", label: "Latest report" },
      { id: "history", label: "History" },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    items: [
      { id: "account", label: "Account" },
      { id: "notifications", label: "Notifications" },
    ],
  },
];

function hostOf(raw: string) {
  try {
    return new URL(raw.startsWith("http") ? raw : `https://${raw}`).hostname;
  } catch {
    return raw || "—";
  }
}

export function CustomerAccount() {
  const [email, setEmail] = useState<string | null>(null);
  const [cases, setCases] = useState<OpsCase[]>([]);
  const [reports, setReports] = useState<CustomerReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [nav, setNav] = useState<NavId>("overview");
  const [sub, setSub] = useState("summary");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [domain, setDomain] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [analyzeMsg, setAnalyzeMsg] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const me = await fetch("/api/auth/me", { cache: "no-store" });
      const meData = (await me.json()) as {
        authenticated?: boolean;
        email?: string;
      };
      if (!meData.authenticated || !meData.email) {
        window.location.href = "/login";
        return;
      }
      setEmail(meData.email);
      const res = await fetch("/api/account/history", { cache: "no-store" });
      if (res.status === 401) {
        window.location.href = "/login";
        return;
      }
      const data = (await res.json()) as {
        cases?: OpsCase[];
        reports?: CustomerReport[];
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Could not load your history.");
        return;
      }
      const next = data.cases || [];
      const nextReports = data.reports || [];
      setCases(next);
      setReports(nextReports);
      setSelectedId((prev) => {
        if (prev && next.some((c) => c.id === prev)) return prev;
        return next[0]?.id ?? null;
      });
      setSelectedReportId((prev) => {
        if (prev && nextReports.some((r) => r.id === prev)) return prev;
        return nextReports[0]?.id ?? null;
      });
      if (next[0]?.website) setDomain(hostOf(next[0].website));
      else if (nextReports[0]?.website) setDomain(hostOf(nextReports[0].website));
    } catch {
      setError("Could not reach your dashboard.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const selected = useMemo(
    () => cases.find((c) => c.id === selectedId) || null,
    [cases, selectedId],
  );
  const selectedReport = useMemo(
    () => reports.find((r) => r.id === selectedReportId) || null,
    [reports, selectedReportId],
  );

  const stats = useMemo(() => {
    const caseIssues = cases.flatMap((c) => c.issues);
    const reportIssues = reports.flatMap((r) => r.issues);
    const allIssues = caseIssues.length ? caseIssues : reportIssues;
    const open = allIssues.filter((i) => (i.status || "open") === "open").length;
    const fixed = allIssues.filter((i) => i.status === "fixed").length;
    const verified = allIssues.filter((i) => i.status === "verified").length;
    const scores = [
      ...cases.map((c) => c.score),
      ...reports.map((r) => r.score),
    ].filter((s): s is number => typeof s === "number");
    const avgScore =
      scores.length > 0
        ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
        : null;
    const inProgress = cases.filter((c) => c.status === "in_progress").length;
    return {
      projects: Math.max(cases.length, reports.length ? 1 : 0),
      open,
      fixed,
      verified,
      avgScore,
      inProgress,
      reports: reports.length,
      health:
        avgScore == null
          ? null
          : avgScore >= 80
            ? "Strong"
            : avgScore >= 55
              ? "Needs work"
              : "Critical",
    };
  }, [cases, reports]);

  const activeNav = NAV.find((n) => n.id === nav) || NAV[0];

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  }

  async function runAnalyze(e: React.FormEvent) {
    e.preventDefault();
    const q = domain.trim();
    if (!q) return;
    const url = q.startsWith("http") ? q : `https://${q}`;
    setAnalyzeMsg("");
    try {
      const res = await fetch("/api/account/save-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ website: url, rescan: true }),
      });
      const data = (await res.json()) as {
        error?: string;
        packagesPath?: string;
        contactPath?: string;
        report?: CustomerReport;
      };
      if (res.status === 429) {
        setAnalyzeMsg(
          data.error ||
            "Free check locked for 30 days. Buy a package or contact us.",
        );
        return;
      }
      if (!res.ok) {
        setAnalyzeMsg(data.error || "Could not run check.");
        return;
      }
      if (data.report) {
        setReports((prev) => [data.report!, ...prev]);
        setSelectedReportId(data.report.id);
        setNav("reports");
        setSub("latest");
        setAnalyzeMsg("Report saved to your history.");
      }
    } catch {
      setAnalyzeMsg("Network error while running check.");
    }
  }

  function switchNav(id: NavId) {
    setNav(id);
    const first = NAV.find((n) => n.id === id)?.items[0]?.id || "summary";
    setSub(first);
    setMobileNav(false);
  }

  return (
    <div className="ss-dash">
      <aside className="ss-dash-rail" aria-label="Primary">
        <Link href="/" className="ss-dash-rail-brand" aria-label="ShelfSEO">
          <BrandMark size={28} tone="dark" />
        </Link>
        {NAV.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              className={nav === item.id ? "ss-dash-rail-btn is-active" : "ss-dash-rail-btn"}
              aria-label={item.label}
              aria-pressed={nav === item.id}
              onClick={() => switchNav(item.id)}
            >
              <Icon size={18} strokeWidth={1.75} />
            </button>
          );
        })}
        <button
          type="button"
          className="ss-dash-rail-btn ss-dash-rail-logout"
          aria-label="Log out"
          onClick={() => void logout()}
        >
          <LogOut size={18} strokeWidth={1.75} />
        </button>
      </aside>

      <aside
        className={mobileNav ? "ss-dash-side is-open" : "ss-dash-side"}
        aria-label="Section"
      >
        <div className="ss-dash-side-head">
          <BrandLogo href="/" size="sm" tone="light" />
          <button
            type="button"
            className="ss-dash-side-close"
            aria-label="Close menu"
            onClick={() => setMobileNav(false)}
          >
            <X size={18} />
          </button>
        </div>
        <p className="ss-dash-side-title">{activeNav.label}</p>
        <nav className="ss-dash-side-nav">
          {activeNav.items.map((item) => (
            <button
              key={item.id}
              type="button"
              className={sub === item.id ? "ss-dash-side-link is-active" : "ss-dash-side-link"}
              onClick={() => {
                setSub(item.id);
                setMobileNav(false);
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>
        {cases.length > 0 ? (
          <div className="ss-dash-projects">
            <p className="ss-dash-side-title">Projects</p>
            {cases.map((c) => (
              <button
                key={c.id}
                type="button"
                className={
                  selectedId === c.id
                    ? "ss-dash-side-link is-active"
                    : "ss-dash-side-link"
                }
                onClick={() => {
                  setSelectedId(c.id);
                  setNav("overview");
                  setSub("summary");
                  if (c.website) setDomain(hostOf(c.website));
                }}
              >
                {c.company || c.name || hostOf(c.website) || "Project"}
              </button>
            ))}
          </div>
        ) : null}
      </aside>

      <div className="ss-dash-main">
        <header className="ss-dash-top">
          <button
            type="button"
            className="ss-dash-menu"
            aria-label="Open menu"
            onClick={() => setMobileNav(true)}
          >
            <Menu size={18} />
          </button>
          <div className="ss-dash-site">
            <span className="ss-dash-site-dot" aria-hidden />
            <strong>
              {selected
                ? hostOf(selected.website) || selected.company || "Your project"
                : "No project yet"}
            </strong>
          </div>
          <form className="ss-dash-top-search" onSubmit={runAnalyze}>
            <Search size={16} aria-hidden />
            <input
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="Enter website or keyword"
              aria-label="Analyze website"
            />
            <button type="submit">Analyze</button>
          </form>
          <div className="ss-dash-user">
            <span>{email}</span>
            <button type="button" onClick={() => void logout()}>
              Log out
            </button>
          </div>
        </header>

        <div className="ss-dash-body">
          {loading ? (
            <div className="ss-dash-loading">Loading your workspace…</div>
          ) : null}
          {error ? <p className="ss-dash-error">{error}</p> : null}

          {analyzeMsg ? (
            <p className="ss-dash-error" style={{ marginBottom: "0.85rem" }}>
              {analyzeMsg}{" "}
              {analyzeMsg.toLowerCase().includes("30") ? (
                <>
                  <Link href="/pricing">Packages</Link> ·{" "}
                  <Link href="/contact">Contact</Link>
                </>
              ) : null}
            </p>
          ) : null}

          {!loading && !error && cases.length === 0 && reports.length === 0 ? (
            <section className="ss-dash-hero">
              <p className="ss-dash-hero-kicker">
                <Sparkles size={14} aria-hidden /> Get started
              </p>
              <h1>Uncover where your brand should rank</h1>
              <p>
                One free check every 30 days. Run it with this email so the report
                stays in your dashboard. Extra checks need a package or Contact.
              </p>
              <form className="ss-dash-hero-form" onSubmit={runAnalyze}>
                <input
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  placeholder="Enter your domain"
                  aria-label="Domain to analyze"
                />
                <button type="submit">Analyze</button>
              </form>
              <div className="ss-dash-hero-links">
                <Link href="/free-seo-report">Free SEO report</Link>
                <Link href="/pricing">Packages</Link>
                <Link href="/contact">Start a project</Link>
              </div>
            </section>
          ) : null}

          {!loading && (cases.length > 0 || reports.length > 0) ? (
            <>
              <div className="ss-dash-page-head">
                <div>
                  <p className="ss-dash-crumb">Home · {activeNav.label}</p>
                  <h1>
                    {selected?.company || selected?.name || "SEO Dashboard"}
                    {selected?.website ? (
                      <span> · {hostOf(selected.website)}</span>
                    ) : null}
                  </h1>
                </div>
                <div className="ss-dash-page-actions">
                  <Link href="/contact" className="ss-dash-btn-ghost">
                    Request call
                  </Link>
                  <Link href="/free-seo-report" className="ss-dash-btn-primary">
                    New report
                  </Link>
                </div>
              </div>

              <section className="ss-dash-setup" aria-label="Setup progress">
                <div className="ss-dash-setup-top">
                  <h2>Finish your dashboard setup</h2>
                  <span>
                    {[
                      selected?.website,
                      selected?.company,
                      selected?.score != null,
                      selected?.issues.length,
                    ].filter(Boolean).length}
                    /4 complete
                  </span>
                </div>
                <div className="ss-dash-setup-grid">
                  <SetupStep
                    label="Domain"
                    done={Boolean(selected?.website)}
                    detail={selected?.website ? hostOf(selected.website) : "Add site"}
                  />
                  <SetupStep
                    label="Brand profile"
                    done={Boolean(selected?.company || selected?.name)}
                    detail={selected?.company || selected?.name || "Not set"}
                  />
                  <SetupStep
                    label="SEO score"
                    done={selected?.score != null}
                    detail={
                      selected?.score != null
                        ? `${selected.score}/100`
                        : "Run scan"
                    }
                  />
                  <SetupStep
                    label="Issue queue"
                    done={(selected?.issues.length || 0) > 0}
                    detail={
                      selected?.issues.length
                        ? `${selected.issues.length} tracked`
                        : "Waiting"
                    }
                  />
                </div>
              </section>

              <section className="ss-dash-metrics" aria-label="Key metrics">
                <Metric
                  label="SEO score"
                  value={stats.avgScore != null ? String(stats.avgScore) : "—"}
                  hint={stats.health || "Awaiting scan"}
                  tone={
                    stats.avgScore == null
                      ? "neutral"
                      : stats.avgScore >= 80
                        ? "good"
                        : stats.avgScore >= 55
                          ? "warn"
                          : "bad"
                  }
                />
                <Metric
                  label="Open issues"
                  value={String(stats.open)}
                  hint="Needs attention"
                  tone={stats.open > 0 ? "bad" : "good"}
                />
                <Metric
                  label="In progress"
                  value={String(stats.inProgress)}
                  hint="Active fixes"
                  tone="warn"
                />
                <Metric
                  label="Verified"
                  value={String(stats.verified)}
                  hint="Confirmed fixed"
                  tone="good"
                />
                <Metric
                  label="Past reports"
                  value={String(stats.reports)}
                  hint="Saved history"
                  tone="neutral"
                />
              </section>

              {reports.length > 0 ? (
                <section className="ss-dash-panel" aria-label="Previous reports">
                  <div className="ss-dash-panel-head">
                    <h2>Previous reports</h2>
                    <span>Login history · no re-check for 30 days</span>
                  </div>
                  <ul className="ss-dash-issue-rows">
                    {reports.map((report) => (
                      <li key={report.id}>
                        <button
                          type="button"
                          className="ss-dash-side-link"
                          style={{
                            gridColumn: "1 / -1",
                            display: "grid",
                            gridTemplateColumns: "1fr auto auto",
                            gap: "0.75rem",
                            width: "100%",
                            textAlign: "left",
                          }}
                          onClick={() => {
                            setSelectedReportId(report.id);
                            setNav("reports");
                            setSub("latest");
                            if (report.website) setDomain(hostOf(report.website));
                          }}
                        >
                          <div>
                            <strong>
                              {report.hostname || hostOf(report.website) || "Report"}
                            </strong>
                            <p>
                              {new Date(report.createdAt).toLocaleString()} ·{" "}
                              {report.source}
                            </p>
                          </div>
                          <em>
                            {report.score != null ? `${report.score}/100` : "—"}
                          </em>
                          <em>{report.issues.length} issues</em>
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              <section className="ss-dash-panels">
                <div className="ss-dash-panel">
                  <div className="ss-dash-panel-head">
                    <h2>Issue pipeline</h2>
                    <span>Detected → Verified</span>
                  </div>
                  {(selected?.issues.length
                    ? selected.issues
                    : selectedReport?.issues || []
                  ).length > 0 ? (
                    <ul className="ss-dash-issue-rows">
                      {(selected?.issues.length
                        ? selected.issues
                        : selectedReport?.issues || []
                      ).map((issue) => (
                        <li key={issue.id}>
                          <span
                            className={`ss-dash-sev is-${issue.severity === "critical" || issue.severity === "high" ? "hot" : "mid"}`}
                          >
                            {issue.severity}
                          </span>
                          <div>
                            <strong>{issue.title}</strong>
                            <p>{issue.detail}</p>
                          </div>
                          <em>{issue.status || "open"}</em>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="ss-dash-empty-panel">
                      <AlertTriangle size={18} aria-hidden />
                      <p>
                        No scanned issues yet. Your free check (once per 30 days)
                        or a ShelfSEO package fills this queue.
                      </p>
                    </div>
                  )}
                </div>

                <div className="ss-dash-panel">
                  <div className="ss-dash-panel-head">
                    <h2>Project details</h2>
                    <span>{STATUS_LABEL[selected?.status || ""] || "—"}</span>
                  </div>
                  {selected ? (
                    <dl className="ss-dash-detail-grid">
                      <div>
                        <dt>Contact</dt>
                        <dd>{selected.name || "—"}</dd>
                      </div>
                      <div>
                        <dt>Company</dt>
                        <dd>{selected.company || "—"}</dd>
                      </div>
                      <div>
                        <dt>Website</dt>
                        <dd>
                          {selected.website ? (
                            <a
                              href={
                                selected.website.startsWith("http")
                                  ? selected.website
                                  : `https://${selected.website}`
                              }
                              target="_blank"
                              rel="noreferrer"
                            >
                              {hostOf(selected.website)}
                            </a>
                          ) : (
                            "—"
                          )}
                        </dd>
                      </div>
                      <div>
                        <dt>Service</dt>
                        <dd>{selected.service || "—"}</dd>
                      </div>
                      <div>
                        <dt>Location</dt>
                        <dd>{selected.cityState || "—"}</dd>
                      </div>
                      <div>
                        <dt>Last scan</dt>
                        <dd>
                          {selected.lastScanAt
                            ? new Date(selected.lastScanAt).toLocaleString()
                            : "Not scanned"}
                        </dd>
                      </div>
                    </dl>
                  ) : (
                    <p className="ss-dash-muted">Select a project.</p>
                  )}
                  <div className="ss-dash-flow">
                    <FlowStep
                      icon={CircleDot}
                      label="Detected"
                      active={selected?.status === "detected"}
                    />
                    <FlowStep
                      icon={Activity}
                      label="In progress"
                      active={selected?.status === "in_progress"}
                    />
                    <FlowStep
                      icon={CheckCircle2}
                      label="Fixed"
                      active={selected?.status === "fixed"}
                    />
                    <FlowStep
                      icon={ShieldCheck}
                      label="Verified"
                      active={selected?.status === "verified"}
                    />
                  </div>
                </div>
              </section>
            </>
          ) : null}
        </div>
      </div>

      {mobileNav ? (
        <button
          type="button"
          className="ss-dash-backdrop"
          aria-label="Close navigation"
          onClick={() => setMobileNav(false)}
        />
      ) : null}
    </div>
  );
}

function SetupStep({
  label,
  done,
  detail,
}: {
  label: string;
  done: boolean;
  detail: string;
}) {
  return (
    <div className={done ? "ss-dash-setup-step is-done" : "ss-dash-setup-step"}>
      <span>{done ? "Done" : "Not set"}</span>
      <strong>{label}</strong>
      <em>{detail}</em>
    </div>
  );
}

function Metric({
  label,
  value,
  hint,
  tone,
}: {
  label: string;
  value: string;
  hint: string;
  tone: "good" | "warn" | "bad" | "neutral";
}) {
  return (
    <div className={`ss-dash-metric is-${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      <em>{hint}</em>
      <i className="ss-dash-spark" aria-hidden />
    </div>
  );
}

function FlowStep({
  icon: Icon,
  label,
  active,
}: {
  icon: typeof CircleDot;
  label: string;
  active?: boolean;
}) {
  return (
    <div className={active ? "ss-dash-flow-step is-active" : "ss-dash-flow-step"}>
      <Icon size={16} />
      <span>{label}</span>
    </div>
  );
}
