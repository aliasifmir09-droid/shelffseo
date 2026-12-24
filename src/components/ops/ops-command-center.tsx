"use client";

import { useCallback, useEffect, useMemo, useState, useTransition } from "react";
import { OpsCustomerReports } from "@/components/ops/ops-customer-reports";
import { OpsToolSubscriptions } from "@/components/ops/ops-tool-subscriptions";
import type { OpsCase, OpsIssue, OpsStatus } from "@/lib/ops/types";
import { OPS_STATUSES } from "@/lib/ops/types";

type Stats = {
  total: number;
  detected: number;
  inProgress: number;
  fixed: number;
  verified: number;
  openIssues: number;
};

const STATUS_LABEL: Record<OpsStatus, string> = {
  detected: "Detected",
  in_progress: "In progress",
  fixed: "Fixed",
  verified: "Verified",
  closed: "Closed",
};

function severityTone(severity: string) {
  if (severity === "critical" || severity === "error") return "ss-ops-sev-crit";
  if (severity === "high" || severity === "warning") return "ss-ops-sev-high";
  if (severity === "pass") return "ss-ops-sev-pass";
  return "ss-ops-sev-med";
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

export function OpsCommandCenter() {
  const [unlocked, setUnlocked] = useState(false);
  const [authConfigured, setAuthConfigured] = useState(true);
  const [devBypass, setDevBypass] = useState(false);
  const [key, setKey] = useState("");
  const [bootError, setBootError] = useState("");
  const [loadError, setLoadError] = useState("");
  const [cases, setCases] = useState<OpsCase[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | OpsStatus>("all");
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [liveTick, setLiveTick] = useState(0);
  const [pending, startTransition] = useTransition();

  const selected = useMemo(
    () => cases.find((c) => c.id === selectedId) || null,
    [cases, selectedId],
  );

  const refreshSession = useCallback(async () => {
    const res = await fetch("/api/ops/session", { cache: "no-store" });
    const data = (await res.json()) as {
      unlocked?: boolean;
      authConfigured?: boolean;
      devBypass?: boolean;
    };
    setUnlocked(Boolean(data.unlocked));
    setAuthConfigured(Boolean(data.authConfigured));
    setDevBypass(Boolean(data.devBypass));
    return Boolean(data.unlocked);
  }, []);

  const loadCases = useCallback(async () => {
    setLoadError("");
    const res = await fetch("/api/ops/cases", { cache: "no-store" });
    if (res.status === 401) {
      setUnlocked(false);
      return;
    }
    const data = (await res.json()) as {
      cases?: OpsCase[];
      stats?: Stats;
      error?: string;
    };
    if (!res.ok) {
      setLoadError(data.error || "Failed to load cases");
      return;
    }
    const next = data.cases || [];
    setCases(next);
    setStats(data.stats || null);
    setSelectedId((prev) => {
      if (prev && next.some((c) => c.id === prev)) return prev;
      return next[0]?.id ?? null;
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const ok = await refreshSession();
        if (cancelled) return;
        if (ok) await loadCases();
      } catch {
        if (!cancelled) setBootError("Could not reach ops session.");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [refreshSession, loadCases]);

  useEffect(() => {
    if (!unlocked) return;
    const id = window.setInterval(() => {
      setLiveTick((t) => t + 1);
      startTransition(() => {
        void loadCases();
      });
    }, 20000);
    return () => window.clearInterval(id);
  }, [unlocked, loadCases]);

  async function unlock(e: React.FormEvent) {
    e.preventDefault();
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
        setBootError(data.error || "Unlock failed");
        return;
      }
      setUnlocked(true);
      setKey("");
      await loadCases();
    } catch {
      setBootError("Network error while unlocking.");
    } finally {
      setBusy(false);
    }
  }

  async function lock() {
    await fetch("/api/ops/session", { method: "DELETE" });
    setUnlocked(false);
    setCases([]);
    setStats(null);
    setSelectedId(null);
  }

  async function patchCase(
    id: string,
    patch: {
      status?: OpsStatus;
      priority?: OpsCase["priority"];
      notes?: string;
      issues?: OpsIssue[];
    },
  ) {
    setBusy(true);
    try {
      const res = await fetch(`/api/ops/cases/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const data = (await res.json()) as { case?: OpsCase; error?: string };
      if (!res.ok || !data.case) {
        setLoadError(data.error || "Update failed");
        return;
      }
      setCases((prev) => prev.map((c) => (c.id === id ? data.case! : c)));
    } finally {
      setBusy(false);
    }
  }

  async function rescan(id: string) {
    setScanning(true);
    try {
      const res = await fetch(`/api/ops/cases/${id}/scan`, { method: "POST" });
      const data = (await res.json()) as { case?: OpsCase; error?: string };
      if (!res.ok || !data.case) {
        setLoadError(data.error || "Scan failed");
        return;
      }
      setCases((prev) => prev.map((c) => (c.id === id ? data.case! : c)));
    } finally {
      setScanning(false);
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cases.filter((c) => {
      if (filter !== "all" && c.status !== filter) return false;
      if (!q) return true;
      return [
        c.name,
        c.company,
        c.email,
        c.phone,
        c.website,
        c.cityState,
        c.service,
        c.message,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [cases, filter, query]);

  if (!unlocked) {
    return (
      <div className="ss-ops-shell">
        <div className="ss-ops-unlock">
          <span className="ss-hud-corner ss-hud-tl" aria-hidden />
          <span className="ss-hud-corner ss-hud-tr" aria-hidden />
          <span className="ss-hud-corner ss-hud-bl" aria-hidden />
          <span className="ss-hud-corner ss-hud-br" aria-hidden />
          <p className="ss-ops-kicker">ShelfSEO · Ops VX</p>
          <h1>Command center</h1>
          <p className="ss-ops-unlock-copy">
            Auto-ingests every contact with full details. Unlock with the team
            ops key to triage Detected → Verified.
          </p>
          <form onSubmit={unlock} className="ss-ops-unlock-form">
            <label htmlFor="ops-key">Ops dashboard key</label>
            <input
              id="ops-key"
              type="password"
              autoComplete="current-password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder={
                authConfigured
                  ? "Enter OPS_DASHBOARD_KEY"
                  : devBypass
                    ? "Dev unlock (any key or empty)"
                    : "Set OPS_DASHBOARD_KEY first"
              }
            />
            <button type="submit" disabled={busy || (!authConfigured && !devBypass)}>
              {busy ? "Unlocking…" : "Unlock ops"}
            </button>
          </form>
          {bootError ? <p className="ss-ops-error">{bootError}</p> : null}
          {!authConfigured && !devBypass ? (
            <p className="ss-ops-hint">
              Bind <code>OPS_DASHBOARD_KEY</code> in App Secrets / Vercel, then
              unlock here.
            </p>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="ss-ops-shell ss-ops-live">
      <header className="ss-ops-topbar">
        <div>
          <p className="ss-ops-kicker">
            Ops VX · live feed {pending ? "· syncing" : `· pulse ${liveTick}`}
          </p>
          <h1>Customer command center</h1>
        </div>
        <div className="ss-ops-top-actions">
          <button type="button" className="ss-ops-ghost" onClick={() => void loadCases()}>
            Refresh
          </button>
          <button type="button" className="ss-ops-ghost" onClick={() => void lock()}>
            Lock
          </button>
        </div>
      </header>

      <section className="ss-ops-stats" aria-label="Pipeline stats">
        <Stat label="Cases" value={stats?.total ?? cases.length} />
        <Stat label="Detected" value={stats?.detected ?? 0} tone="crit" />
        <Stat label="In progress" value={stats?.inProgress ?? 0} tone="warn" />
        <Stat label="Fixed" value={stats?.fixed ?? 0} />
        <Stat label="Verified" value={stats?.verified ?? 0} tone="ok" />
        <Stat label="Open issues" value={stats?.openIssues ?? 0} tone="crit" />
      </section>

      <div className="ss-ops-toolbar">
        <input
          className="ss-ops-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, company, email, site…"
          aria-label="Search cases"
        />
        <div className="ss-ops-filters" role="tablist" aria-label="Status filter">
          <FilterChip
            active={filter === "all"}
            onClick={() => setFilter("all")}
            label="All"
          />
          {OPS_STATUSES.map((status) => (
            <FilterChip
              key={status}
              active={filter === status}
              onClick={() => setFilter(status)}
              label={STATUS_LABEL[status]}
            />
          ))}
        </div>
      </div>

      {loadError ? <p className="ss-ops-error ss-ops-inline-error">{loadError}</p> : null}

      <OpsCustomerReports />
      <OpsToolSubscriptions />

      <div className="ss-ops-grid">
        <aside className="ss-ops-rail" aria-label="Cases">
          {filtered.length === 0 ? (
            <div className="ss-ops-empty">
              <p>No cases yet.</p>
              <p>New contacts from `/contact`, call-backs, and unlocks land here automatically.</p>
            </div>
          ) : (
            <ul className="ss-ops-case-list">
              {filtered.map((c) => {
                const openCount = c.issues.filter(
                  (i) => (i.status || "open") === "open",
                ).length;
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      className={
                        c.id === selectedId
                          ? "ss-ops-case-card is-active"
                          : "ss-ops-case-card"
                      }
                      onClick={() => setSelectedId(c.id)}
                    >
                      <div className="ss-ops-case-card-top">
                        <span className={`ss-ops-status ss-ops-status-${c.status}`}>
                          {STATUS_LABEL[c.status]}
                        </span>
                        <span className="ss-ops-priority">{c.priority}</span>
                      </div>
                      <strong>{c.company || c.name || "Untitled lead"}</strong>
                      <span className="ss-ops-muted">
                        {c.email || c.phone || "No contact channel"}
                      </span>
                      <span className="ss-ops-meta">
                        {openCount} open · {formatWhen(c.updatedAt)}
                        {c.score != null ? ` · score ${c.score}` : ""}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </aside>

        <section className="ss-ops-detail" aria-live="polite">
          {!selected ? (
            <div className="ss-ops-empty">
              <p>Select a case to inspect contact details and issues.</p>
            </div>
          ) : (
            <>
              <div className="ss-ops-detail-head">
                <div>
                  <p className="ss-ops-kicker">
                    {selected.source} · {selected.intent || "lead"}
                  </p>
                  <h2>{selected.company || selected.name}</h2>
                  <p className="ss-ops-muted">
                    Updated {formatWhen(selected.updatedAt)}
                    {selected.lastScanAt
                      ? ` · last scan ${formatWhen(selected.lastScanAt)}`
                      : ""}
                  </p>
                </div>
                <div className="ss-ops-detail-actions">
                  <label className="ss-ops-select">
                    <span>Status</span>
                    <select
                      value={selected.status}
                      disabled={busy}
                      onChange={(e) =>
                        void patchCase(selected.id, {
                          status: e.target.value as OpsStatus,
                        })
                      }
                    >
                      {OPS_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {STATUS_LABEL[s]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="ss-ops-select">
                    <span>Priority</span>
                    <select
                      value={selected.priority}
                      disabled={busy}
                      onChange={(e) =>
                        void patchCase(selected.id, {
                          priority: e.target.value as OpsCase["priority"],
                        })
                      }
                    >
                      {(["urgent", "high", "normal", "low"] as const).map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    type="button"
                    className="ss-ops-primary"
                    disabled={scanning || !selected.website}
                    onClick={() => void rescan(selected.id)}
                  >
                    {scanning ? "Scanning…" : "Auto-scan site"}
                  </button>
                </div>
              </div>

              <div className="ss-ops-contact-grid">
                <Field label="Name" value={selected.name} />
                <Field label="Company" value={selected.company} />
                <Field label="Email" value={selected.email} />
                <Field label="Phone" value={selected.phone} />
                <Field label="Website" value={selected.website} href={selected.website} />
                <Field label="City / state" value={selected.cityState} />
                <Field label="Service" value={selected.service} />
                <Field label="Business type" value={selected.businessType} />
                <Field label="Budget" value={selected.budget} />
                <Field label="Timeline" value={selected.timeline} />
                <Field label="Path" value={selected.path} />
                <Field
                  label="Score"
                  value={
                    selected.score != null
                      ? `${selected.score}/100 (${selected.scanMode || "—"})`
                      : "Not scanned"
                  }
                />
              </div>

              {selected.message ? (
                <div className="ss-ops-message">
                  <h3>Message</h3>
                  <p>{selected.message}</p>
                </div>
              ) : null}

              <div className="ss-ops-issues">
                <div className="ss-ops-issues-head">
                  <h3>Issues · Detected → Verified</h3>
                  <span className="ss-ops-muted">
                    {
                      selected.issues.filter(
                        (i) => (i.status || "open") === "open",
                      ).length
                    }{" "}
                    open / {selected.issues.length} total
                  </span>
                </div>
                {selected.issues.length === 0 ? (
                  <p className="ss-ops-muted">
                    No scan issues yet. Run auto-scan when a website is on file.
                  </p>
                ) : (
                  <ul className="ss-ops-issue-list">
                    {selected.issues.map((issue) => (
                      <li key={issue.id} className="ss-ops-issue">
                        <div className="ss-ops-issue-top">
                          <span className={severityTone(issue.severity)}>
                            {issue.severity}
                          </span>
                          <strong>{issue.title}</strong>
                          <select
                            aria-label={`Status for ${issue.title}`}
                            value={issue.status || "open"}
                            disabled={busy}
                            onChange={(e) => {
                              const nextStatus = e.target.value as NonNullable<
                                OpsIssue["status"]
                              >;
                              const issues = selected.issues.map((i) =>
                                i.id === issue.id
                                  ? { ...i, status: nextStatus }
                                  : i,
                              );
                              const allVerified = issues.every(
                                (i) =>
                                  i.status === "verified" ||
                                  i.severity === "pass",
                              );
                              const allFixed = issues.every(
                                (i) =>
                                  i.status === "fixed" ||
                                  i.status === "verified" ||
                                  i.severity === "pass",
                              );
                              void patchCase(selected.id, {
                                issues,
                                status: allVerified
                                  ? "verified"
                                  : allFixed
                                    ? "fixed"
                                    : selected.status === "detected"
                                      ? "in_progress"
                                      : selected.status,
                              });
                            }}
                          >
                            <option value="open">Open</option>
                            <option value="fixed">Fixed</option>
                            <option value="verified">Verified</option>
                          </select>
                        </div>
                        <p>{issue.detail}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="ss-ops-notes">
                <label htmlFor="ops-notes">Internal notes</label>
                <textarea
                  id="ops-notes"
                  key={selected.id}
                  defaultValue={selected.notes}
                  rows={4}
                  onBlur={(e) => {
                    if (e.target.value !== selected.notes) {
                      void patchCase(selected.id, { notes: e.target.value });
                    }
                  }}
                />
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone?: "crit" | "warn" | "ok";
}) {
  return (
    <div className={`ss-ops-stat${tone ? ` is-${tone}` : ""}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      className={active ? "ss-ops-chip is-active" : "ss-ops-chip"}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

function Field({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  const display = value?.trim() || "—";
  const link =
    href && href.trim()
      ? href.startsWith("http")
        ? href
        : `https://${href}`
      : null;
  return (
    <div className="ss-ops-field">
      <span>{label}</span>
      {link && value.trim() ? (
        <a href={link} target="_blank" rel="noreferrer">
          {display}
        </a>
      ) : (
        <strong>{display}</strong>
      )}
    </div>
  );
}
