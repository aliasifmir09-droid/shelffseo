"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  CircleDot,
  FileText,
  Gauge,
  KeyRound,
  LayoutDashboard,
  Link2,
  LogOut,
  MapPin,
  Menu,
  Radar,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  Wrench,
  X,
} from "lucide-react";
import { BrandLogo, BrandMark } from "@/components/brand/brand-logo";
import { CustomerCompareScan } from "@/components/auth/customer-compare-scan";
import { CustomerResultBoard } from "@/components/auth/customer-result-board";
import {
  CustomerDashTools,
  recommendedToolsForIssues,
} from "@/components/auth/customer-dash-tools";
import {
  byFixPriority,
  issueBucket,
  plainIssue,
} from "@/lib/account/result-problems";
import { DOMAIN_SNAPSHOT_VERSION } from "@/lib/account/snapshot-version";
import type {
  CustomerCompareScan as CompareScanResult,
  CustomerDomainSnapshot,
  CustomerReport,
} from "@/lib/auth/reports";
import type { OpsCase, OpsIssue } from "@/lib/ops/types";
import { toolCategories, tools, type ToolCategoryId } from "@/lib/tools/catalog";

type NavId =
  | "overview"
  | "issues"
  | "seo"
  | "competitive"
  | "keywords"
  | "tracking"
  | "links"
  | "content"
  | "geo"
  | "local"
  | "ads"
  | "tools"
  | "reports"
  | "settings";

const TOOL_NAV_IDS = new Set<NavId>([
  "competitive",
  "keywords",
  "tracking",
  "links",
  "content",
  "geo",
  "ads",
  "tools",
]);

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
      { id: "content", label: "On-page content" },
    ],
  },
  {
    id: "competitive",
    label: "Competitive",
    icon: Target,
    items: [{ id: "all", label: "All competitive tools" }],
  },
  {
    id: "keywords",
    label: "Keywords",
    icon: KeyRound,
    items: [{ id: "all", label: "Keyword tools" }],
  },
  {
    id: "tracking",
    label: "Tracking",
    icon: Radar,
    items: [{ id: "all", label: "Rank tracking" }],
  },
  {
    id: "links",
    label: "Backlinks",
    icon: Link2,
    items: [{ id: "all", label: "Link tools" }],
  },
  {
    id: "content",
    label: "Content",
    icon: FileText,
    items: [{ id: "all", label: "Content tools" }],
  },
  {
    id: "geo",
    label: "AI / GEO",
    icon: Sparkles,
    items: [{ id: "all", label: "AI visibility" }],
  },
  {
    id: "local",
    label: "Local",
    icon: MapPin,
    items: [
      { id: "gbp", label: "Google Business" },
      { id: "nap", label: "NAP consistency" },
      { id: "reviews", label: "Reviews" },
      { id: "tools", label: "Local tools" },
    ],
  },
  {
    id: "ads",
    label: "Ads",
    icon: BarChart3,
    items: [{ id: "all", label: "Advertising tools" }],
  },
  {
    id: "tools",
    label: "All tools",
    icon: Wrench,
    items: [
      { id: "all", label: `All ${tools.length} tools` },
      ...toolCategories.map((category) => ({
        id: category.id,
        label: category.title,
      })),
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
      { id: "notifications", label: "Free check" },
    ],
  },
];

const CONTENT_IDS = ["title", "no-title", "no-description", "title-length", "schema", "no-schema"];
const TECHNICAL_IDS = ["no-h1", "dup-h1", "cwv-lcp", "cwv-inp", "cwv-cls", "broken"];

function hostOf(raw: string) {
  try {
    return new URL(raw.startsWith("http") ? raw : `https://${raw}`).hostname;
  } catch {
    return raw || "—";
  }
}

function plainReportIssue(issue: OpsIssue) {
  return plainIssue(issue);
}

function plainNextSteps(report: CustomerReport) {
  const open = report.issues.some(
    (issue) => issue.severity !== "pass" && issueStatus(issue) === "open",
  );
  return (report.details.nextSteps || []).filter((step) => {
    const text = step.toLowerCase();
    if (text.includes("compile shelfseo") || text.includes("approve patches") || text.includes("log in")) {
      return false;
    }
    if (!open && (text.includes("fix critical") || text.includes("highest-severity"))) {
      return false;
    }
    return true;
  });
}

function issueStatus(issue: OpsIssue) {
  return issue.status || (issue.severity === "pass" ? "verified" : "open");
}

function scoreTone(score: number | null) {
  if (score == null) return "neutral";
  if (score >= 80) return "good";
  if (score >= 55) return "warn";
  return "bad";
}

export function CustomerAccount() {
  const [email, setEmail] = useState<string | null>(null);
  const [cases, setCases] = useState<OpsCase[]>([]);
  const [reports, setReports] = useState<CustomerReport[]>([]);
  const [locked, setLocked] = useState(false);
  const [packageAccess, setPackageAccess] = useState(false);
  const [toolsUnlocked, setToolsUnlocked] = useState(false);
  const [lockedUntil, setLockedUntil] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState("");
  const [nav, setNav] = useState<NavId>("overview");
  const [sub, setSub] = useState("summary");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [domain, setDomain] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [analyzeMsg, setAnalyzeMsg] = useState("");
  const [snapshotSettledId, setSnapshotSettledId] = useState<string | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);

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
        lock?: { locked?: boolean; until?: string | null };
        packageAccess?: boolean;
        toolsUnlocked?: boolean;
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
      setLocked(Boolean(data.lock?.locked));
      setPackageAccess(Boolean(data.packageAccess));
      setToolsUnlocked(Boolean(data.toolsUnlocked));
      setLockedUntil(data.lock?.until || null);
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
      const latest = nextReports[0];
      if (latest) {
        void fetch("/api/account/refresh-result", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reportId: latest.id }),
        })
          .then(async (refreshRes) => {
            const refreshed = (await refreshRes.json().catch(() => null)) as {
              report?: CustomerReport;
            } | null;
            if (!refreshRes.ok || !refreshed?.report) return;
            setReports((current) =>
              current.map((report) =>
                report.id === refreshed.report!.id ? refreshed.report! : report,
              ),
            );
          })
          .catch(() => null);
      }
    } catch {
      setError("Could not reach your dashboard.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = board.getBoundingClientRect();
        board.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        board.style.setProperty("--my", `${event.clientY - rect.top}px`);
      });
    };
    board.addEventListener("pointermove", onMove);
    return () => {
      board.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  const selected = useMemo(
    () => cases.find((c) => c.id === selectedId) || null,
    [cases, selectedId],
  );
  const selectedReport = useMemo(
    () => reports.find((r) => r.id === selectedReportId) || reports[0] || null,
    [reports, selectedReportId],
  );

  const allIssues = useMemo(() => {
    if (selectedReport) {
      return selectedReport.issues;
    }
    if (selected?.issues.length) return selected.issues;
    return reports.flatMap((r) => r.issues);
  }, [selected, selectedReport, reports]);

  const snapshotPending = Boolean(
    selectedReport &&
      selectedReport.details.domainSnapshot?.version !== DOMAIN_SNAPSHOT_VERSION &&
      snapshotSettledId !== selectedReport.id,
  );

  useEffect(() => {
    const report = selectedReport;
    if (!report || report.details.domainSnapshot?.version === DOMAIN_SNAPSHOT_VERSION) return;
    let cancelled = false;
    fetch(`/api/account/domain-snapshot?reportId=${encodeURIComponent(report.id)}`, {
      cache: "no-store",
    })
      .then(async (res) => {
        const data = (await res.json().catch(() => null)) as {
          snapshot?: CustomerDomainSnapshot;
        } | null;
        if (cancelled) return;
        if (res.ok && data?.snapshot) {
          setReports((current) =>
            current.map((item) =>
              item.id === report.id
                ? {
                    ...item,
                    details: { ...item.details, domainSnapshot: data.snapshot },
                  }
                : item,
            ),
          );
        }
        setSnapshotSettledId(report.id);
      })
      .catch(() => {
        if (!cancelled) setSnapshotSettledId(report.id);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedReport]);

  const stats = useMemo(() => {
    const open = allIssues.filter((i) => issueStatus(i) === "open").length;
    const fixed = allIssues.filter((i) => issueStatus(i) === "fixed").length;
    const verified = allIssues.filter((i) => issueStatus(i) === "verified").length;
    const scores = [
      selectedReport?.score,
      selected?.score,
      ...reports.map((r) => r.score),
    ].filter((s): s is number => typeof s === "number");
    const avgScore = scores.length > 0 ? scores[0] : null;
    const inProgress = cases.filter((c) => c.status === "in_progress").length;
    const site =
      selected?.website ||
      selectedReport?.website ||
      selectedReport?.hostname ||
      "";
    return {
      projects: Math.max(cases.length, reports.length ? 1 : 0),
      open,
      fixed,
      verified,
      avgScore,
      inProgress,
      reports: reports.length,
      site,
      health:
        avgScore == null
          ? null
          : avgScore >= 80
            ? "Page setup only"
            : avgScore >= 55
              ? "Needs work"
              : "Critical",
    };
  }, [allIssues, cases, reports, selected, selectedReport]);

  const simpleReport = !toolsUnlocked && !packageAccess;
  const visibleNav = simpleReport
    ? NAV.filter((item) =>
        item.id === "overview" ||
        item.id === "issues" ||
        item.id === "reports" ||
        item.id === "settings",
      ).map((item) => ({
        ...item,
        label:
          item.id === "overview"
            ? "Report"
            : item.id === "issues"
              ? "Problems"
              : item.id === "reports"
                ? "Saved report"
                : "Account",
        items:
          item.id === "overview"
            ? [{ id: "summary", label: "Your result" }]
            : item.id === "issues"
              ? [{ id: "open", label: "Problems to fix" }]
              : item.id === "reports"
                ? [{ id: "latest", label: "Latest report" }]
                : [{ id: "account", label: "Account" }],
      }))
    : NAV;
  const activeNav = visibleNav.find((n) => n.id === nav) || visibleNav[0] || NAV[0];
  const hasData = cases.length > 0 || reports.length > 0;
  const latestPerf = selectedReport?.details?.performance || null;

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  }

  async function runAnalyze(e: React.FormEvent) {
    e.preventDefault();
    const q = domain.trim();
    if (!q || scanning) return;
    const url = q.startsWith("http") ? q : `https://${q}`;
    setAnalyzeMsg("");
    setScanning(true);
    const started = performance.now();
    try {
      const res = await fetch("/api/account/save-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ website: url, rescan: true }),
      });
      const data = (await res.json()) as {
        error?: string;
        report?: CustomerReport;
      };
      if (res.status === 429) {
        setLocked(true);
        setAnalyzeMsg(
          data.error ||
            "This email already used its one free report. Buy a package or contact us.",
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
        if (!packageAccess) setLocked(true);
        setNav("reports");
        setSub("latest");
        setAnalyzeMsg("Report saved to your dashboard.");
      }
    } catch {
      setAnalyzeMsg("Network error while running check.");
    } finally {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const left = reduce ? 0 : 1200 - (performance.now() - started);
      if (left > 0) {
        await new Promise((resolve) => window.setTimeout(resolve, left));
      }
      setScanning(false);
    }
  }

  function switchNav(id: NavId) {
    setAnalyzeMsg("");
    setNav(id);
    const first = NAV.find((n) => n.id === id)?.items[0]?.id || "summary";
    setSub(first);
    setMobileNav(false);
  }

  const filteredIssues = useMemo(() => {
    if (nav === "issues") {
      if (sub === "verified") {
        return allIssues.filter((i) => issueStatus(i) === "verified");
      }
      if (sub === "in_progress") {
        return selected?.status === "in_progress"
          ? allIssues.filter((i) => issueStatus(i) === "open")
          : [];
      }
      return byFixPriority(allIssues.filter((i) => issueStatus(i) === "open"));
    }
    if (nav === "seo" && sub === "content") {
      return allIssues.filter((i) =>
        CONTENT_IDS.some((id) => i.id.includes(id) || i.title.toLowerCase().includes("title") || i.title.toLowerCase().includes("description") || i.title.toLowerCase().includes("schema")),
      );
    }
    if (nav === "seo" && sub === "technical") {
      return allIssues.filter(
        (i) =>
          TECHNICAL_IDS.some((id) => i.id.includes(id)) ||
          /h1|canonical|https|speed|paint|layout|broken|robots/i.test(
            `${i.id} ${i.title}`,
          ),
      );
    }
    if (nav === "local") {
      return allIssues.filter((i) =>
        /local|gbp|google business|\bnap\b|review|maps/i.test(
          `${i.id} ${i.title} ${i.detail}`,
        ),
      );
    }
    if (nav === "overview") {
      return allIssues.filter((i) => issueStatus(i) === "open");
    }
    return allIssues;
  }, [allIssues, nav, selected?.status, sub]);

  return (
    <div
      ref={boardRef}
      className={scanning ? "ss-dash is-scanning" : "ss-dash"}
    >
      <div className="ss-dash-fx" aria-hidden>
        <span className="ss-dash-grid" />
        <span className="ss-dash-hex" />
        <span className="ss-dash-floor" />
        <span className="ss-dash-orb ss-dash-orb-a" />
        <span className="ss-dash-orb ss-dash-orb-b" />
        <span className="ss-dash-radar-bg" />
        <span className="ss-dash-scan" />
        <span className="ss-dash-glow" />
      </div>
      <aside className="ss-dash-rail" aria-label="Primary">
        <Link href="/" className="ss-dash-rail-brand" aria-label="ShelfSEO">
          <BrandMark size={28} tone="dark" />
        </Link>
        {visibleNav.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              className={
                nav === item.id ? "ss-dash-rail-btn is-active" : "ss-dash-rail-btn"
              }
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
          <BrandLogo href="/" size="sm" tone="dark" />
          <button
            type="button"
            className="ss-dash-side-close"
            aria-label="Close menu"
            onClick={() => setMobileNav(false)}
          >
            <X size={18} />
          </button>
        </div>
        <p className="ss-dash-side-title">{simpleReport ? "Your report" : "Workspace"}</p>
        <nav className="ss-dash-side-nav ss-dash-side-sections" aria-label="Dashboard sections">
          {visibleNav.map((item) => (
            <button
              key={item.id}
              type="button"
              className={
                nav === item.id ? "ss-dash-side-link is-active" : "ss-dash-side-link"
              }
              onClick={() => switchNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <p className="ss-dash-side-title">{activeNav.label}</p>
        <nav className="ss-dash-side-nav">
          {activeNav.items.map((item) => (
            <button
              key={item.id}
              type="button"
              className={
                sub === item.id ? "ss-dash-side-link is-active" : "ss-dash-side-link"
              }
              onClick={() => {
                setSub(item.id);
                setMobileNav(false);
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>
        {reports.length > 0 || cases.length > 0 ? (
          <div className="ss-dash-projects">
            <p className="ss-dash-side-title">Sites</p>
            {reports.map((report) => (
              <button
                key={report.id}
                type="button"
                className={
                  selectedReportId === report.id
                    ? "ss-dash-side-link is-active"
                    : "ss-dash-side-link"
                }
                onClick={() => {
                  setSelectedReportId(report.id);
                  setNav("reports");
                  setSub("latest");
                  if (report.website) setDomain(hostOf(report.website));
                }}
              >
                {report.hostname || hostOf(report.website) || "Report"}
                {packageAccess && report.email ? ` · ${report.email}` : ""}
              </button>
            ))}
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
              {stats.site
                ? hostOf(stats.site)
                : domain.trim()
                  ? hostOf(domain)
                  : "Add your website"}
            </strong>
            {simpleReport ? null : <em className="ss-dash-live">Live</em>}
          </div>
          {simpleReport ? null : (
            <form className="ss-dash-top-search" onSubmit={runAnalyze}>
              <Search size={16} aria-hidden />
              <input
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="Enter website to scan"
                aria-label="Analyze website"
              />
              <button type="submit" disabled={scanning || locked}>
                {scanning ? "Scanning…" : locked ? "Locked" : "Analyze"}
              </button>
            </form>
          )}
          {simpleReport ? null : (
            <Link href="/growth" className="text-sm font-semibold text-[var(--ss-blue)]">
              Growth watch
            </Link>
          )}
          <div className="ss-dash-user">
            <span>{email}</span>
            <button type="button" onClick={() => void logout()}>
              Log out
            </button>
          </div>
        </header>

        {!loading && email && !(simpleReport && (nav === "overview" || nav === "issues")) ? (
          <SignalStrip
            site={
              scanning && domain.trim()
                ? hostOf(domain)
                : stats.site
                  ? hostOf(stats.site)
                  : "No site"
            }
            score={stats.avgScore}
            open={stats.open}
            reports={stats.reports}
            locked={locked}
            scanning={scanning}
            simple={simpleReport}
          />
        ) : null}

        <div className="ss-dash-body">
          {scanning ? (
            <div className="ss-dash-radar-overlay" role="status">
              <div className="ss-dash-radar" aria-hidden>
                <span />
              </div>
              <p>Scanning {hostOf(domain)}</p>
              <em>Score, issues, and speed will land on this board.</em>
            </div>
          ) : null}
          {loading ? (
            <div className="ss-dash-loading">
              <span className="ss-dash-boot" aria-hidden />
              Opening your signal board…
            </div>
          ) : null}
          {error ? <p className="ss-dash-error">{error}</p> : null}

          {analyzeMsg ? (
            <p
              className={
                analyzeMsg.toLowerCase().includes("saved")
                  ? "ss-dash-ok"
                  : "ss-dash-error"
              }
              style={{ marginBottom: "0.85rem" }}
            >
              {analyzeMsg}{" "}
              {analyzeMsg.toLowerCase().includes("30") ||
              analyzeMsg.toLowerCase().includes("locked") ? (
                <>
                  <Link href="/pricing">Packages</Link> ·{" "}
                  <Link href="/contact">Contact</Link>
                </>
              ) : null}
            </p>
          ) : null}

          {!loading && !error && nav === "settings" ? (
            <SettingsView
              email={email}
              locked={locked}
              lockedUntil={lockedUntil}
              onLogout={() => void logout()}
            />
          ) : null}

          {!loading && !error && nav === "overview" && !hasData ? (
            <section className="ss-dash-hero">
              <p className="ss-dash-hero-kicker">
                <Sparkles size={14} aria-hidden /> Your first report
              </p>
              <h1>
                {packageAccess
                  ? "Scan any customer website and open every report"
                  : "Run a free check and keep it on this board"}
              </h1>
              <p>
                {packageAccess
                  ? "This company login can scan customer sites, open every saved report, and use the research tools."
                  : "One free SEO report for one website. The score, issues, and that report stay here after you log in."}
              </p>
              {locked ? (
                <p className="ss-dash-error">
                  This email already used its one free report.{" "}
                  <Link href="/pricing">See packages</Link> or{" "}
                  <Link href="/contact">contact ShelfSEO</Link>.
                </p>
              ) : (
                <form className="ss-dash-hero-form" onSubmit={runAnalyze}>
                  <input
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    placeholder="Enter your domain"
                    aria-label="Domain to analyze"
                  />
                  <button type="submit" disabled={scanning || locked}>
                    {scanning ? "Scanning…" : "Analyze"}
                  </button>
                </form>
              )}
              <div className="ss-dash-hero-links">
                <Link href="/free-seo-checker">Open full free report</Link>
                <Link href="/pricing">Packages</Link>
                <Link href="/contact">Start a project</Link>
              </div>
            </section>
          ) : null}

          {!loading && !error && TOOL_NAV_IDS.has(nav) ? (
            <CustomerDashTools
              category={
                nav === "tools"
                  ? sub === "all"
                    ? "all"
                    : (sub as ToolCategoryId)
                  : nav === "local"
                    ? "local"
                    : (nav as ToolCategoryId)
              }
              site={stats.site ? hostOf(stats.site) : undefined}
              unlocked={toolsUnlocked}
            />
          ) : null}

          {!loading && !error && nav === "local" && sub === "tools" ? (
            <CustomerDashTools
              category="local"
              site={stats.site ? hostOf(stats.site) : undefined}
              unlocked={toolsUnlocked}
            />
          ) : null}

          {!loading &&
          !error &&
          nav !== "settings" &&
          nav !== "overview" &&
          !TOOL_NAV_IDS.has(nav) &&
          !(nav === "local" && sub === "tools") &&
          !hasData ? (
            <section className="ss-dash-panel">
              <div className="ss-dash-panel-head">
                <h2>{activeNav.label}</h2>
                <span>Waiting for your first scan</span>
              </div>
              <div className="ss-dash-empty-panel">
                <AlertTriangle size={18} aria-hidden />
                <p>
                  Run your free check from Overview. After that, issues, SEO
                  scores, local notes, and report history show up here. Past
                  reports stay visible after login.
                </p>
              </div>
              <div className="ss-dash-hero-links" style={{ justifyContent: "flex-start" }}>
                <button
                  type="button"
                  className="ss-dash-btn-primary"
                  onClick={() => {
                    setNav("overview");
                    setSub("summary");
                  }}
                >
                  Go to Overview
                </button>
              </div>
            </section>
          ) : null}

          {!loading &&
          hasData &&
          nav !== "settings" &&
          !TOOL_NAV_IDS.has(nav) &&
          !(nav === "local" && sub === "tools") ? (
            <>
              {simpleReport && ((nav === "overview" && sub === "summary") || nav === "issues") ? null : (
              <div className="ss-dash-page-head">
                <div>
                  <p className="ss-dash-crumb">
                    {simpleReport
                      ? activeNav.label
                      : `Home · ${activeNav.label}${
                          sub ? ` · ${activeNav.items.find((i) => i.id === sub)?.label}` : ""
                        }`}
                  </p>
                  <h1>
                    {selected?.company ||
                      selected?.name ||
                      selectedReport?.hostname ||
                      "SEO Dashboard"}
                    {stats.site &&
                    hostOf(stats.site) !==
                      (selected?.company ||
                        selected?.name ||
                        selectedReport?.hostname ||
                        "") ? (
                      <span> · {hostOf(stats.site)}</span>
                    ) : null}
                  </h1>
                </div>
                <div className="ss-dash-page-actions">
                  <Link href="/contact" className="ss-dash-btn-ghost">
                    {simpleReport ? "Ask for the fix" : "Request call"}
                  </Link>
                  {simpleReport && locked ? null : (
                    <button
                      type="button"
                      className="ss-dash-btn-primary"
                      disabled={scanning || locked}
                      onClick={(e) => {
                        e.preventDefault();
                        void runAnalyze(e as unknown as React.FormEvent);
                      }}
                    >
                      {locked ? "Free check locked" : scanning ? "Scanning…" : packageAccess ? "Scan website" : "Run free check"}
                    </button>
                  )}
                </div>
              </div>
              )}

              {nav === "overview" && sub === "summary" && selectedReport ? (
                <CustomerResultBoard
                  key={`result-${selectedReport.id}`}
                  report={selectedReport}
                  onReport={(next) => {
                    setReports((current) =>
                      current.map((report) => (report.id === next.id ? next : report)),
                    );
                  }}
                />
              ) : null}

              {nav === "overview" && (sub === "summary" || sub === "setup") && !simpleReport ? (
                <section className="ss-dash-setup" aria-label="Setup progress">
                  <div className="ss-dash-setup-top">
                    <h2>Dashboard setup</h2>
                    <span>
                      {[
                        Boolean(stats.site),
                        Boolean(email),
                        stats.avgScore != null,
                        Boolean(selectedReport) && !snapshotPending,
                      ].filter(Boolean).length}
                      /4 complete
                    </span>
                  </div>
                  <div className="ss-dash-setup-grid">
                    <SetupStep
                      label="Domain"
                      done={Boolean(stats.site)}
                      detail={stats.site ? hostOf(stats.site) : "Add site"}
                    />
                    <SetupStep
                      label="Account"
                      done={Boolean(email)}
                      detail={email || "Sign in"}
                    />
                    <SetupStep
                      label="SEO score"
                      done={stats.avgScore != null}
                      detail={
                        stats.avgScore != null
                          ? `${stats.avgScore}/100`
                          : "Run scan"
                      }
                    />
                    <SetupStep
                      label="Issue queue"
                      done={Boolean(selectedReport) && !snapshotPending}
                      detail={
                        !selectedReport
                          ? "Waiting"
                          : snapshotPending
                            ? "Checking"
                            : stats.open
                              ? `${stats.open} open`
                              : "No open problems"
                      }
                    />
                  </div>
                </section>
              ) : null}

              {nav === "overview" && sub === "summary" && selectedReport ? (
                <CustomerCompareScan
                  key={`compare-${selectedReport.id}-${selectedReport.details.pageCheckVersion || 0}-${selectedReport.details.compareScan?.scannedAt || "none"}`}
                  report={selectedReport}
                  toolsUnlocked={toolsUnlocked}
                  onScanned={(compareScan: CompareScanResult) => {
                    setReports((current) =>
                      current.map((report) =>
                        report.id === selectedReport.id
                          ? { ...report, details: { ...report.details, compareScan } }
                          : report,
                      ),
                    );
                  }}
                />
              ) : null}

              {nav === "overview" && sub === "summary" && selectedReport && !toolsUnlocked ? (
                <section className="ss-dash-panel ss-dash-lock" aria-label="Contact for the solution">
                  <p className="ss-dash-crumb">Solution</p>
                  <h2>Contact ShelfSEO for the solution</h2>
                  <p className="ss-dash-muted">
                    The free scan shows the page problems on{" "}
                    {selectedReport.hostname || hostOf(selectedReport.website)} and one other website.
                    ShelfSEO does not take payment online. Request the fix and we will tell you how to
                    fix the issues.
                  </p>
                  <div className="ss-dash-hero-links" style={{ justifyContent: "flex-start" }}>
                    <Link href="/contact" className="ss-lock-btn ss-lock-btn-primary">
                      Contact ShelfSEO
                    </Link>
                    <a href="tel:+19174605550" className="ss-lock-btn">
                      Call ShelfSEO (917) 460-5550
                    </a>
                  </div>
                </section>
              ) : null}

              {nav === "overview" && sub === "summary" && !simpleReport ? (
                <section className="ss-dash-tools">
                  <div className="ss-dash-tools-head">
                    <div>
                      <p className="ss-dash-crumb">Toolkit</p>
                      <h2>{tools.length} tools on this board</h2>
                      <p className="ss-dash-muted">
                        Open a tool group, or jump into All tools.
                      </p>
                    </div>
                  </div>
                  <div className="ss-dash-tools-grid">
                    {toolCategories.map((category) => (
                      <button
                        key={category.id}
                        type="button"
                        className="ss-dash-tool-card"
                        onClick={() => {
                          const navId = (
                            [
                              "competitive",
                              "keywords",
                              "tracking",
                              "links",
                              "content",
                              "geo",
                              "local",
                              "ads",
                            ] as NavId[]
                          ).includes(category.id as NavId)
                            ? (category.id as NavId)
                            : "tools";
                          setNav(navId);
                          setSub(navId === "tools" ? category.id : navId === "local" ? "tools" : "all");
                        }}
                      >
                        <strong>{category.title}</strong>
                        <em>
                          {
                            tools.filter((tool) => tool.category === category.id)
                              .length
                          }{" "}
                          tools
                        </em>
                        <p>{category.blurb}</p>
                        <span>Open group</span>
                      </button>
                    ))}
                  </div>
                </section>
              ) : null}

              {nav === "overview" && sub === "activity" ? (
                <section className="ss-dash-panel">
                  <div className="ss-dash-panel-head">
                    <h2>Recent activity</h2>
                    <span>Latest scans and projects</span>
                  </div>
                  <ul className="ss-dash-activity">
                    {reports.slice(0, 8).map((report) => (
                      <li key={report.id}>
                        <Gauge size={16} aria-hidden />
                        <div>
                          <strong>
                            Scan · {report.hostname || hostOf(report.website)}
                          </strong>
                          <p>
                            {new Date(report.createdAt).toLocaleString()} · score{" "}
                            {report.score ?? "—"} · {report.issues.length} issues
                          </p>
                        </div>
                      </li>
                    ))}
                    {cases.slice(0, 6).map((item) => (
                      <li key={item.id}>
                        <Wrench size={16} aria-hidden />
                        <div>
                          <strong>
                            Project · {item.company || item.name || "ShelfSEO"}
                          </strong>
                          <p>
                            {STATUS_LABEL[item.status] || item.status} ·{" "}
                            {new Date(item.updatedAt).toLocaleString()}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {nav === "seo" && (sub === "score" || sub === "technical") ? (
                <section className="ss-dash-metrics" aria-label="SEO and speed">
                  <Metric
                    label="Combined score"
                    value={stats.avgScore != null ? String(stats.avgScore) : "—"}
                    hint={selectedReport?.mode || "Last scan"}
                    tone={scoreTone(stats.avgScore)}
                  />
                  <Metric
                    label="PageSpeed"
                    value={
                      latestPerf?.performanceScore != null
                        ? String(latestPerf.performanceScore)
                        : "—"
                    }
                    hint={latestPerf?.source === "pagespeed" ? "Live mobile" : "Sample or pending"}
                    tone={scoreTone(latestPerf?.performanceScore ?? null)}
                  />
                  <Metric
                    label="LCP"
                    value={latestPerf?.lcpMs != null ? `${latestPerf.lcpMs}ms` : "—"}
                    hint={latestPerf?.lcpRating || "unknown"}
                    tone={
                      latestPerf?.lcpRating === "good"
                        ? "good"
                        : latestPerf?.lcpRating === "poor"
                          ? "bad"
                          : "warn"
                    }
                  />
                  <Metric
                    label="INP"
                    value={latestPerf?.inpMs != null ? `${latestPerf.inpMs}ms` : "—"}
                    hint={latestPerf?.inpRating || "unknown"}
                    tone={
                      latestPerf?.inpRating === "good"
                        ? "good"
                        : latestPerf?.inpRating === "poor"
                          ? "bad"
                          : "warn"
                    }
                  />
                  <Metric
                    label="CLS"
                    value={latestPerf?.cls != null ? String(latestPerf.cls) : "—"}
                    hint={latestPerf?.clsRating || "unknown"}
                    tone={
                      latestPerf?.clsRating === "good"
                        ? "good"
                        : latestPerf?.clsRating === "poor"
                          ? "bad"
                          : "warn"
                    }
                  />
                </section>
              ) : null}

              {nav === "reports" && sub === "latest" && selectedReport ? (
                <>
                  <DigitalReport report={selectedReport} toolsUnlocked={toolsUnlocked} />
                  <CustomerDashTools
                    category="onpage"
                    site={selectedReport.hostname}
                    unlocked={toolsUnlocked}
                  />
                </>
              ) : null}

              {nav === "reports" && (sub === "history" || !selectedReport) ? (
                <section className="ss-dash-panel" aria-label="Previous reports">
                  <div className="ss-dash-panel-head">
                    <h2>Report history</h2>
                    <span>Saved after login · stays on this board</span>
                  </div>
                  {reports.length > 0 ? (
                    <ul className="ss-dash-issue-rows">
                      {reports.map((report) => (
                        <li key={report.id}>
                          <span className="ss-dash-sev is-mid">{report.score ?? "—"}</span>
                          <div>
                            <strong>
                              {report.hostname || hostOf(report.website) || "Report"}
                              {packageAccess && report.email ? ` · ${report.email}` : ""}
                            </strong>
                            <p>
                              {new Date(report.createdAt).toLocaleString()} ·{" "}
                              {report.source} · {report.issues.length} issues
                            </p>
                          </div>
                          <button
                            type="button"
                            className="ss-dash-side-link"
                            onClick={() => {
                              setSelectedReportId(report.id);
                              setSub("latest");
                            }}
                          >
                            Open
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="ss-dash-empty-panel">
                      <AlertTriangle size={18} aria-hidden />
                      <p>No saved reports yet. Run your free check above.</p>
                    </div>
                  )}
                </section>
              ) : null}

              {nav === "issues" ||
              nav === "seo" ||
              nav === "local" ||
              (nav === "overview" && sub === "summary" && !simpleReport) ? (
                <section className="ss-dash-panels">
                  <div className={`ss-dash-panel${simpleReport ? " is-simple-problems" : ""}`}>
                    <div className="ss-dash-panel-head">
                      <h2>
                        {nav === "local"
                          ? "Local signals"
                          : nav === "seo"
                            ? sub === "content"
                              ? "Content issues"
                              : "Technical issues"
                            : simpleReport
                              ? "Problems to fix"
                              : "Issue pipeline"}
                      </h2>
                      {simpleReport ? null : <span>Detected → Verified</span>}
                    </div>
                    {filteredIssues.length > 0 ? (
                      <ul className="ss-dash-issue-rows">
                        {filteredIssues.map((issue) => {
                          const plain = plainIssue(issue);
                          const serious = issueBucket(issue.severity) === "error";
                          return (
                            <li key={`${issue.id}-${issue.title}`}>
                              <span
                                className={`ss-dash-sev is-${serious ? "hot" : "mid"}`}
                              >
                                {serious ? "Serious" : "Smaller"}
                              </span>
                              <div>
                                <strong>{plain.title}</strong>
                                <p>
                                  {plain.detail.split("/").map((part, index, parts) => (
                                    <span key={`${part}-${index}`}>
                                      {index > 0 ? "/" : null}
                                      {part}
                                      {index < parts.length - 1 ? <wbr /> : null}
                                    </span>
                                  ))}
                                </p>
                              </div>
                              {simpleReport ? null : <em>{issueStatus(issue)}</em>}
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <div className="ss-dash-empty-panel">
                        <AlertTriangle size={18} aria-hidden />
                        <p>
                          {nav === "local"
                            ? "This homepage scan did not check Google Business, maps, or NAP. Open a local tool to look up map listings for this website."
                            : snapshotPending
                              ? "Checking the Google estimates for this website…"
                              : selectedReport
                                ? "This check found no open problems."
                                : "Nothing in this queue yet. Run the free check or contact us for a package."}
                        </p>
                      </div>
                    )}
                    {nav === "issues" && stats.open > 0 ? (
                      <div className="ss-dash-hero-links" style={{ justifyContent: "flex-start", marginTop: "0.85rem" }}>
                        <Link href="/contact" className="ss-lock-btn ss-lock-btn-primary">
                          Request the fix
                        </Link>
                        <a href="tel:+19174605550" className="ss-lock-btn">
                          Call ShelfSEO (917) 460-5550
                        </a>
                      </div>
                    ) : null}
                  </div>

                  {simpleReport && nav === "issues" ? null : (
                  <div className="ss-dash-panel">
                    <div className="ss-dash-panel-head">
                      <h2>{selected ? "Project details" : "Next step"}</h2>
                      <span>
                        {selected
                          ? STATUS_LABEL[selected.status] || selected.status
                          : locked
                            ? "Locked"
                            : "Ready"}
                      </span>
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
                          <dt>Last scan</dt>
                          <dd>
                            {selected.lastScanAt
                              ? new Date(selected.lastScanAt).toLocaleString()
                              : "Not scanned"}
                          </dd>
                        </div>
                      </dl>
                    ) : (
                      <p className="ss-dash-muted">
                        {packageAccess
                          ? "Full package is on for this email. Run a scan, open the tools, then use the fix list: audit, Fix Sprint, and a rescan."
                          : locked
                            ? "This email already used its one free report. Buy a package or contact ShelfSEO for another scan. The saved report stays open."
                            : "Run one free scan from the top bar. After that, another check needs a package or Contact."}
                      </p>
                    )}
                    <div className="ss-dash-flow">
                      <FlowStep
                        icon={CircleDot}
                        label="Detected"
                        active={
                          selected?.status === "detected" ||
                          (!selected && stats.open > 0)
                        }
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
                        active={
                          selected?.status === "verified" || stats.verified > 0
                        }
                      />
                    </div>
                    <div className="ss-dash-hero-links" style={{ justifyContent: "flex-start" }}>
                      <Link href="/pricing">See packages</Link>
                      <Link href="/contact">Talk to ShelfSEO</Link>
                    </div>
                  </div>
                  )}
                </section>
              ) : null}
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

function DigitalReport({
  report,
  toolsUnlocked,
}: {
  report: CustomerReport;
  toolsUnlocked: boolean;
}) {
  const perf = report.details?.performance;
  const open = report.issues.filter((i) => issueStatus(i) === "open").length;
  return (
    <section className="ss-dash-report" aria-label="Digital SEO report">
      <div className="ss-dash-report-score">
        <div className="ss-dash-scope">
          <span className="ss-dash-scope-orbit" aria-hidden />
          <div
            className={`ss-dash-ring is-${scoreTone(report.score)}`}
            style={{
              background: `conic-gradient(#38bdf8 ${Math.max(0, Math.min(100, report.score ?? 0)) * 3.6}deg, #1e293b 0)`,
            }}
          >
            <strong>
              {report.score == null ? "—" : <CountUp value={String(report.score)} />}
            </strong>
            <span>PAGE</span>
          </div>
        </div>
        <div>
          <p className="ss-dash-crumb">Saved report for this website</p>
          <h2>{report.hostname || hostOf(report.website)}</h2>
          <p className="ss-dash-muted">
            Page setup is {report.score == null ? "not scored" : `${report.score} out of 100`}.
            This checks the page itself. It does not mean a new website is already strong on Google.
          </p>
          <p className="ss-dash-muted">
            {new Date(report.createdAt).toLocaleString()}
          </p>
          <p className="ss-dash-muted">
            Website: {report.website || report.hostname}. Tools opened from this
            dashboard use this same website, not the sample store.
          </p>
          {report.details.fixStatus ? (
            <p className="ss-dash-muted">
              Fix status: {report.details.fixStatus.replace("_", " ")}.
              {report.details.fixNotes ? ` ${report.details.fixNotes}` : ""}
            </p>
          ) : null}
        </div>
      </div>
      <div className="ss-dash-metrics">
        <Metric
          label="Open issues"
          value={String(open)}
          hint={`${report.issues.length} total findings`}
          tone={open > 0 ? "bad" : "good"}
        />
        <Metric
          label="PageSpeed"
          value={
            perf?.performanceScore != null ? String(perf.performanceScore) : "—"
          }
          hint={perf?.mode === "live" ? "Live mobile" : "Not measured on this scan"}
          tone={scoreTone(perf?.performanceScore ?? null)}
        />
        <Metric
          label="LCP"
          value={perf?.lcpMs != null ? `${perf.lcpMs}ms` : "—"}
          hint={perf?.lcpRating || "unknown"}
          tone="neutral"
        />
        <Metric
          label="Source"
          value={report.mode === "live" ? "Live" : report.mode || "scan"}
          hint={report.source === "live-crawl" ? "Live page crawl" : report.source}
          tone="neutral"
        />
      </div>
      <SeverityBars issues={report.issues} />
      <ul className="ss-dash-issue-rows">
        {report.issues.map((issue) => {
          const plain = plainReportIssue(issue);
          return (
            <li key={`${issue.id}-${issue.title}`}>
              <span
                className={`ss-dash-sev is-${
                  issue.severity === "critical" || issue.severity === "high"
                    ? "hot"
                    : "mid"
                }`}
              >
                {issue.severity === "critical" || issue.severity === "high"
                  ? "Serious"
                  : issue.severity === "pass"
                    ? "OK"
                    : "Smaller"}
              </span>
              <div>
                <strong>{plain.title}</strong>
                <p>{plain.detail}</p>
              </div>
              <em>{issueStatus(issue)}</em>
            </li>
          );
        })}
      </ul>
      {plainNextSteps(report).length ? (
        <div className="ss-dash-reco">
          <p className="ss-dash-crumb">What to do next</p>
          <ul className="ss-dash-issue-rows">
            {plainNextSteps(report).map((step) => (
              <li key={step}>
                <div>
                  <p>{step}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <div className="ss-dash-reco">
        <p className="ss-dash-crumb">Open next on this website</p>
        <div className="ss-dash-hero-links" style={{ justifyContent: "flex-start" }}>
          {recommendedToolsForIssues(report.issues.map((issue) => issue.title)).map(
            (tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}?site=${encodeURIComponent(report.hostname || hostOf(report.website))}`}
              >
                {tool.slug === "keyword-overview" && !toolsUnlocked
                  ? "Contact for the solution"
                  : tool.name}
              </Link>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

function SeverityBars({ issues }: { issues: OpsIssue[] }) {
  const buckets = [
    { key: "critical", label: "Critical" },
    { key: "high", label: "High" },
    { key: "medium", label: "Medium" },
    { key: "pass", label: "Pass" },
  ] as const;
  const total = Math.max(issues.length, 1);
  return (
    <div className="ss-dash-sev-bars" aria-label="Issue severity">
      {buckets.map((bucket) => {
        const count = issues.filter((issue) => issue.severity === bucket.key).length;
        return (
          <div key={bucket.key}>
            <span>
              {bucket.label} · {count}
            </span>
            <i style={{ width: `${Math.round((count / total) * 100)}%` }} />
          </div>
        );
      })}
    </div>
  );
}

function SettingsView({
  email,
  locked,
  onLogout,
}: {
  email: string | null;
  locked: boolean;
  lockedUntil: string | null;
  onLogout: () => void;
}) {
  return (
    <section className="ss-dash-panel">
      <div className="ss-dash-panel-head">
        <h2>Account</h2>
        <span>Customer login</span>
      </div>
      <dl className="ss-dash-detail-grid">
        <div>
          <dt>Email</dt>
          <dd>{email || "—"}</dd>
        </div>
        <div>
          <dt>Free check</dt>
          <dd>
            {locked
              ? "One free report used"
              : "1 free report available"}
          </dd>
        </div>
        <div>
          <dt>Sign-in</dt>
          <dd>Google or email code</dd>
        </div>
        <div>
          <dt>Past reports</dt>
          <dd>Always available after login</dd>
        </div>
      </dl>
      <div className="ss-dash-page-actions" style={{ marginTop: "1rem" }}>
        <Link href="/pricing" className="ss-dash-btn-ghost">
          Packages
        </Link>
        <button type="button" className="ss-dash-btn-primary" onClick={onLogout}>
          Log out
        </button>
      </div>
    </section>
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

function SignalStrip({
  site,
  score,
  open,
  reports,
  locked,
  scanning,
  simple,
}: {
  site: string;
  score: number | null;
  open: number;
  reports: number;
  locked: boolean;
  scanning: boolean;
  simple?: boolean;
}) {
  if (simple) {
    return (
      <div className="ss-dash-signal is-simple" aria-label="Report status">
        <span>{scanning ? `Checking ${site}` : site}</span>
        <span>Score {score == null ? "—" : score}</span>
        <span>{open === 1 ? "1 problem" : `${open} problems`}</span>
        <span>{locked ? "Free report saved" : "Free report ready"}</span>
      </div>
    );
  }
  return (
    <div className="ss-dash-signal" aria-label="Live board status">
      <span>
        <i aria-hidden />
        {scanning ? "SCAN" : "NODE"} {site}
      </span>
      <span>PAGE {score == null ? "—" : score}</span>
      <span>QUEUE {open}</span>
      <span>REPORTS {reports}</span>
      <span>TOOLS {tools.length}</span>
      <span>{locked ? "WINDOW LOCKED" : "WINDOW OPEN"}</span>
      <b className="ss-dash-signal-wave" aria-hidden>
        {Array.from({ length: 16 }, (_, index) => (
          <i key={index} style={{ animationDelay: `${index * 0.08}s` }} />
        ))}
      </b>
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
      <strong>
        <CountUp value={value} />
      </strong>
      <em>{hint}</em>
      <i className="ss-dash-spark" aria-hidden />
    </div>
  );
}

function CountUp({ value }: { value: string }) {
  const numeric = Number(value);
  const [shown, setShown] = useState(Number.isFinite(numeric) ? 0 : value);

  useEffect(() => {
    if (!Number.isFinite(numeric)) {
      setShown(value);
      return;
    }
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(numeric);
      return;
    }
    const started = performance.now();
    const duration = 700;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - started) / duration);
      const eased = 1 - (1 - t) ** 3;
      setShown(Math.round(numeric * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [numeric, value]);

  return <>{shown}</>;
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
