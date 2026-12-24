"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  LayoutDashboard,
  Lock,
  Menu,
  Plus,
  Search,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { BrandLogo, BrandMark } from "@/components/brand/brand-logo";
import type { CustomerReport } from "@/lib/auth/reports";
import type { OpsCase, OpsIssue } from "@/lib/ops/types";
import { OPS_STATUSES } from "@/lib/ops/types";

type NavId = "overview" | "customers" | "issues" | "leads" | "add" | "tools";

type Subscription = {
  email: string;
  website: string;
  hostname: string;
  status: "requested" | "active";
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
      { id: "board", label: "Dashboard" },
      { id: "activity", label: "Recent activity" },
    ],
  },
  {
    id: "customers",
    label: "Customers",
    icon: Users,
    items: [
      { id: "report", label: "Customer report" },
      { id: "list", label: "All reports" },
    ],
  },
  {
    id: "issues",
    label: "Issues",
    icon: Wrench,
    items: [
      { id: "open", label: "Open" },
      { id: "in_progress", label: "In progress" },
      { id: "fixed", label: "Fixed" },
      { id: "verified", label: "Verified" },
    ],
  },
  {
    id: "leads",
    label: "Leads",
    icon: Activity,
    items: [
      { id: "detail", label: "Lead details" },
      { id: "list", label: "All leads" },
    ],
  },
  {
    id: "add",
    label: "Add data",
    icon: Plus,
    items: [
      { id: "scan", label: "Scan a customer site" },
      { id: "lead", label: "Add a lead" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    icon: Search,
    items: [{ id: "subscriptions", label: "Subscriptions" }],
  },
];

const STATUS_LABEL: Record<string, string> = {
  detected: "Detected",
  in_progress: "In progress",
  fixed: "Fixed",
  verified: "Verified",
  closed: "Closed",
  open: "Open",
};

function hostOf(raw: string) {
  try {
    return new URL(raw.startsWith("http") ? raw : `https://${raw}`).hostname;
  } catch {
    return raw || "—";
  }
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

function suggestedFix(issue: OpsIssue) {
  if (issue.id === "title-length" || issue.id === "no-title") {
    return "Rewrite the homepage title to 30–65 characters. Keep the brand and the main offer.";
  }
  if (issue.id === "description-length" || issue.id === "no-description") {
    return "Rewrite the meta description to 70–165 characters. Keep the real offer and location.";
  }
  if (issue.id === "no-h1" || issue.id === "dup-h1") {
    return "Use one clear H1 that matches the page offer.";
  }
  if (issue.id === "no-canonical") return "Add a canonical URL for the live homepage.";
  if (issue.id === "no-schema") return "Add JSON-LD that matches the business on the page.";
  if (issue.id === "noindex") {
    return "Remove the noindex robots tag if this page should appear in Google.";
  }
  return "Fix this on the live page, mark it Fixed, then rescan to verify.";
}

export function OpsAdminDashboard() {
  const [unlocked, setUnlocked] = useState(false);
  const [authConfigured, setAuthConfigured] = useState(true);
  const [devBypass, setDevBypass] = useState(false);
  const [key, setKey] = useState("");
  const [bootError, setBootError] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [nav, setNav] = useState<NavId>("overview");
  const [sub, setSub] = useState("board");
  const [mobileNav, setMobileNav] = useState(false);
  const [query, setQuery] = useState("");
  const [reports, setReports] = useState<CustomerReport[]>([]);
  const [cases, setCases] = useState<OpsCase[]>([]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [reportId, setReportId] = useState<string | null>(null);
  const [caseId, setCaseId] = useState<string | null>(null);

  const [scanEmail, setScanEmail] = useState("");
  const [scanSite, setScanSite] = useState("");
  const [lead, setLead] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    website: "",
    cityState: "",
    service: "",
    message: "",
  });
  const [issueDraft, setIssueDraft] = useState({
    title: "",
    detail: "",
    severity: "medium",
  });

  const selectedReport =
    reports.find((report) => report.id === reportId) || reports[0] || null;
  const selectedCase = cases.find((item) => item.id === caseId) || cases[0] || null;
  const activeNav = NAV.find((item) => item.id === nav) || NAV[0];

  const filteredReports = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return reports;
    return reports.filter((report) =>
      `${report.email} ${report.website} ${report.hostname}`.toLowerCase().includes(q),
    );
  }, [query, reports]);

  const filteredCases = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cases;
    return cases.filter((item) =>
      `${item.name} ${item.company} ${item.email} ${item.website}`
        .toLowerCase()
        .includes(q),
    );
  }, [cases, query]);

  const issueRows = useMemo(() => {
    return reports.flatMap((report) =>
      report.issues
        .filter((issue) => issue.severity !== "pass")
        .map((issue) => ({ report, issue })),
    );
  }, [reports]);

  const stats = useMemo(() => {
    const open = issueRows.filter((row) => issueStatus(row.issue) === "open").length;
    const inProgress = issueRows.filter(
      (row) => issueStatus(row.issue) === "in_progress",
    ).length;
    const fixed = issueRows.filter((row) => issueStatus(row.issue) === "fixed").length;
    const verified = issueRows.filter(
      (row) => issueStatus(row.issue) === "verified",
    ).length;
    return {
      customers: new Set(reports.map((report) => report.email)).size,
      reports: reports.length,
      leads: cases.length,
      open,
      inProgress,
      fixed,
      verified,
    };
  }, [cases.length, issueRows, reports]);

  const loadBoard = useCallback(async () => {
    setError("");
    const [reportRes, caseRes, toolRes] = await Promise.all([
      fetch("/api/ops/reports", { cache: "no-store" }),
      fetch("/api/ops/cases", { cache: "no-store" }),
      fetch("/api/ops/tool-subscriptions", { cache: "no-store" }),
    ]);
    if (reportRes.status === 401 || caseRes.status === 401) {
      setUnlocked(false);
      return;
    }
    const reportData = (await reportRes.json()) as {
      reports?: CustomerReport[];
      error?: string;
    };
    const caseData = (await caseRes.json()) as { cases?: OpsCase[]; error?: string };
    const toolData = (await toolRes.json()) as { subscriptions?: Subscription[] };
    if (!reportRes.ok) {
      setError(reportData.error || "Could not load customer reports.");
      return;
    }
    if (!caseRes.ok) {
      setError(caseData.error || "Could not load leads.");
      return;
    }
    const nextReports = reportData.reports || [];
    const nextCases = caseData.cases || [];
    setReports(nextReports);
    setCases(nextCases);
    setSubscriptions(toolData.subscriptions || []);
    setReportId((prev) =>
      prev && nextReports.some((report) => report.id === prev)
        ? prev
        : (nextReports[0]?.id ?? null),
    );
    setCaseId((prev) =>
      prev && nextCases.some((item) => item.id === prev)
        ? prev
        : (nextCases[0]?.id ?? null),
    );
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/ops/session", { cache: "no-store" });
        const data = (await res.json()) as {
          unlocked?: boolean;
          authConfigured?: boolean;
          devBypass?: boolean;
        };
        if (cancelled) return;
        setAuthConfigured(Boolean(data.authConfigured));
        setDevBypass(Boolean(data.devBypass));
        setUnlocked(Boolean(data.unlocked));
        if (data.unlocked) await loadBoard();
      } catch {
        if (!cancelled) setBootError("Could not reach the admin dashboard.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [loadBoard]);

  function switchNav(id: NavId) {
    setNav(id);
    setSub(NAV.find((item) => item.id === id)?.items[0]?.id || "board");
    setMobileNav(false);
    setNotice("");
  }

  function openReport(id: string) {
    setReportId(id);
    setNav("customers");
    setSub("report");
    setMobileNav(false);
  }

  async function unlock(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setBootError("");
    try {
      const res = await fetch("/api/ops/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setBootError(data.error || "Unlock failed.");
        return;
      }
      setUnlocked(true);
      setKey("");
      setLoading(true);
      await loadBoard();
    } catch {
      setBootError("Network error while unlocking.");
    } finally {
      setBusy(false);
      setLoading(false);
    }
  }

  async function lock() {
    await fetch("/api/ops/session", { method: "DELETE" });
    setUnlocked(false);
    setReports([]);
    setCases([]);
  }

  async function saveReport(
    patch: Record<string, unknown>,
    okMessage = "Saved. The customer dashboard shows this after they log in.",
  ) {
    if (!selectedReport) return;
    setBusy(true);
    const res = await fetch(`/api/ops/reports/${selectedReport.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    const data = (await res.json()) as { report?: CustomerReport; error?: string };
    setBusy(false);
    if (!res.ok || !data.report) {
      setError(data.error || "Could not save the customer report.");
      return;
    }
    setReports((prev) =>
      prev.map((report) => (report.id === data.report!.id ? data.report! : report)),
    );
    setError("");
    setNotice(okMessage);
  }

  async function rescanReport() {
    if (!selectedReport) return;
    setBusy(true);
    const res = await fetch(`/api/ops/reports/${selectedReport.id}/rescan`, {
      method: "POST",
    });
    const data = (await res.json()) as { report?: CustomerReport; error?: string };
    setBusy(false);
    if (!res.ok || !data.report) {
      setError(data.error || "Could not rescan that website.");
      return;
    }
    setReports((prev) =>
      prev.map((report) => (report.id === data.report!.id ? data.report! : report)),
    );
    const verified = data.report.issues.filter(
      (issue) => issueStatus(issue) === "verified",
    ).length;
    const open = data.report.issues.filter(
      (issue) =>
        issue.severity !== "pass" &&
        issueStatus(issue) !== "fixed" &&
        issueStatus(issue) !== "verified",
    ).length;
    setNotice(
      `Rescan finished. Score ${data.report.score ?? "—"}. ${verified} verified, ${open} still open.`,
    );
    setError("");
  }

  async function createReport(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/ops/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: scanEmail, website: scanSite }),
    });
    const data = (await res.json()) as { report?: CustomerReport; error?: string };
    setBusy(false);
    if (!res.ok || !data.report) {
      setError(data.error || "Could not scan that website.");
      return;
    }
    setReports((prev) => [data.report!, ...prev]);
    setReportId(data.report.id);
    setScanEmail("");
    setScanSite("");
    setNav("customers");
    setSub("report");
    setNotice("Customer report saved. You can mark fixes on this board.");
  }

  async function createLead(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/ops/cases", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
    const data = (await res.json()) as { case?: OpsCase; error?: string };
    setBusy(false);
    if (!res.ok || !data.case) {
      setError(data.error || "Could not save that lead.");
      return;
    }
    setCases((prev) => [data.case!, ...prev]);
    setCaseId(data.case.id);
    setLead({
      name: "",
      company: "",
      email: "",
      phone: "",
      website: "",
      cityState: "",
      service: "",
      message: "",
    });
    setNav("leads");
    setSub("detail");
    setNotice("Lead saved. You can edit the details and scan the site.");
  }

  async function patchCase(patch: Record<string, unknown>) {
    if (!selectedCase) return;
    setBusy(true);
    const res = await fetch(`/api/ops/cases/${selectedCase.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    const data = (await res.json()) as { case?: OpsCase; error?: string };
    setBusy(false);
    if (!res.ok || !data.case) {
      setError(data.error || "Could not save that lead.");
      return;
    }
    setCases((prev) =>
      prev.map((item) => (item.id === data.case!.id ? data.case! : item)),
    );
    setNotice("Lead saved.");
    setError("");
  }

  async function scanCase() {
    if (!selectedCase) return;
    setBusy(true);
    const res = await fetch(`/api/ops/cases/${selectedCase.id}/scan`, {
      method: "POST",
    });
    const data = (await res.json()) as { case?: OpsCase; error?: string };
    setBusy(false);
    if (!res.ok || !data.case) {
      setError(data.error || "Could not scan that website.");
      return;
    }
    setCases((prev) =>
      prev.map((item) => (item.id === data.case!.id ? data.case! : item)),
    );
    setNotice(`Scan finished. Score ${data.case.score ?? "—"}.`);
    setError("");
  }

  async function activateSubscription(email: string) {
    setBusy(true);
    const res = await fetch("/api/ops/tool-subscriptions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setBusy(false);
    if (!res.ok) {
      setError("Could not turn that subscription on.");
      return;
    }
    await loadBoard();
    setNotice("Tool subscription is on.");
  }

  if (!unlocked) {
    return (
      <div className="ss-dash">
        <div className="ss-dash-fx" aria-hidden>
          <span className="ss-dash-grid" />
          <span className="ss-dash-hex" />
          <span className="ss-dash-floor" />
          <span className="ss-dash-orb ss-dash-orb-a" />
          <span className="ss-dash-orb ss-dash-orb-b" />
        </div>
        <div className="ss-dash-admin-unlock">
          <section className="ss-dash-hero">
            <p className="ss-dash-hero-kicker">ShelfSEO admin</p>
            <h1>Open the customer board</h1>
            <p>
              Unlock with the team ops key. Then you can see every customer
              report, add data, and mark fixes.
            </p>
            <form className="ss-dash-hero-form" onSubmit={unlock}>
              <input
                type="password"
                value={key}
                onChange={(event) => setKey(event.target.value)}
                placeholder={
                  authConfigured
                    ? "Ops dashboard key"
                    : devBypass
                      ? "Dev unlock, any key or empty"
                      : "Set OPS_DASHBOARD_KEY first"
                }
                aria-label="Ops dashboard key"
                autoComplete="current-password"
              />
              <button type="submit" disabled={busy || (!authConfigured && !devBypass)}>
                {busy ? "Unlocking…" : "Unlock"}
              </button>
            </form>
            {bootError ? <p className="ss-dash-error">{bootError}</p> : null}
          </section>
        </div>
      </div>
    );
  }

  const visibleIssues = issueRows.filter((row) => {
    if (nav !== "issues") return true;
    return issueStatus(row.issue) === sub;
  });

  return (
    <div className="ss-dash">
      <div className="ss-dash-fx" aria-hidden>
        <span className="ss-dash-grid" />
        <span className="ss-dash-hex" />
        <span className="ss-dash-floor" />
        <span className="ss-dash-orb ss-dash-orb-a" />
        <span className="ss-dash-orb ss-dash-orb-b" />
        <span className="ss-dash-radar-bg" />
        <span className="ss-dash-glow" />
      </div>

      <aside className="ss-dash-rail" aria-label="Admin">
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
          aria-label="Lock admin"
          onClick={() => void lock()}
        >
          <Lock size={18} strokeWidth={1.75} />
        </button>
      </aside>

      <aside className={mobileNav ? "ss-dash-side is-open" : "ss-dash-side"} aria-label="Section">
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
        <p className="ss-dash-side-title">Admin</p>
        <nav className="ss-dash-side-nav ss-dash-side-sections" aria-label="Admin sections">
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              className={nav === item.id ? "ss-dash-side-link is-active" : "ss-dash-side-link"}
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
        {filteredReports.length > 0 ? (
          <div className="ss-dash-projects">
            <p className="ss-dash-side-title">Customers</p>
            {filteredReports.slice(0, 12).map((report) => (
              <button
                key={report.id}
                type="button"
                className={
                  selectedReport?.id === report.id
                    ? "ss-dash-side-link is-active"
                    : "ss-dash-side-link"
                }
                onClick={() => openReport(report.id)}
              >
                <span className="ss-dash-admin-site">
                  {report.hostname || hostOf(report.website)}
                  <small>{report.email}</small>
                </span>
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
              {selectedReport
                ? selectedReport.hostname || hostOf(selectedReport.website)
                : "Admin board"}
            </strong>
            <em className="ss-dash-live">Admin</em>
          </div>
          <form
            className="ss-dash-top-search"
            onSubmit={(event) => {
              event.preventDefault();
              setNav("customers");
              setSub("list");
            }}
          >
            <Search size={16} aria-hidden />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search customer, email, or site"
              aria-label="Search customers"
            />
            <button type="submit">Search</button>
          </form>
          <div className="ss-dash-user">
            <span>Ops</span>
            <button type="button" onClick={() => void lock()}>
              Lock
            </button>
          </div>
        </header>

        <div className="ss-dash-body">
          {loading ? (
            <div className="ss-dash-loading">
              <span className="ss-dash-boot" aria-hidden />
              Opening the admin board…
            </div>
          ) : null}
          {error ? <p className="ss-dash-error">{error}</p> : null}
          {notice && nav !== "customers" && nav !== "overview" ? (
            <p className="ss-dash-ok">{notice}</p>
          ) : null}

          {!loading && nav === "overview" ? (
            <>
              <div className="ss-dash-page-head">
                <div>
                  <p className="ss-dash-crumb">Admin · Overview</p>
                  <h1>Customer fix board</h1>
                </div>
                <div className="ss-dash-page-actions">
                  <button
                    type="button"
                    className="ss-dash-btn-ghost"
                    onClick={() => switchNav("add")}
                  >
                    Add data
                  </button>
                  <button
                    type="button"
                    className="ss-dash-btn-primary"
                    onClick={() => {
                      setNav("customers");
                      setSub("report");
                    }}
                  >
                    Open customer report
                  </button>
                </div>
              </div>
              <section className="ss-dash-metrics" aria-label="Admin metrics">
                <Metric label="Customers" value={String(stats.customers)} hint={`${stats.reports} reports`} />
                <Metric label="Open issues" value={String(stats.open)} hint="Needs a fix" tone={stats.open ? "bad" : "good"} />
                <Metric label="In progress" value={String(stats.inProgress)} hint="Being fixed" tone="warn" />
                <Metric label="Verified" value={String(stats.verified)} hint="Confirmed on rescan" tone="good" />
                <Metric label="Leads" value={String(stats.leads)} hint="Contact and call-backs" />
              </section>
              {sub === "activity" ? (
                <section className="ss-dash-panel">
                  <div className="ss-dash-panel-head">
                    <h2>Recent activity</h2>
                    <span>Latest customer reports and leads</span>
                  </div>
                  <ul className="ss-dash-activity">
                    {reports.slice(0, 8).map((report) => (
                      <li key={report.id}>
                        <Activity size={16} aria-hidden />
                        <div>
                          <strong>
                            {report.hostname || hostOf(report.website)} · {report.email}
                          </strong>
                          <p>
                            Score {report.score ?? "—"} · {report.issues.length} issues ·{" "}
                            {new Date(report.createdAt).toLocaleString()}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : selectedReport ? (
                <ReportBoard
                  report={selectedReport}
                  busy={busy}
                  notice={notice}
                  issueDraft={issueDraft}
                  setIssueDraft={setIssueDraft}
                  onSave={saveReport}
                  onRescan={() => void rescanReport()}
                />
              ) : (
                <EmptyState
                  title="No customer reports yet"
                  body="Scan a customer website from Add data. The score and issues land on this board."
                  action="Add a customer scan"
                  onAction={() => switchNav("add")}
                />
              )}
            </>
          ) : null}

          {!loading && nav === "customers" ? (
            <>
              <div className="ss-dash-page-head">
                <div>
                  <p className="ss-dash-crumb">Admin · Customers</p>
                  <h1>
                    {selectedReport
                      ? selectedReport.hostname || hostOf(selectedReport.website)
                      : "Customer reports"}
                  </h1>
                </div>
              </div>
              {sub === "list" || !selectedReport ? (
                <ReportList reports={filteredReports} onOpen={openReport} />
              ) : (
                <ReportBoard
                  report={selectedReport}
                  busy={busy}
                  notice={notice}
                  issueDraft={issueDraft}
                  setIssueDraft={setIssueDraft}
                  onSave={saveReport}
                  onRescan={() => void rescanReport()}
                />
              )}
            </>
          ) : null}

          {!loading && nav === "issues" ? (
            <section className="ss-dash-panel">
              <div className="ss-dash-panel-head">
                <h2>{STATUS_LABEL[sub] || "Issues"}</h2>
                <span>{visibleIssues.length} in this queue</span>
              </div>
              {visibleIssues.length === 0 ? (
                <EmptyState
                  title="Nothing in this queue"
                  body="Open a customer report to mark a fix, or scan a site from Add data."
                />
              ) : (
                <ul className="ss-dash-issue-rows">
                  {visibleIssues.map(({ report, issue }) => (
                    <li key={`${report.id}-${issue.id}`}>
                      <span
                        className={`ss-dash-sev is-${
                          issue.severity === "critical" || issue.severity === "high"
                            ? "hot"
                            : "mid"
                        }`}
                      >
                        {issue.severity}
                      </span>
                      <div>
                        <strong>{issue.title}</strong>
                        <p>
                          {report.hostname || hostOf(report.website)} · {report.email}
                        </p>
                        <p>{issue.detail}</p>
                      </div>
                      <button
                        type="button"
                        className="ss-dash-side-link"
                        onClick={() => openReport(report.id)}
                      >
                        Fix
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ) : null}

          {!loading && nav === "leads" ? (
            <>
              <div className="ss-dash-page-head">
                <div>
                  <p className="ss-dash-crumb">Admin · Leads</p>
                  <h1>{selectedCase?.company || selectedCase?.name || "Leads"}</h1>
                </div>
              </div>
              {sub === "list" || !selectedCase ? (
                <section className="ss-dash-panel">
                  <div className="ss-dash-panel-head">
                    <h2>All leads</h2>
                    <span>{filteredCases.length}</span>
                  </div>
                  {filteredCases.length === 0 ? (
                    <EmptyState
                      title="No leads yet"
                      body="Contact forms land here. You can also add a lead from Add data."
                      action="Add a lead"
                      onAction={() => {
                        setNav("add");
                        setSub("lead");
                      }}
                    />
                  ) : (
                    <ul className="ss-dash-issue-rows">
                      {filteredCases.map((item) => (
                        <li key={item.id}>
                          <span className="ss-dash-sev is-mid">
                            {STATUS_LABEL[item.status]}
                          </span>
                          <div>
                            <strong>{item.company || item.name || "Lead"}</strong>
                            <p>
                              {item.email || item.phone || "No contact"} ·{" "}
                              {item.website || "No website"}
                            </p>
                          </div>
                          <button
                            type="button"
                            className="ss-dash-side-link"
                            onClick={() => {
                              setCaseId(item.id);
                              setSub("detail");
                            }}
                          >
                            Open
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ) : (
                <LeadBoard
                  item={selectedCase}
                  busy={busy}
                  onSave={(patch) => void patchCase(patch)}
                  onScan={() => void scanCase()}
                />
              )}
            </>
          ) : null}

          {!loading && nav === "add" ? (
            <section className="ss-dash-panel">
              <div className="ss-dash-panel-head">
                <h2>{sub === "lead" ? "Add a lead" : "Scan a customer site"}</h2>
                <span>Saved to the same board the customer sees</span>
              </div>
              {sub === "lead" ? (
                <form className="ss-dash-admin-form" onSubmit={createLead}>
                  <label>
                    Name
                    <input
                      value={lead.name}
                      onChange={(event) => setLead({ ...lead, name: event.target.value })}
                    />
                  </label>
                  <label>
                    Company
                    <input
                      value={lead.company}
                      onChange={(event) =>
                        setLead({ ...lead, company: event.target.value })
                      }
                    />
                  </label>
                  <label>
                    Email
                    <input
                      type="email"
                      value={lead.email}
                      onChange={(event) => setLead({ ...lead, email: event.target.value })}
                    />
                  </label>
                  <label>
                    Phone
                    <input
                      value={lead.phone}
                      onChange={(event) => setLead({ ...lead, phone: event.target.value })}
                    />
                  </label>
                  <label>
                    Website
                    <input
                      value={lead.website}
                      onChange={(event) =>
                        setLead({ ...lead, website: event.target.value })
                      }
                    />
                  </label>
                  <label>
                    City / state
                    <input
                      value={lead.cityState}
                      onChange={(event) =>
                        setLead({ ...lead, cityState: event.target.value })
                      }
                    />
                  </label>
                  <label>
                    Service
                    <input
                      value={lead.service}
                      onChange={(event) =>
                        setLead({ ...lead, service: event.target.value })
                      }
                    />
                  </label>
                  <label className="ss-dash-admin-span">
                    Message
                    <textarea
                      rows={3}
                      value={lead.message}
                      onChange={(event) =>
                        setLead({ ...lead, message: event.target.value })
                      }
                    />
                  </label>
                  <button type="submit" className="ss-dash-btn-primary" disabled={busy}>
                    {busy ? "Saving…" : "Save lead"}
                  </button>
                </form>
              ) : (
                <form className="ss-dash-admin-form" onSubmit={createReport}>
                  <label>
                    Customer email
                    <input
                      type="email"
                      required
                      value={scanEmail}
                      onChange={(event) => setScanEmail(event.target.value)}
                      placeholder="customer@company.com"
                    />
                  </label>
                  <label>
                    Website
                    <input
                      required
                      value={scanSite}
                      onChange={(event) => setScanSite(event.target.value)}
                      placeholder="https://example.com"
                    />
                  </label>
                  <p className="ss-dash-muted ss-dash-admin-span">
                    This scans the live homepage, saves the report under that
                    email, and opens the fix list.
                  </p>
                  <button type="submit" className="ss-dash-btn-primary" disabled={busy}>
                    {busy ? "Scanning…" : "Scan and save report"}
                  </button>
                </form>
              )}
            </section>
          ) : null}

          {!loading && nav === "tools" ? (
            <section className="ss-dash-panel">
              <div className="ss-dash-panel-head">
                <h2>Tool subscriptions</h2>
                <span>{subscriptions.length}</span>
              </div>
              {subscriptions.length === 0 ? (
                <EmptyState
                  title="No subscription requests"
                  body="When a customer asks for tools, the request shows up here."
                />
              ) : (
                <ul className="ss-dash-issue-rows">
                  {subscriptions.map((item) => (
                    <li key={item.email}>
                      <span className="ss-dash-sev is-mid">{item.status}</span>
                      <div>
                        <strong>{item.email}</strong>
                        <p>{item.hostname || item.website}</p>
                      </div>
                      {item.status !== "active" ? (
                        <button
                          type="button"
                          className="ss-dash-btn-primary"
                          disabled={busy}
                          onClick={() => void activateSubscription(item.email)}
                        >
                          Turn tools on
                        </button>
                      ) : (
                        <em>On</em>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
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

function ReportList({
  reports,
  onOpen,
}: {
  reports: CustomerReport[];
  onOpen: (id: string) => void;
}) {
  return (
    <section className="ss-dash-panel">
      <div className="ss-dash-panel-head">
        <h2>All reports</h2>
        <span>{reports.length}</span>
      </div>
      {reports.length === 0 ? (
        <EmptyState
          title="No matching reports"
          body="Search another email or website, or scan a customer site from Add data."
        />
      ) : (
        <ul className="ss-dash-issue-rows">
          {reports.map((report) => (
            <li key={report.id}>
              <span className="ss-dash-sev is-mid">{report.score ?? "—"}</span>
              <div>
                <strong>{report.hostname || hostOf(report.website)}</strong>
                <p>
                  {report.email} · {report.issues.length} issues ·{" "}
                  {STATUS_LABEL[report.details.fixStatus || "detected"]}
                </p>
              </div>
              <button
                type="button"
                className="ss-dash-side-link"
                onClick={() => onOpen(report.id)}
              >
                Open
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ReportBoard({
  report,
  busy,
  notice,
  issueDraft,
  setIssueDraft,
  onSave,
  onRescan,
}: {
  report: CustomerReport;
  busy: boolean;
  notice: string;
  issueDraft: { title: string; detail: string; severity: string };
  setIssueDraft: (next: { title: string; detail: string; severity: string }) => void;
  onSave: (patch: Record<string, unknown>, okMessage?: string) => Promise<void>;
  onRescan: () => void;
}) {
  const open = report.issues.filter((issue) => issueStatus(issue) === "open").length;
  return (
    <>
      <section className="ss-dash-report" aria-label="Customer report">
        <div className="ss-dash-report-score">
          <div className="ss-dash-scope">
            <span className="ss-dash-scope-orbit" aria-hidden />
            <div
              className={`ss-dash-ring is-${scoreTone(report.score)}`}
              style={{
                background: `conic-gradient(#38bdf8 ${Math.max(0, Math.min(100, report.score ?? 0)) * 3.6}deg, #1e293b 0)`,
              }}
            >
              <strong>{report.score ?? "—"}</strong>
              <span>SEO</span>
            </div>
          </div>
          <div>
            <p className="ss-dash-crumb">Customer report</p>
            <h2>{report.hostname || hostOf(report.website)}</h2>
            <p className="ss-dash-muted">
              {report.summary || "Scan complete."}{" "}
              {new Date(report.createdAt).toLocaleString()}
            </p>
            <p className="ss-dash-muted">
              {open} open issues. Mark a fix, then rescan to verify it on the live page.
            </p>
          </div>
        </div>
      </section>

      <section className="ss-dash-panel">
        <div className="ss-dash-panel-head">
          <h2>Customer data</h2>
          <span>Edit and save</span>
        </div>
        <form
          key={report.id}
          className="ss-dash-admin-form"
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            void onSave({
              email: String(form.get("email") || ""),
              website: String(form.get("website") || ""),
              summary: String(form.get("summary") || ""),
              fixStatus: String(form.get("fixStatus") || "detected"),
              fixNotes: String(form.get("fixNotes") || ""),
            });
          }}
        >
          <label>
            Customer email
            <input name="email" type="email" defaultValue={report.email} key={`${report.id}-email`} />
          </label>
          <label>
            Website
            <input name="website" defaultValue={report.website} key={`${report.id}-website`} />
          </label>
          <label className="ss-dash-admin-span">
            Summary
            <input name="summary" defaultValue={report.summary} key={`${report.id}-summary`} />
          </label>
          <label>
            Fix status
            <select
              name="fixStatus"
              defaultValue={report.details.fixStatus || "detected"}
              key={`${report.id}-status`}
            >
              <option value="detected">Detected</option>
              <option value="in_progress">In progress</option>
              <option value="fixed">Fixed</option>
              <option value="verified">Verified</option>
            </select>
          </label>
          <label className="ss-dash-admin-span">
            Fix notes
            <textarea
              name="fixNotes"
              rows={3}
              defaultValue={report.details.fixNotes || ""}
              key={`${report.id}-notes`}
            />
          </label>
          {notice ? <p className="ss-dash-ok ss-dash-admin-span">{notice}</p> : null}
          <div className="ss-dash-admin-actions">
            <button type="submit" className="ss-dash-btn-primary" disabled={busy}>
              {busy ? "Saving…" : "Save customer data"}
            </button>
            <button
              type="button"
              className="ss-dash-btn-ghost"
              disabled={busy}
              onClick={onRescan}
            >
              {busy ? "Working…" : "Rescan and verify"}
            </button>
          </div>
        </form>
      </section>

      <section className="ss-dash-panel">
        <div className="ss-dash-panel-head">
          <h2>Issues to fix</h2>
          <span>Detected → Verified</span>
        </div>
        {notice ? <p className="ss-dash-ok">{notice}</p> : null}
        {report.issues.length === 0 ? (
          <EmptyState title="No issues on this report" body="Add an issue below, or rescan the live page." />
        ) : (
          <ul className="ss-dash-admin-issues">
            {report.issues.map((issue) => (
              <li key={issue.id}>
                <div>
                  <strong>{issue.title}</strong>
                  <p>{issue.detail}</p>
                  <p className="ss-dash-muted">{suggestedFix(issue)}</p>
                </div>
                <select
                  aria-label={`Fix status for ${issue.title}`}
                  value={issueStatus(issue)}
                  disabled={busy}
                  onChange={(event) => {
                    const status = event.target.value as OpsIssue["status"];
                    const issues = report.issues.map((row) =>
                      row.id === issue.id ? { ...row, status } : row,
                    );
                    const allDone = issues.every(
                      (row) =>
                        row.severity === "pass" ||
                        row.status === "fixed" ||
                        row.status === "verified",
                    );
                    void onSave({
                      issues,
                      fixStatus: allDone ? "fixed" : "in_progress",
                    });
                  }}
                >
                  <option value="open">Open</option>
                  <option value="in_progress">In progress</option>
                  <option value="fixed">Fixed</option>
                  <option value="verified">Verified</option>
                </select>
              </li>
            ))}
          </ul>
        )}
        <form
          className="ss-dash-admin-form"
          onSubmit={(event) => {
            event.preventDefault();
            if (!issueDraft.title.trim()) return;
            const issues = [
              ...report.issues,
              {
                id: `manual-${Date.now()}`,
                severity: issueDraft.severity,
                title: issueDraft.title.trim(),
                detail: issueDraft.detail.trim() || "Added by ShelfSEO admin.",
                status: "open" as const,
              },
            ];
            void onSave({ issues, fixStatus: "in_progress" }, "Issue added to this customer report.");
            setIssueDraft({ title: "", detail: "", severity: "medium" });
          }}
        >
          <label>
            New issue
            <input
              value={issueDraft.title}
              onChange={(event) =>
                setIssueDraft({ ...issueDraft, title: event.target.value })
              }
              placeholder="What needs to be fixed"
            />
          </label>
          <label>
            Severity
            <select
              value={issueDraft.severity}
              onChange={(event) =>
                setIssueDraft({ ...issueDraft, severity: event.target.value })
              }
            >
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
            </select>
          </label>
          <label className="ss-dash-admin-span">
            Detail
            <input
              value={issueDraft.detail}
              onChange={(event) =>
                setIssueDraft({ ...issueDraft, detail: event.target.value })
              }
              placeholder="What the customer should know"
            />
          </label>
          <button type="submit" className="ss-dash-btn-primary" disabled={busy}>
            Add issue
          </button>
        </form>
      </section>
    </>
  );
}

function LeadBoard({
  item,
  busy,
  onSave,
  onScan,
}: {
  item: OpsCase;
  busy: boolean;
  onSave: (patch: Record<string, unknown>) => void;
  onScan: () => void;
}) {
  return (
    <section className="ss-dash-panel">
      <div className="ss-dash-panel-head">
        <h2>Lead data</h2>
        <span>{STATUS_LABEL[item.status]}</span>
      </div>
      <form
        className="ss-dash-admin-form"
        key={item.id}
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          onSave({
            name: String(form.get("name") || ""),
            company: String(form.get("company") || ""),
            email: String(form.get("email") || ""),
            phone: String(form.get("phone") || ""),
            website: String(form.get("website") || ""),
            cityState: String(form.get("cityState") || ""),
            service: String(form.get("service") || ""),
            message: String(form.get("message") || ""),
            notes: String(form.get("notes") || ""),
            status: String(form.get("status") || item.status),
            priority: String(form.get("priority") || item.priority),
          });
        }}
      >
        <label>
          Name
          <input name="name" defaultValue={item.name} />
        </label>
        <label>
          Company
          <input name="company" defaultValue={item.company} />
        </label>
        <label>
          Email
          <input name="email" defaultValue={item.email} />
        </label>
        <label>
          Phone
          <input name="phone" defaultValue={item.phone} />
        </label>
        <label>
          Website
          <input name="website" defaultValue={item.website} />
        </label>
        <label>
          City / state
          <input name="cityState" defaultValue={item.cityState} />
        </label>
        <label>
          Service
          <input name="service" defaultValue={item.service} />
        </label>
        <label>
          Status
          <select name="status" defaultValue={item.status}>
            {OPS_STATUSES.map((status) => (
              <option key={status} value={status}>
                {STATUS_LABEL[status]}
              </option>
            ))}
          </select>
        </label>
        <label>
          Priority
          <select name="priority" defaultValue={item.priority}>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="normal">Normal</option>
            <option value="low">Low</option>
          </select>
        </label>
        <label className="ss-dash-admin-span">
          Message
          <textarea name="message" rows={3} defaultValue={item.message} />
        </label>
        <label className="ss-dash-admin-span">
          Internal notes
          <textarea name="notes" rows={3} defaultValue={item.notes} />
        </label>
        <div className="ss-dash-admin-actions">
          <button type="submit" className="ss-dash-btn-primary" disabled={busy}>
            {busy ? "Saving…" : "Save lead data"}
          </button>
          <button
            type="button"
            className="ss-dash-btn-ghost"
            disabled={busy || !item.website}
            onClick={onScan}
          >
            Scan website
          </button>
        </div>
      </form>
      {item.issues.length > 0 ? (
        <ul className="ss-dash-issue-rows">
          {item.issues.map((issue) => (
            <li key={issue.id}>
              <span className="ss-dash-sev is-mid">{issue.severity}</span>
              <div>
                <strong>{issue.title}</strong>
                <p>{issue.detail}</p>
              </div>
              <em>{issueStatus(issue)}</em>
            </li>
          ))}
        </ul>
      ) : (
        <p className="ss-dash-muted">No scan issues yet. Save a website, then scan it.</p>
      )}
    </section>
  );
}

function Metric({
  label,
  value,
  hint,
  tone = "neutral",
}: {
  label: string;
  value: string;
  hint: string;
  tone?: string;
}) {
  return (
    <div className={`ss-dash-metric is-${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      <em>{hint}</em>
    </div>
  );
}

function EmptyState({
  title,
  body,
  action,
  onAction,
}: {
  title: string;
  body: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="ss-dash-empty-panel">
      <AlertTriangle size={18} aria-hidden />
      <p>
        <strong>{title}.</strong> {body}
      </p>
      {action && onAction ? (
        <button type="button" className="ss-dash-btn-primary" onClick={onAction}>
          {action}
        </button>
      ) : null}
    </div>
  );
}
