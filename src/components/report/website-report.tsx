"use client";

import "./website-report.css";
import { formatResultNumber as formatNumber } from "@/lib/account/result-problems";
import type { CustomerDomainSnapshot } from "@/lib/auth/reports";

export type WebsiteReportProblem = {
  id: string;
  title: string;
  detail: string;
  serious: boolean;
};

export type WebsiteReportPage = {
  url: string;
  status: number | null;
  title: string | null;
  h1Count: number;
  missingAlt: number;
};

export type WebsiteReportPreview = {
  title: string;
  description: string;
  displayUrl: string;
};

function scoreTone(score: number | null) {
  if (score == null) return "unknown";
  if (score >= 80) return "good";
  if (score >= 55) return "mid";
  return "low";
}

function placeLabel(position: number | null) {
  if (position == null) return "Unknown";
  if (position <= 3) return `Place ${position}`;
  if (position <= 10) return `Place ${position}, first page`;
  if (position <= 20) return `Place ${position}, page 2`;
  return `Place ${position}`;
}

function problemSentence(count: number) {
  if (count === 0) return "This check found no site problems to fix.";
  if (count === 1) return "1 site problem needs a fix.";
  return `${count} site problems need a fix.`;
}

function pagePath(url: string) {
  try {
    const parsed = new URL(url);
    return `${parsed.pathname}${parsed.search}` || "/";
  } catch {
    return url;
  }
}

export function WebsiteReport({
  host,
  checkedLabel,
  summary,
  score,
  phoneSpeed,
  pagesChecked,
  linksChecked,
  sitemapPages,
  checkedPages = [],
  pagePreview,
  problems,
  passed,
  snapshot,
  snapshotPending,
  snapshotError,
  onDownloadPdf,
  onDownloadCsv,
}: {
  host: string;
  checkedLabel: string;
  summary: string;
  score: number | null;
  phoneSpeed: number | null;
  pagesChecked?: number | null;
  linksChecked?: number | null;
  sitemapPages?: number | null;
  checkedPages?: WebsiteReportPage[];
  pagePreview?: WebsiteReportPreview | null;
  problems: WebsiteReportProblem[];
  passed: string[];
  snapshot: CustomerDomainSnapshot | null;
  snapshotPending: boolean;
  snapshotError: string;
  onDownloadPdf?: () => void;
  onDownloadCsv?: () => void;
}) {
  const serious = problems.filter((problem) => problem.serious).length;
  const smaller = problems.length - serious;
  const top3 = snapshot?.top3 ?? null;
  const top10 = snapshot?.top10 ?? null;
  const page2 = snapshot?.page2 ?? null;
  const afterPage2 = snapshot?.afterPage2 ?? null;
  const keywords = snapshot?.organicKeywords ?? null;
  const later =
    afterPage2 != null
      ? afterPage2
      : keywords != null && top10 != null
        ? Math.max(0, keywords - top10 - (page2 || 0))
        : null;
  const barMax = Math.max(top3 || 0, top10 || 0, page2 || 0, later || 0, 1);

  return (
    <section className="ss-site-report" aria-label="Website report">
      <div className="ss-site-report-top">
        <div>
          <p className="ss-site-report-kicker">Website report</p>
          <h2>{host}</h2>
          <p className="ss-site-report-lead">{problemSentence(problems.length)}</p>
          <p className="ss-site-report-note">
            {checkedLabel}. {summary}
          </p>
        </div>
        <div className="ss-site-report-actions">
          {onDownloadPdf ? (
            <button type="button" onClick={onDownloadPdf}>
              Download PDF
            </button>
          ) : null}
          {onDownloadCsv ? (
            <button type="button" onClick={onDownloadCsv}>
              CSV
            </button>
          ) : null}
        </div>
      </div>

      <div className="ss-site-report-scores">
        <div className={`ss-site-report-score is-${scoreTone(score)}`}>
          <span>Site score</span>
          <strong>{score == null ? "—" : score}</strong>
          <em>Out of 100, from the live page check</em>
        </div>
        <div className="ss-site-report-score">
          <span>Google visits</span>
          <strong>{formatNumber(snapshot?.estimatedTraffic ?? null)}</strong>
          <em>Estimated visits from Google each month</em>
        </div>
      </div>

      <h3>Site check</h3>
      <div className="ss-site-report-metrics">
        <div className="ss-site-report-metric">
          <span>Pages checked</span>
          <strong>{formatNumber(pagesChecked ?? (checkedPages.length || null))}</strong>
          <em>Homepage plus a sample of other pages</em>
        </div>
        <div className="ss-site-report-metric">
          <span>Sitemap pages</span>
          <strong>{formatNumber(sitemapPages ?? null)}</strong>
          <em>Pages listed in the sitemap this check could read</em>
        </div>
        <div className="ss-site-report-metric">
          <span>Links checked</span>
          <strong>{formatNumber(linksChecked ?? null)}</strong>
          <em>Internal links opened from the checked pages</em>
        </div>
        <div className="ss-site-report-metric">
          <span>Serious problems</span>
          <strong>{serious}</strong>
          <em>Fix these first</em>
        </div>
        <div className="ss-site-report-metric">
          <span>Smaller problems</span>
          <strong>{smaller}</strong>
          <em>Fix after the serious ones</em>
        </div>
        <div className="ss-site-report-metric">
          <span>Phone speed</span>
          <strong>{phoneSpeed == null ? "—" : phoneSpeed}</strong>
          <em>{phoneSpeed == null ? "Shown when Google measures it" : "Google phone measurement"}</em>
        </div>
      </div>

      <h3>Google overview</h3>
      {snapshotPending ? (
        <p className="ss-site-report-note">Checking Google estimates for this website…</p>
      ) : (
        <p className="ss-site-report-note">
          These Google figures are US estimates from a search-data provider. They are not Search Console clicks, and they are separate from the site score.
        </p>
      )}
      {snapshotError ? <p className="ss-site-report-note">{snapshotError}</p> : null}
      <div className="ss-site-report-metrics">
        <div className="ss-site-report-metric">
          <span>Google searches</span>
          <strong>{formatNumber(keywords)}</strong>
          <em>Estimated searches where this site appears</em>
        </div>
        <div className="ss-site-report-metric">
          <span>Top 3</span>
          <strong>{formatNumber(top3)}</strong>
          <em>Estimated searches in the top 3</em>
        </div>
        <div className="ss-site-report-metric">
          <span>First page</span>
          <strong>{formatNumber(top10)}</strong>
          <em>Estimated searches in places 1 to 10</em>
        </div>
        <div className="ss-site-report-metric">
          <span>Page 2</span>
          <strong>{formatNumber(page2)}</strong>
          <em>Estimated searches in places 11 to 20</em>
        </div>
        <div className="ss-site-report-metric">
          <span>Referring domains</span>
          <strong>{formatNumber(snapshot?.referringDomains ?? null)}</strong>
          <em>Websites that link here</em>
        </div>
        <div className="ss-site-report-metric">
          <span>Referring pages</span>
          <strong>{formatNumber(snapshot?.referringPages ?? null)}</strong>
          <em>Pages that link here</em>
        </div>
        <div className="ss-site-report-metric">
          <span>Backlinks</span>
          <strong>{formatNumber(snapshot?.backlinks ?? null)}</strong>
          <em>Links that point to this website</em>
        </div>
        <div className="ss-site-report-metric">
          <span>Paid searches</span>
          <strong>{formatNumber(snapshot?.paidKeywords ?? null)}</strong>
          <em>
            {snapshot?.paidTraffic != null
              ? `Estimated paid visits: ${formatNumber(snapshot.paidTraffic)}`
              : "Estimated paid searches for this website"}
          </em>
        </div>
      </div>

      {top3 != null || top10 != null || page2 != null || later != null ? (
        <div className="ss-site-report-bars" aria-label="Estimated Google places">
          <div>
            <span>Top 3</span>
            <i><b style={{ width: `${Math.round(((top3 || 0) / barMax) * 100)}%` }} /></i>
            <strong>{formatNumber(top3)}</strong>
          </div>
          <div>
            <span>First page</span>
            <i><b style={{ width: `${Math.round(((top10 || 0) / barMax) * 100)}%` }} /></i>
            <strong>{formatNumber(top10)}</strong>
          </div>
          <div>
            <span>Page 2</span>
            <i><b style={{ width: `${Math.round(((page2 || 0) / barMax) * 100)}%` }} /></i>
            <strong>{formatNumber(page2)}</strong>
          </div>
          <div>
            <span>After page 2</span>
            <i><b style={{ width: `${Math.round(((later || 0) / barMax) * 100)}%` }} /></i>
            <strong>{formatNumber(later)}</strong>
          </div>
        </div>
      ) : null}

      {pagePreview?.title || pagePreview?.description ? (
        <>
          <h3>How the homepage can look in Google</h3>
          <div className="ss-site-report-serp">
            <em>{pagePreview.displayUrl || host}</em>
            <strong>{pagePreview.title || "No title found"}</strong>
            <p>{pagePreview.description || "No short description found."}</p>
          </div>
        </>
      ) : null}

      <h3>Problems to fix</h3>
      {problems.length ? (
        <ul className="ss-site-report-problems">
          {problems.map((problem) => (
            <li key={`${problem.id}-${problem.title}`}>
              <span className={`ss-site-report-sev ${problem.serious ? "is-serious" : "is-smaller"}`}>
                {problem.serious ? "Serious" : "Smaller"}
              </span>
              <div>
                <strong>{problem.title}</strong>
                <p>{problem.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="ss-site-report-note">This check found no site problems to fix.</p>
      )}

      {checkedPages.length ? (
        <>
          <h3>Pages this check opened</h3>
          <table className="ss-site-report-table">
            <thead>
              <tr>
                <th>Page</th>
                <th>Title</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {checkedPages.map((page) => (
                <tr key={page.url}>
                  <td>
                    <span className="ss-site-report-cell-label">Page</span>
                    {pagePath(page.url)}
                    <em>{page.url}</em>
                  </td>
                  <td>
                    <span className="ss-site-report-cell-label">Title</span>
                    {page.title || "No title"}
                    <em>
                      {page.h1Count === 1
                        ? "1 main heading"
                        : `${page.h1Count} main headings`}
                      {page.missingAlt
                        ? ` · ${page.missingAlt} pictures with no description`
                        : ""}
                    </em>
                  </td>
                  <td>
                    <span className="ss-site-report-cell-label">Status</span>
                    {page.status == null ? "Did not open" : page.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : null}

      {passed.length ? (
        <>
          <h3>What already passed</h3>
          <ul className="ss-site-report-passed">
            {passed.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      ) : null}

      {snapshot?.keywords.length ? (
        <>
          <h3>Top searches</h3>
          <table className="ss-site-report-table">
            <thead>
              <tr>
                <th>Search</th>
                <th>Place</th>
                <th>Monthly searches</th>
              </tr>
            </thead>
            <tbody>
              {snapshot.keywords.map((row) => (
                <tr key={row.keyword}>
                  <td>
                    <span className="ss-site-report-cell-label">Search</span>
                    {row.keyword}
                    {row.url ? <em>{row.liveUrl || row.url}</em> : null}
                    {row.noindex ? <em>This page asks Google not to show it.</em> : null}
                    {row.pageMentionsQuery === false ? (
                      <em>This page does not mention this search.</em>
                    ) : null}
                  </td>
                  <td>
                    <span className="ss-site-report-cell-label">Place</span>
                    {placeLabel(row.position)}
                  </td>
                  <td>
                    <span className="ss-site-report-cell-label">Monthly searches</span>
                    {formatNumber(row.volume)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : null}
      {snapshot?.note ? <p className="ss-site-report-note">{snapshot.note}</p> : null}

      <div className="ss-site-report-next">
        <h3>What to do next</h3>
        <p className="ss-site-report-lead">
          {problems.length
            ? "Fix the serious site problems first. Call ShelfSEO if you want the fixes done for you."
            : "No site problems are open. Call ShelfSEO if you want help with Google visibility."}
        </p>
        <a className="ss-site-report-call" href="tel:+19174605550">
          Call ShelfSEO (917) 460-5550
        </a>
      </div>
    </section>
  );
}
