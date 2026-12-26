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
import { DOMAIN_SNAPSHOT_VERSION } from "@/lib/account/snapshot-version";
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
  if (hasNumbers) {
    return "The Google numbers below are estimates from a search-data provider. They are not Search Console clicks.";
  }
  return "This is the saved page check for this website.";
}

function DetailText({ text }: { text: string }) {
  const parts = text.split("/");
  return (
    <>
      {parts.map((part, index) => (
        <span key={`${part}-${index}`}>
          {index > 0 ? "/" : null}
          {part}
          {index < parts.length - 1 ? <wbr /> : null}
        </span>
      ))}
    </>
  );
}

function scoreTone(score: number | null) {
  if (score == null) return "unknown";
  if (score >= 80) return "good";
  if (score >= 55) return "mid";
  return "low";
}

function resultSentence(
  host: string,
  score: number | null,
  serious: number,
  snapshot: CustomerDomainSnapshot | null,
) {
  const problemText =
    score == null
      ? `${host} does not have a page-check score yet.`
      : serious === 0
        ? `The homepage page check is ${score} out of 100. No serious page problems were found.`
        : serious === 1
          ? `The homepage page check is ${score} out of 100. 1 serious page problem needs a fix.`
          : `The homepage page check is ${score} out of 100. ${serious} serious page problems need a fix.`;
  if (!snapshot || snapshot.organicKeywords == null) {
    return problemText;
  }
  const keywordText = `A search-data provider estimates that Google shows this website for ${formatNumber(snapshot.organicKeywords)} searches.`;
  const topText =
    snapshot.top3 == null
      ? ""
      : snapshot.top3 === 0
        ? " None of those estimated searches are in the top 3."
        : ` ${formatNumber(snapshot.top3)} of those estimated searches are in the top 3.`;
  const visitText =
    snapshot.estimatedTraffic == null
      ? ""
      : ` Estimated visits from Google are about ${formatNumber(snapshot.estimatedTraffic)} a month.`;
  return `${problemText} ${keywordText}${topText}${visitText}`;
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
  const [pending, setPending] = useState(
    report.details.domainSnapshot?.version !== DOMAIN_SNAPSHOT_VERSION,
  );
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
  const visibilityNotes = pending ? [] : googleProblems(snapshot);
  const needsFix = mistakes.length > 0;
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
  const showSpeed = perf?.mode === "live" || speedPending;
  const showGoogleSearches = pending || Boolean(snapshot?.keywords.length);
  const scannedAt = current.details.scannedAt || current.createdAt;
  const savedSteps = current.details.nextSteps || [];
  const staleSteps = savedSteps.some((step) =>
    /indexability|implement the fixes|fix the serious problems first/i.test(step),
  );
  const seriousOpen = errors;
  const nextSteps = (staleSteps
    ? [
        seriousOpen
          ? "Fix the serious page problems first, then the smaller ones."
          : "Fix the smaller page problems.",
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
  }).map((step) => {
    if (!seriousOpen && /serious/i.test(step)) return "Fix the smaller page problems.";
    if (/call \(917\) 460-5550/i.test(step) && !/shelfseo/i.test(step)) {
      return "Contact ShelfSEO or call ShelfSEO at (917) 460-5550 for the solution.";
    }
    return step;
  });

  return (
    <section className="ss-dash-result" aria-label="Website result">
      <div className="ss-dash-result-hero">
        <div
          className={`ss-dash-score-ring is-${scoreTone(pageScore)}`}
          style={{ ["--score" as string]: String(pageScore ?? 0) }}
          aria-label={pageScore == null ? "Page score is not ready" : `Page score ${pageScore} out of 100`}
        >
          <strong>{pageScore == null ? "—" : pageScore}</strong>
          <span>out of 100</span>
        </div>
        <div className="ss-dash-result-hero-copy">
          <p className="ss-dash-crumb">Homepage page check</p>
          <h2>{host}</h2>
          <p className="ss-dash-result-lead">
            {resultSentence(host, pageScore, errors, pending ? null : snapshot)}
          </p>
          <p className="ss-dash-muted">
            Checked {new Date(scannedAt).toLocaleDateString()}. {searchCopy(snapshot, pending)}
          </p>
          <div className={`ss-dash-result-facts${showSpeed ? "" : " is-two"}`}>
            <p>
              <strong>{errors}</strong>
              <span>Serious page problems</span>
            </p>
            <p>
              <strong>{warnings}</strong>
              <span>Smaller problems</span>
            </p>
            {showSpeed ? (
              <p>
                <strong>
                  {perf?.mode === "live" && perf.performanceScore != null
                    ? perf.performanceScore
                    : "…"}
                </strong>
                <span>{perf?.mode === "live" ? "Phone speed" : "Checking phone speed"}</span>
              </p>
            ) : null}
          </div>
          <a href="tel:+19174605550" className="ss-dash-result-cta">
            Call ShelfSEO (917) 460-5550
          </a>
        </div>
      </div>

      {hasGoogleNumbers ? (
        <div className="ss-dash-result-grid">
          <article>
            <span>Google searches</span>
            <strong>{formatNumber(snapshot?.organicKeywords ?? null)}</strong>
            <em>Estimated searches where this website appears</em>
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
            <em>Estimated searches in the top 3</em>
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
        </div>
      ) : null}

      {error ? <p className="ss-dash-error">{error}</p> : null}
      {snapshot?.note && hasGoogleNumbers ? (
        <p className="ss-dash-muted">{snapshot.note}</p>
      ) : null}

      <div className={`ss-dash-result-split${showGoogleSearches ? "" : " is-single"}`}>
        <div className={needsFix ? "ss-dash-issue-alert" : undefined}>
          <p className="ss-dash-crumb">What needs a fix</p>
          {mistakes.length ? (
            <ul className="ss-dash-issue-rows">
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
                      <p><DetailText text={plain.detail} /></p>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="ss-dash-muted">This page check found no problems to fix.</p>
          )}
          {needsFix ? (
            <div className="ss-dash-result-ask">
              <p>Ask ShelfSEO to fix this. You do not need to do it yourself.</p>
              <div className="ss-dash-hero-links" style={{ justifyContent: "flex-start" }}>
                <Link href="/contact" className="ss-lock-btn ss-lock-btn-primary">
                  Request the fix
                </Link>
              </div>
            </div>
          ) : null}
        </div>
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
        {showGoogleSearches ? (
        <div>
          <p className="ss-dash-crumb">Where a search-data provider places this website</p>
          {pending ? (
            <p className="ss-dash-muted">Checking the Google estimates for this website…</p>
          ) : (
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
                  {snapshot?.keywords.map((row) => (
                    <tr
                      key={row.keyword}
                      className={row.position != null && row.position > 10 ? "is-late" : undefined}
                    >
                      <td>
                        {row.keyword}
                        {row.url ? <em>{row.liveUrl || row.url}</em> : null}
                        {row.noindex ? (
                          <em>This live page asks Google not to show it.</em>
                        ) : null}
                        {row.pageMentionsQuery === false ? (
                          <em>The live page does not mention this search.</em>
                        ) : null}
                      </td>
                      <td>{googlePlace(row.position)}</td>
                      <td>{formatNumber(row.volume)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {snapshot?.keywords.length ? (
            <p className="ss-dash-muted">
              Place 1 is the first result. A lower place number is better. These rows are estimates. A search can appear here even when it names another business, and a ranking address can be an older copy of the page.
            </p>
          ) : null}
        </div>
        ) : null}
      </div>

      {visibilityNotes.length ? (
        <div className="ss-dash-result-next">
          <p className="ss-dash-crumb">Google visibility notes</p>
          <ul>
            {visibilityNotes.map((note) => (
              <li key={note.id}>
                <strong>{note.title}.</strong> {note.detail}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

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
