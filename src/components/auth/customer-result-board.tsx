"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  byFixPriority,
  formatResultNumber as formatNumber,
  googleProblems,
  issueBucket,
  passedChecks,
  plainIssue,
} from "@/lib/account/result-problems";
import type { CustomerDomainSnapshot, CustomerReport } from "@/lib/auth/reports";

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

function resultSentence(
  host: string,
  score: number | null,
  serious: number,
  snapshot: CustomerDomainSnapshot | null,
) {
  const scoreText =
    score == null
      ? `${host} does not have a score yet.`
      : `${host} scored ${score} out of 100 on the page check.`;
  const problemText =
    serious === 0
      ? "No serious problems were found."
      : serious === 1
        ? "1 serious problem needs a fix."
        : `${serious} serious problems need a fix.`;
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
  const mistakes = byFixPriority(
    current.issues.filter((issue) => issueBucket(issue.severity) !== "pass"),
  );
  const visibilityProblems = pending ? [] : googleProblems(snapshot);
  const needsFix = mistakes.length > 0 || visibilityProblems.length > 0;
  const perf = current.details.performance;
  const host = current.hostname || current.website;
  const pageScore = current.details.pageScore ?? current.score;
  const hasGoogleNumbers = Boolean(
    snapshot &&
      (snapshot.organicKeywords != null ||
        snapshot.estimatedTraffic != null ||
        snapshot.top3 != null ||
        snapshot.referringDomains != null),
  );
  const passed = passedChecks(current.issues);
  const scannedAt = current.details.scannedAt || current.createdAt;
  const savedSteps = current.details.nextSteps || [];
  const staleSteps = savedSteps.some((step) =>
    /indexability|implement the fixes/i.test(step),
  );
  const nextSteps = (staleSteps
    ? [
        "Fix the serious page problems first, then the smaller ones.",
        "Ask ShelfSEO to make the fixes if you want them done for you.",
      ]
    : savedSteps
  ).filter((step) => {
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
        {resultSentence(host, pageScore, errors, pending ? null : snapshot)}
      </p>

      <div className="ss-dash-result-grid">
        <article>
          <span>Page score</span>
          <strong>{pageScore == null ? "—" : pageScore}</strong>
          <em>Out of 100 for this page.</em>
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
        {hasGoogleNumbers ? (
          <>
            <article>
              <span>Google searches</span>
              <strong>{formatNumber(snapshot?.organicKeywords ?? null)}</strong>
              <em>Searches where this website appears</em>
            </article>
            <article>
              <span>Monthly visits</span>
              <strong>{formatNumber(snapshot?.estimatedTraffic ?? null)}</strong>
              <em>Estimated visits from Google</em>
            </article>
            <article
              className={
                snapshot?.top3 === 0 && (snapshot.organicKeywords ?? 0) > 0
                  ? "is-alert"
                  : undefined
              }
            >
              <span>Top 3 on Google</span>
              <strong>{formatNumber(snapshot?.top3 ?? null)}</strong>
              <em>Searches where you are in the top 3</em>
            </article>
            <article>
              <span>Other websites</span>
              <strong>{formatNumber(snapshot?.referringDomains ?? null)}</strong>
              <em>
                {snapshot?.backlinks != null
                  ? `${formatNumber(snapshot.backlinks)} links point here`
                  : "Websites that link to you"}
              </em>
            </article>
          </>
        ) : null}
      </div>

      {error ? <p className="ss-dash-error">{error}</p> : null}
      {snapshot?.note && !hasGoogleNumbers ? (
        <p className="ss-dash-muted">Google numbers are not available for this website yet. The page problems below are still the live result.</p>
      ) : snapshot?.note ? (
        <p className="ss-dash-muted">{snapshot.note}</p>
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
                <li key={problem.id}>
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
          {passed.length ? (
            <div className="ss-dash-passed-block">
              <p className="ss-dash-crumb">What already passed</p>
              <ul className="ss-dash-passed">
                {passed.map((issue) => (
                  <li key={issue.id || issue.title}>{plainIssue(issue).title}</li>
                ))}
              </ul>
            </div>
          ) : null}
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
              No Google search list is available for this website yet.
            </p>
          )}
          {snapshot?.keywords.length ? (
            <p className="ss-dash-muted">
              Place 1 is the first result. A lower place number is better.
            </p>
          ) : null}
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
