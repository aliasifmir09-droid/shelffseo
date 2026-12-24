"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CustomerDomainSnapshot, CustomerReport } from "@/lib/auth/reports";

function formatNumber(value: number | null) {
  if (value == null) return "—";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
}

function issueBucket(severity: string) {
  const value = severity.toLowerCase();
  if (value === "critical" || value === "high") return "error";
  if (value === "medium" || value === "low") return "warning";
  return "pass";
}

function searchCopy(snapshot: CustomerDomainSnapshot | null, pending: boolean) {
  if (pending) return "Reading live US Google estimates for this website.";
  if (!snapshot) return "The page scan is the saved result for this website.";
  const hasNumbers =
    snapshot.organicKeywords != null ||
    snapshot.estimatedTraffic != null ||
    snapshot.keywords.length > 0 ||
    snapshot.backlinks != null;
  if (hasNumbers) {
    return "Search numbers are live US Google estimates for this same website.";
  }
  return "The page scan below is the saved result for this website.";
}

export function CustomerResultBoard({ report }: { report: CustomerReport }) {
  const [snapshot, setSnapshot] = useState<CustomerDomainSnapshot | null>(
    report.details.domainSnapshot || null,
  );
  const [pending, setPending] = useState(!report.details.domainSnapshot);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/account/domain-snapshot?reportId=${encodeURIComponent(report.id)}`, {
      cache: "no-store",
    })
      .then(async (res) => {
        const data = (await res.json().catch(() => null)) as {
          error?: string;
          snapshot?: CustomerDomainSnapshot;
        } | null;
        if (!res.ok || !data?.snapshot) {
          throw new Error(data?.error || "The search result could not be read.");
        }
        if (!cancelled) {
          setSnapshot(data.snapshot);
          setError("");
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "The search result could not be read.");
        }
      })
      .finally(() => {
        if (!cancelled) setPending(false);
      });
    return () => {
      cancelled = true;
    };
  }, [report.id]);

  const errors = report.issues.filter((issue) => issueBucket(issue.severity) === "error").length;
  const warnings = report.issues.filter((issue) => issueBucket(issue.severity) === "warning").length;
  const mistakes = report.issues.filter((issue) => issueBucket(issue.severity) !== "pass");
  const perf = report.details.performance;
  const host = report.hostname || report.website;
  const compare = report.details.compareScan;
  const scannedAt = report.details.scannedAt || report.createdAt;
  const nextSteps = (report.details.nextSteps || []).filter((step) => {
    const text = step.toLowerCase();
    if (text.includes("log in")) return false;
    if (
      !mistakes.length &&
      (text.includes("fix critical") ||
        text.includes("highest-severity") ||
        text.includes("implement the fixes"))
    ) {
      return false;
    }
    return true;
  });

  return (
    <section className="ss-dash-result" aria-label="Website result">
      <div className="ss-dash-result-head">
        <div>
          <p className="ss-dash-crumb">Your website result</p>
          <h2>{host}</h2>
          <p className="ss-dash-muted">
            Saved scan from {new Date(scannedAt).toLocaleString()}. {searchCopy(snapshot, pending)}
          </p>
        </div>
        <Link href="/contact" className="ss-dash-btn-ghost">
          Contact for the solution
        </Link>
      </div>

      <div className="ss-dash-result-grid">
        <article>
          <span>Site health</span>
          <strong>{report.score == null ? "—" : report.score}</strong>
          <em>Score from the live page scan</em>
        </article>
        <article>
          <span>Errors</span>
          <strong>{errors}</strong>
          <em>Critical and high issues</em>
        </article>
        <article>
          <span>Warnings</span>
          <strong>{warnings}</strong>
          <em>Issues to fix next</em>
        </article>
        <article>
          <span>PageSpeed</span>
          <strong>{perf?.performanceScore != null ? perf.performanceScore : "—"}</strong>
          <em>
            {perf?.mode === "live"
              ? perf.lcpMs != null
                ? `Live mobile score · LCP ${perf.lcpMs}ms`
                : "Live mobile score"
              : "Not measured on this scan"}
          </em>
        </article>
        <article>
          <span>Organic keywords</span>
          <strong>{pending ? "…" : formatNumber(snapshot?.organicKeywords ?? null)}</strong>
          <em>Keywords this site ranks for</em>
        </article>
        <article>
          <span>Est. traffic</span>
          <strong>{pending ? "…" : formatNumber(snapshot?.estimatedTraffic ?? null)}</strong>
          <em>Estimated monthly visits</em>
        </article>
        <article>
          <span>Top 3 rankings</span>
          <strong>{pending ? "…" : formatNumber(snapshot?.top3 ?? null)}</strong>
          <em>Keywords in positions 1 to 3</em>
        </article>
        <article>
          <span>Referring domains</span>
          <strong>{pending ? "…" : formatNumber(snapshot?.referringDomains ?? null)}</strong>
          <em>
            {snapshot?.backlinks != null
              ? `${formatNumber(snapshot.backlinks)} backlinks`
              : "Links pointing to this site"}
          </em>
        </article>
      </div>

      {error ? <p className="ss-dash-error">{error}</p> : null}
      {snapshot?.note ? <p className="ss-dash-muted">{snapshot.note}</p> : null}

      {compare ? (
        <div className="ss-dash-result-compare">
          <div>
            <p className="ss-dash-crumb">Your site</p>
            <strong>{host}</strong>
            <p>{report.score == null ? "—" : report.score}/100</p>
          </div>
          <div>
            <p className="ss-dash-crumb">Other site scanned</p>
            <strong>{compare.hostname}</strong>
            <p>{compare.score}/100</p>
            <p className="ss-dash-muted">
              {compare.openIssues} open issue{compare.openIssues === 1 ? "" : "s"}
            </p>
          </div>
        </div>
      ) : null}

      <div className="ss-dash-result-split">
        <div>
          <p className="ss-dash-crumb">Mistakes on this website</p>
          {mistakes.length ? (
            <ul className="ss-dash-issue-rows">
              {mistakes.map((issue) => (
                <li key={`${issue.id}-${issue.title}`}>
                  <span className="ss-dash-sev is-hot">{issue.severity}</span>
                  <div>
                    <strong>{issue.title}</strong>
                    <p>{issue.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="ss-dash-muted">This scan found no open mistakes.</p>
          )}
          {mistakes.length ? (
            <p className="ss-dash-muted">
              These are the mistakes from the live scan.{" "}
              <Link href="/contact">Contact ShelfSEO</Link> or call (917) 460-5550 for the
              solution.
            </p>
          ) : null}
        </div>
        <div>
          <p className="ss-dash-crumb">Keywords this website already ranks for</p>
          {pending ? (
            <p className="ss-dash-muted">Reading the live keyword result…</p>
          ) : snapshot?.keywords.length ? (
            <div className="ss-dash-keyword-table">
              <table>
                <thead>
                  <tr>
                    <th>Keyword</th>
                    <th>Position</th>
                    <th>Volume</th>
                  </tr>
                </thead>
                <tbody>
                  {snapshot.keywords.map((row) => (
                    <tr key={row.keyword}>
                      <td>
                        {row.keyword}
                        {row.url ? <em>{row.url}</em> : null}
                      </td>
                      <td>{row.position ?? "—"}</td>
                      <td>{formatNumber(row.volume)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="ss-dash-muted">
              No ranking keywords were returned for this website yet.
            </p>
          )}
          <p className="ss-dash-muted">
            This list is only for {host}. Keyword research for other sites stays locked.
            Contact ShelfSEO for the solution.
          </p>
        </div>
      </div>

      {nextSteps.length ? (
        <div className="ss-dash-result-next">
          <p className="ss-dash-crumb">What to fix next</p>
          <ul>
            {nextSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
