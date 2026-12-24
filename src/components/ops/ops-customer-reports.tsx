"use client";

import { useEffect, useRef, useState } from "react";
import type { CustomerReport } from "@/lib/auth/reports";
import type { OpsIssue } from "@/lib/ops/types";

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
  if (issue.id === "no-canonical") {
    return "Add a canonical URL for the live homepage.";
  }
  if (issue.id === "no-schema") {
    return "Add JSON-LD that matches the business on the page.";
  }
  if (issue.id === "noindex") {
    return "Remove the noindex robots tag if this page should appear in Google.";
  }
  return "Fix this on the live page, mark it Fixed, then rescan to verify.";
}

function formatWhen(iso: string) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function OpsCustomerReports() {
  const [reports, setReports] = useState<CustomerReport[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const detailRef = useRef<HTMLDivElement>(null);
  const scrollDetail = useRef(false);
  const reportsRef = useRef<CustomerReport[]>([]);
  const selectedIdRef = useRef<string | null>(null);
  const saveQueue = useRef(Promise.resolve());

  const selected = reports.find((report) => report.id === selectedId) || null;

  function remember(next: CustomerReport[]) {
    reportsRef.current = next;
    setReports(next);
  }

  function openReport(id: string) {
    scrollDetail.current = true;
    selectedIdRef.current = id;
    setSelectedId(id);
    setNotice(null);
  }

  useEffect(() => {
    if (!scrollDetail.current) return;
    scrollDetail.current = false;
    if (!window.matchMedia("(max-width: 959px)").matches) return;
    detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [selectedId]);

  async function load() {
    const res = await fetch("/api/ops/reports", { cache: "no-store" });
    if (!res.ok) {
      setError("Could not load customer reports.");
      return;
    }
    const data = (await res.json()) as { reports?: CustomerReport[] };
    const next = data.reports || [];
    remember(next);
    setSelectedId((prev) => {
      const chosen =
        prev && next.some((report) => report.id === prev)
          ? prev
          : (next[0]?.id ?? null);
      selectedIdRef.current = chosen;
      return chosen;
    });
    setError(null);
  }

  useEffect(() => {
    let cancelled = false;
    fetch("/api/ops/reports", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error("load failed");
        return (await res.json()) as { reports?: CustomerReport[] };
      })
      .then((data) => {
        if (cancelled) return;
        const next = data.reports || [];
        remember(next);
        const chosen = next[0]?.id ?? null;
        selectedIdRef.current = chosen;
        setSelectedId(chosen);
        setError(null);
      })
      .catch(() => {
        if (!cancelled) setError("Could not load customer reports.");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  function replaceReport(report: CustomerReport) {
    remember(
      reportsRef.current.map((row) => (row.id === report.id ? report : row)),
    );
  }

  function save(patch: {
    issues?: OpsIssue[];
    fixNotes?: string;
    fixStatus?: CustomerReport["details"]["fixStatus"];
  }) {
    const id = selectedIdRef.current;
    if (!id) return Promise.resolve();
    const run = async () => {
      setBusy(true);
      const res = await fetch(`/api/ops/reports/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      setBusy(false);
      if (!res.ok) {
        setError("Could not save the fix.");
        setNotice(null);
        return;
      }
      const data = (await res.json()) as { report?: CustomerReport };
      if (data.report) replaceReport(data.report);
      setError(null);
      setNotice("Fix saved. The customer report shows this status after they log in.");
    };
    saveQueue.current = saveQueue.current.then(run, run);
    return saveQueue.current;
  }

  function markIssue(issueId: string, status: OpsIssue["status"]) {
    const current = reportsRef.current.find(
      (report) => report.id === selectedIdRef.current,
    );
    if (!current) return;
    const issues = current.issues.map((row) =>
      row.id === issueId ? { ...row, status } : row,
    );
    const allDone = issues.every(
      (row) =>
        row.severity === "pass" ||
        row.status === "fixed" ||
        row.status === "verified",
    );
    const fixStatus = allDone ? "fixed" : "in_progress";
    replaceReport({
      ...current,
      issues,
      details: { ...current.details, fixStatus },
    });
    void save({ issues, fixStatus });
  }

  async function rescan() {
    const id = selectedIdRef.current;
    if (!id) return;
    setBusy(true);
    const res = await fetch(`/api/ops/reports/${id}/rescan`, {
      method: "POST",
    });
    setBusy(false);
    if (!res.ok) {
      setError("Could not rescan that website.");
      setNotice(null);
      return;
    }
    const data = (await res.json()) as { report?: CustomerReport };
    if (data.report) {
      replaceReport(data.report);
      const verified = data.report.issues.filter(
        (issue) => issue.status === "verified",
      ).length;
      const stillOpen = data.report.issues.filter(
        (issue) =>
          issue.severity !== "pass" &&
          issue.status !== "fixed" &&
          issue.status !== "verified",
      ).length;
      setNotice(
        stillOpen
          ? `Rescan finished. Score ${data.report.score ?? "—"}. ${verified} verified, ${stillOpen} still open.`
          : `Rescan finished. Score ${data.report.score ?? "—"}. ${verified} issue${verified === 1 ? "" : "s"} verified.`,
      );
    }
    setError(null);
  }

  return (
    <section className="ss-ops-reports" aria-label="Customer reports">
      <div className="ss-ops-issues-head">
        <h3>Customer reports</h3>
        <button type="button" className="ss-ops-ghost" onClick={() => void load()}>
          Refresh reports
        </button>
      </div>
      <p className="ss-ops-muted">
        Free reports saved by customers. Open one, mark the fix, then rescan to verify.
      </p>
      {error ? <p className="ss-ops-error">{error}</p> : null}
      {reports.length === 0 ? (
        <p className="ss-ops-muted">No customer reports saved yet.</p>
      ) : (
        <div className="ss-ops-grid">
          <ul className="ss-ops-case-list">
            {reports.map((report) => (
              <li key={report.id}>
                <button
                  type="button"
                  className={
                    report.id === selectedId
                      ? "ss-ops-case-card is-active"
                      : "ss-ops-case-card"
                  }
                  onClick={() => openReport(report.id)}
                >
                  <strong>{report.hostname || report.website}</strong>
                  <span className="ss-ops-muted">{report.email}</span>
                  <span className="ss-ops-meta">
                    Score {report.score ?? "—"} · {report.issues.length} issues ·{" "}
                    {formatWhen(report.createdAt)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {selected ? (
            <div className="ss-ops-detail" ref={detailRef}>
              <div className="ss-ops-detail-head">
                <div>
                  <p className="ss-ops-kicker">{selected.email}</p>
                  <h2>{selected.hostname || selected.website}</h2>
                  <p className="ss-ops-muted">
                    Score {selected.score ?? "—"} · {selected.summary}
                  </p>
                  {notice ? <p className="ss-ops-notice">{notice}</p> : null}
                </div>
                <div className="ss-ops-detail-actions">
                  <label className="ss-ops-select">
                    <span>Fix status</span>
                    <select
                      value={selected.details.fixStatus || "detected"}
                      disabled={busy}
                      onChange={(e) =>
                        void save({
                          fixStatus: e.target.value as CustomerReport["details"]["fixStatus"],
                        })
                      }
                    >
                      <option value="detected">Detected</option>
                      <option value="in_progress">In progress</option>
                      <option value="fixed">Fixed</option>
                      <option value="verified">Verified</option>
                    </select>
                  </label>
                  <button
                    type="button"
                    className="ss-ops-primary"
                    disabled={busy}
                    onClick={() => void rescan()}
                  >
                    {busy ? "Working…" : "Rescan and verify"}
                  </button>
                </div>
              </div>
              <ul className="ss-ops-issue-list">
                {selected.issues.map((issue) => (
                  <li key={issue.id} className="ss-ops-issue">
                    <div className="ss-ops-issue-top">
                      <strong>{issue.title}</strong>
                      <select
                        aria-label={`Fix status for ${issue.title}`}
                        value={issue.status || "open"}
                        disabled={busy}
                        onChange={(e) =>
                          markIssue(issue.id, e.target.value as OpsIssue["status"])
                        }
                      >
                        <option value="open">Open</option>
                        <option value="in_progress">In progress</option>
                        <option value="fixed">Fixed</option>
                        <option value="verified">Verified</option>
                      </select>
                    </div>
                    <p>{issue.detail}</p>
                    <p className="ss-ops-muted">{suggestedFix(issue)}</p>
                  </li>
                ))}
              </ul>
              <div className="ss-ops-notes">
                <label htmlFor="report-fix-notes">Fix notes</label>
                <textarea
                  id="report-fix-notes"
                  key={selected.id}
                  defaultValue={selected.details.fixNotes || ""}
                  rows={3}
                  onBlur={(e) => {
                    if (e.target.value !== (selected.details.fixNotes || "")) {
                      void save({ fixNotes: e.target.value });
                    }
                  }}
                />
              </div>
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}
