"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CustomerDomainSnapshot, CustomerReport } from "@/lib/auth/reports";
import type { OpsIssue } from "@/lib/ops/types";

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

function plainIssue(issue: OpsIssue) {
  const title = issue.title.toLowerCase();
  if (title.includes("structured data") || title.includes("json-ld") || issue.id === "no-schema") {
    return {
      title: "Google cannot read the business details on this page",
      detail: "The page is missing the hidden business details Google uses for richer search results.",
    };
  }
  if (title.includes("missing title") || title.includes("no title")) {
    return {
      title: "The page has no title",
      detail: "Google uses the page title as the blue headline in search results.",
    };
  }
  if (title.includes("meta description") || title.includes("short description")) {
    return {
      title: "The page has no short description",
      detail: "Google often shows this short description under the page title.",
    };
  }
  if (title === "missing h1" || title.includes("no main heading")) {
    return {
      title: "The page has no main heading",
      detail: "The main heading tells visitors and Google what the page is about.",
    };
  }
  return { title: issue.title, detail: issue.detail };
}

function googlePlace(position: number | null) {
  if (position == null) return "Place on Google is unknown";
  const page = Math.max(1, Math.ceil(position / 10));
  if (position <= 3) return `Place ${position} on Google, near the top`;
  if (position <= 10) return `Place ${position} on Google, first page`;
  return `Place ${position} on Google, about page ${page}`;
}

function searchCopy(snapshot: CustomerDomainSnapshot | null, pending: boolean) {
  if (pending) return "Checking how this website shows up on Google.";
  if (!snapshot) return "This is the saved check for this website.";
  const hasNumbers =
    snapshot.organicKeywords != null ||
    snapshot.estimatedTraffic != null ||
    snapshot.keywords.length > 0 ||
    snapshot.backlinks != null;
  if (hasNumbers) return "The Google numbers below are live estimates for this same website.";
  return "This is the saved page check for this website.";
}

function googleProblems(snapshot: CustomerDomainSnapshot | null) {
  if (!snapshot) return [];
  const problems: { title: string; detail: string }[] = [];
  if (snapshot.top3 === 0 && (snapshot.organicKeywords ?? 0) > 0) {
    problems.push({
      title: "This website is not in the top 3 on Google",
      detail: `Google shows it for ${formatNumber(snapshot.organicKeywords)} searches, and none of those are in the top 3. Most visitors click the first few results.`,
    });
  }
  const places = snapshot.keywords
    .map((row) => row.position)
    .filter((position): position is number => position != null);
  const best = places.length ? Math.min(...places) : null;
  if (best != null && best > 10) {
    const page = Math.ceil(best / 10);
    problems.push({
      title: "The best Google place in this list is still past page 1",
      detail: `The highest place here is ${best}, about page ${page}. People rarely go past the first page.`,
    });
  }
  if (
    snapshot.top3 === 0 &&
    snapshot.estimatedTraffic != null &&
    snapshot.organicKeywords != null &&
    snapshot.organicKeywords > 0
  ) {
    problems.push({
      title: "Google visits are low",
      detail: `Estimated visits from Google are about ${formatNumber(snapshot.estimatedTraffic)} a month, even though the website appears for ${formatNumber(snapshot.organicKeywords)} searches.`,
    });
  }
  return problems;
}

function resultSentence(
  host: string,
  score: number | null,
  serious: number,
  snapshot: CustomerDomainSnapshot | null,
) {
  const scoreText =
    score == null
      ? `${host} does not have a page setup score yet.`
      : `${host} page setup is ${score} out of 100. That checks the page itself. It does not mean a new website is already strong on Google.`;
  const problemText =
    serious === 0
        ? "The page check found no serious page problems."
      : serious === 1
        ? "The page check found 1 serious problem."
        : `The page check found ${serious} serious problems.`;
  if (!snapshot || snapshot.organicKeywords == null) {
    return `${scoreText} ${problemText}`;
  }
  const keywordText = `Google shows this website for ${formatNumber(snapshot.organicKeywords)} searches.`;
  const topText =
    snapshot.top3 == null
      ? ""
      : snapshot.top3 === 0
        ? " None of those are in the top 3."
        : ` ${formatNumber(snapshot.top3)} of those are in the top 3.`;
  const visitText =
    snapshot.estimatedTraffic == null
      ? ""
      : ` Estimated visits from Google are about ${formatNumber(snapshot.estimatedTraffic)} a month.`;
  return `${scoreText} ${problemText} ${keywordText}${topText}${visitText}`;
}

export function CustomerResultBoard({
  report,
  onReport,
}: {
  report: CustomerReport;
  onReport?: (report: CustomerReport) => void;
}) {
  const [current, setCurrent] = useState(report);
  const [snapshot, setSnapshot] = useState<CustomerDomainSnapshot | null>(
    report.details.domainSnapshot || null,
  );
  const [pending, setPending] = useState(!report.details.domainSnapshot);
  const [speedPending, setSpeedPending] = useState(report.details.performance?.mode !== "live");
  const [error, setError] = useState("");
  const onReportRef = useRef(onReport);
  useEffect(() => {
    onReportRef.current = onReport;
  }, [onReport]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/account/refresh-result", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reportId: report.id }),
    })
      .then(async (res) => {
        const data = (await res.json().catch(() => null)) as {
          report?: CustomerReport;
        } | null;
        if (!cancelled && data?.report) {
          setCurrent(data.report);
          onReportRef.current?.(data.report);
        }
      })
      .catch(() => null)
      .finally(() => {
        if (!cancelled) setSpeedPending(false);
      });
    return () => {
      cancelled = true;
    };
  }, [report.id]);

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
          throw new Error(data?.error || "The Google result could not be read.");
        }
        if (!cancelled) {
          setSnapshot(data.snapshot);
          setError("");
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "The Google result could not be read.");
        }
      })
      .finally(() => {
        if (!cancelled) setPending(false);
      });
    return () => {
      cancelled = true;
    };
  }, [report.id]);

  const errors = current.issues.filter((issue) => issueBucket(issue.severity) === "error").length;
  const warnings = current.issues.filter((issue) => issueBucket(issue.severity) === "warning").length;
  const mistakes = current.issues.filter((issue) => issueBucket(issue.severity) !== "pass");
  const visibilityProblems = pending ? [] : googleProblems(snapshot);
  const needsFix = mistakes.length > 0 || visibilityProblems.length > 0;
  const perf = current.details.performance;
  const host = current.hostname || current.website;
  const compare = current.details.compareScan;
  const scannedAt = current.details.scannedAt || current.createdAt;
  const nextSteps = (current.details.nextSteps || []).filter((step) => {
    const text = step.toLowerCase();
    if (text.includes("log in")) return false;
    if (text.includes("compile shelfseo") || text.includes("approve patches")) return false;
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
            Checked {new Date(scannedAt).toLocaleString()}. {searchCopy(snapshot, pending)}
          </p>
        </div>
        <Link href="/contact" className="ss-dash-btn-ghost">
          Ask ShelfSEO to fix this
        </Link>
      </div>

      <p className="ss-dash-result-lead">
        {resultSentence(host, current.score, errors, pending ? null : snapshot)}
      </p>

      <div className="ss-dash-result-grid">
        <article>
          <span>Page setup</span>
          <strong>{current.score == null ? "—" : current.score}</strong>
          <em>Out of 100. This is the page check, not Google rank.</em>
        </article>
        <article className={!pending && errors + visibilityProblems.length > 0 ? "is-alert" : undefined}>
          <span>Serious problems</span>
          <strong>{pending ? "…" : errors + visibilityProblems.length}</strong>
          <em>Page problems and Google problems</em>
        </article>
        <article className={warnings > 0 ? "is-watch" : undefined}>
          <span>Smaller problems</span>
          <strong>{warnings}</strong>
          <em>Worth fixing next</em>
        </article>
        <article>
          <span>Phone speed</span>
          <strong>
            {speedPending && perf?.mode !== "live"
              ? "…"
              : perf?.performanceScore != null
                ? perf.performanceScore
                : "—"}
          </strong>
          <em>
            {perf?.mode === "live"
              ? "How fast the page opens on a phone. Out of 100."
              : speedPending
                ? "Checking phone speed"
                : "Phone speed was not measured"}
          </em>
        </article>
        <article>
          <span>Google searches</span>
          <strong>{pending ? "…" : formatNumber(snapshot?.organicKeywords ?? null)}</strong>
          <em>Searches where this website appears</em>
        </article>
        <article>
          <span>Monthly visits</span>
          <strong>{pending ? "…" : formatNumber(snapshot?.estimatedTraffic ?? null)}</strong>
          <em>Estimated visits from Google</em>
        </article>
        <article
          className={
            !pending && snapshot?.top3 === 0 && (snapshot.organicKeywords ?? 0) > 0
              ? "is-alert"
              : undefined
          }
        >
          <span>Top 3 on Google</span>
          <strong>{pending ? "…" : formatNumber(snapshot?.top3 ?? null)}</strong>
          <em>Searches where you are in the top 3</em>
        </article>
        <article>
          <span>Other websites</span>
          <strong>{pending ? "…" : formatNumber(snapshot?.referringDomains ?? null)}</strong>
          <em>
            {snapshot?.backlinks != null
              ? `${formatNumber(snapshot.backlinks)} links point here`
              : "Websites that link to you"}
          </em>
        </article>
      </div>

      {error ? <p className="ss-dash-error">{error}</p> : null}
      {snapshot?.note ? <p className="ss-dash-muted">{snapshot.note}</p> : null}

      {compare ? (
        <div className="ss-dash-result-compare">
          <div>
            <p className="ss-dash-crumb">Your website</p>
            <strong>{host}</strong>
            <p>{current.score == null ? "—" : current.score} out of 100</p>
          </div>
          <div>
            <p className="ss-dash-crumb">The other website you checked</p>
            <strong>{compare.hostname}</strong>
            <p>{compare.score} out of 100</p>
            <p className="ss-dash-muted">
              {compare.openIssues} problem{compare.openIssues === 1 ? "" : "s"} found
            </p>
          </div>
        </div>
      ) : null}

      <div className="ss-dash-result-split">
        <div className={needsFix ? "ss-dash-issue-alert" : undefined}>
          <p className="ss-dash-crumb">
            What is wrong
            {needsFix ? (
              <span className="ss-dash-issue-live">
                <i aria-hidden="true" />
                Live issues
              </span>
            ) : null}
          </p>
          {pending ? (
            <p className="ss-dash-muted">Checking the Google problems for this website…</p>
          ) : null}
          {mistakes.length || visibilityProblems.length ? (
            <ul className="ss-dash-issue-rows">
              {visibilityProblems.map((problem) => (
                <li key={problem.title}>
                  <span className="ss-dash-sev is-hot">Serious</span>
                  <div>
                    <strong>{problem.title}</strong>
                    <p>{problem.detail}</p>
                  </div>
                </li>
              ))}
              {mistakes.map((issue) => {
                const plain = plainIssue(issue);
                return (
                  <li key={`${issue.id}-${issue.title}`}>
                    <span
                      className={
                        issueBucket(issue.severity) === "error"
                          ? "ss-dash-sev is-hot"
                          : "ss-dash-sev is-mid"
                      }
                    >
                      {issueBucket(issue.severity) === "error" ? "Serious" : "Smaller"}
                    </span>
                    <div>
                      <strong>{plain.title}</strong>
                      <p>{plain.detail}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : pending ? null : (
            <p className="ss-dash-muted">This check found no problems to fix.</p>
          )}
          {needsFix ? (
            <div className="ss-dash-result-ask">
              <p>Ask ShelfSEO to fix this. You do not need to do it yourself.</p>
              <div className="ss-dash-hero-links" style={{ justifyContent: "flex-start" }}>
                <Link href="/contact" className="ss-lock-btn ss-lock-btn-primary ss-dash-fix-pulse">
                  Request the fix
                </Link>
                <a href="tel:+19174605550" className="ss-lock-btn">
                  Call (917) 460-5550
                </a>
              </div>
            </div>
          ) : null}
        </div>
        <div>
          <p className="ss-dash-crumb">Where you show up on Google</p>
          {pending ? (
            <p className="ss-dash-muted">Checking the Google searches for this website…</p>
          ) : snapshot?.keywords.length ? (
            <div className="ss-dash-keyword-table">
              <table>
                <thead>
                  <tr>
                    <th>Search</th>
                    <th>Where you appear</th>
                    <th>Monthly searches</th>
                  </tr>
                </thead>
                <tbody>
                  {snapshot.keywords.map((row) => (
                    <tr
                      key={row.keyword}
                      className={row.position != null && row.position > 10 ? "is-late" : undefined}
                    >
                      <td>
                        {row.keyword}
                        {row.url ? <em>{row.url}</em> : null}
                      </td>
                      <td>{googlePlace(row.position)}</td>
                      <td>{formatNumber(row.volume)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="ss-dash-muted">
              No Google searches were returned for this website yet.
            </p>
          )}
          <p className="ss-dash-muted">
            A lower place number is better. Place 1 is the first result. This list is only
            for {host}.
          </p>
        </div>
      </div>

      {nextSteps.length ? (
        <div className="ss-dash-result-next">
          <p className="ss-dash-crumb">What to do next</p>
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
