"use client";

import { useEffect, useState } from "react";
import "./website-report.css";
import {
  CUSTOMER_REPORT_KEYWORD_ROWS,
  CUSTOMER_REPORT_LINK_ROWS,
} from "@/lib/account/report-cap";
import { formatResultNumber as formatNumber } from "@/lib/account/result-problems";
import type { CustomerDomainSnapshot } from "@/lib/auth/reports";

export type WebsiteReportProblem = {
  id: string;
  title: string;
  detail: string;
  serious: boolean;
  fix?: string;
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

function changeLabel(
  value: number | null | undefined,
  previous: number | null | undefined,
) {
  if (value == null) return "";
  if (previous == null || previous < 10) return "";
  if (Math.abs(value) > 200) return "";
  if (value > 0) return `+${value}%`;
  return `${value}%`;
}

function monthTickVisible(index: number, total: number) {
  if (total <= 7) return true;
  if (index === 0 || index === total - 1) return true;
  const step = total <= 9 ? 2 : 3;
  return index % step === 0 && total - 1 - index >= 2;
}

function placeLabel(position: number | null) {
  if (position == null) return "—";
  return String(position);
}

function placeTone(position: number | null) {
  if (position == null) return "unknown";
  if (position <= 3) return "top";
  if (position <= 10) return "page";
  if (position <= 20) return "second";
  return "later";
}

function statusTone(status: number | null) {
  if (status == null || status >= 400) return "bad";
  if (status >= 300) return "mid";
  return "good";
}

function monthLabel(month: string) {
  const [year, mon] = month.split("-");
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const name = names[Number(mon) - 1];
  if (!name || !year) return month;
  return `${name} ${year.slice(2)}`;
}

function barWidth(value: number | null, total: number | null) {
  if (value == null || value <= 0 || total == null || total <= 0) return "0%";
  return `${Math.max(6, Math.min(100, Math.round((value / total) * 100)))}%`;
}

function pagePath(url: string) {
  try {
    const parsed = new URL(url);
    return `${parsed.pathname}${parsed.search}` || "/";
  } catch {
    return url;
  }
}

function CountUp({ value }: { value: number | null | undefined }) {
  const [shown, setShown] = useState(value ?? null);

  useEffect(() => {
    if (value == null) {
      setShown(null);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      return;
    }
    const started = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / 720);
      const eased = 1 - (1 - progress) ** 3;
      setShown(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  if (value == null) return <>—</>;
  return <>{formatNumber(shown ?? value)}</>;
}

function HistoryChart({
  history,
  field,
  label,
  color,
  fillId,
}: {
  history: NonNullable<CustomerDomainSnapshot["history"]>;
  field: "estimatedTraffic" | "organicKeywords";
  label: string;
  color: string;
  fillId: string;
}) {
  const values = history.map((row) => Math.round(row[field] || 0));
  const max = Math.max(...values, 1);
  const width = 640;
  const height = 200;
  const left = 8;
  const right = 8;
  const top = 12;
  const bottom = 12;
  const plotW = width - left - right;
  const plotH = height - top - bottom;
  const coords = values.map((value, index) => {
    const x = values.length === 1 ? left + plotW / 2 : left + (index / (values.length - 1)) * plotW;
    const y = top + plotH - (value / max) * plotH;
    return { x, y, value, month: history[index]?.month || "" };
  });
  const line = coords.map((point) => `${point.x},${point.y}`).join(" ");
  const area = `${coords[0]?.x ?? left},${top + plotH} ${line} ${coords[coords.length - 1]?.x ?? left + plotW},${top + plotH}`;
  const ticks = [max, Math.round(max / 2), 0];

  return (
    <div className="ss-overview-chart">
      <div className="ss-overview-chart-plot">
        <div className="ss-overview-chart-y" aria-hidden="true">
          {ticks.map((tick, index) => (
            <span key={`${tick}-${index}`}>{formatNumber(tick)}</span>
          ))}
        </div>
        <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" role="img" aria-label={label}>
        <defs>
          <linearGradient id={fillId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.28" />
            <stop offset="100%" stopColor={color} stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {ticks.map((tick, index) => {
          const y = top + plotH - (tick / max) * plotH;
          return <line key={`${tick}-${index}`} x1={left} x2={width - right} y1={y} y2={y} stroke="#d7e4f5" strokeWidth="1" />;
        })}
        <polygon className="ss-chart-area" fill={`url(#${fillId})`} points={area} />
        <polyline className="ss-chart-line" pathLength={1} fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" points={line} />
        {coords.map((point, index) => (
          <circle
            className="ss-chart-dot"
            key={point.month}
            cx={point.x}
            cy={point.y}
            r="4.5"
            fill="#fff"
            stroke={color}
            strokeWidth="2.5"
            style={{ animationDelay: `${0.35 + index * 0.08}s` }}
          />
        ))}
        </svg>
      </div>
      <div className="ss-overview-chart-x">
        {history.map((row, index) => (
          <span key={row.month} className={monthTickVisible(index, history.length) ? undefined : "is-quiet"}>
            {monthLabel(row.month)}
          </span>
        ))}
      </div>
    </div>
  );
}

function ScoreRing({ score }: { score: number | null }) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const value = score == null ? 0 : Math.max(0, Math.min(100, score));
  const tone = scoreTone(score);
  const color = tone === "good" ? "#16a34a" : tone === "mid" ? "#d97706" : tone === "low" ? "#dc2626" : "#94a3b8";

  return (
    <div className="ss-score-ring">
      <svg viewBox="0 0 72 72" aria-hidden="true">
        <circle cx="36" cy="36" r={radius} fill="none" stroke="#e8eef8" strokeWidth="7" />
        <circle
          className="ss-score-ring-value"
          cx="36"
          cy="36"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={`${(value / 100) * circumference} ${circumference}`}
          strokeDashoffset={0}
          transform="rotate(-90 36 36)"
          style={{ ["--ring" as string]: `${(value / 100) * circumference}` }}
        />
      </svg>
      <strong><CountUp value={score} /></strong>
    </div>
  );
}

function PositionDonut({
  top3,
  placesFourToTen,
  page2,
  afterPage2,
}: {
  top3: number;
  placesFourToTen: number;
  page2: number;
  afterPage2: number;
}) {
  const slices = [
    { label: "Top 3", value: top3, color: "#f5b400" },
    { label: "Places 4–10", value: placesFourToTen, color: "#2563eb" },
    { label: "Page 2", value: page2, color: "#38bdf8" },
    { label: "After page 2", value: afterPage2, color: "#94a3b8" },
  ];
  const total = slices.reduce((sum, slice) => sum + slice.value, 0);
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="ss-overview-donut">
      <svg viewBox="0 0 128 128" role="img" aria-label="Share of estimated Google places">
        <circle cx="64" cy="64" r={radius} fill="none" stroke="#e8eef8" strokeWidth="16" />
        {total > 0
          ? slices.map((slice) => {
              const length = (slice.value / total) * circumference;
              const circle = (
                <circle
                  className="ss-donut-slice"
                  key={slice.label}
                  cx="64"
                  cy="64"
                  r={radius}
                  fill="none"
                  stroke={slice.color}
                  strokeWidth="16"
                  strokeDasharray={`${length} ${circumference - length}`}
                  strokeDashoffset={-offset}
                  transform="rotate(-90 64 64)"
                  style={{ ["--slice" as string]: `${length}`, animationDelay: `${offset / circumference * 0.45}s` }}
                />
              );
              offset += length;
              return circle;
            })
          : null}
        <text x="64" y="60" textAnchor="middle" className="ss-overview-donut-total">
          {total}
        </text>
        <text x="64" y="78" textAnchor="middle" className="ss-overview-donut-label">
          searches
        </text>
      </svg>
      <ul>
        {slices.map((slice) => (
          <li key={slice.label}>
            <i style={{ background: slice.color }} />
            <span>{slice.label}</span>
            <strong>{slice.value}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

function KeywordReportRow({
  row,
  failedPaths,
  showCpc,
}: {
  row: CustomerDomainSnapshot["keywords"][number];
  failedPaths: Set<string>;
  showCpc: boolean;
}) {
  const path = pagePath(row.liveUrl || row.url || "");
  const failed = path.includes("404") || failedPaths.has(path);
  return (
    <tr>
      <td>
        <span className="ss-site-report-cell-label">Keyword</span>
        <span className="ss-keyword-name">{row.keyword}</span>
        {failed ? <strong className="ss-rank-flag is-bad">Ranking page is a 404</strong> : null}
        {row.noindex ? <strong className="ss-rank-flag is-warn">Page is marked noindex</strong> : null}
        {row.pageMentionsQuery === false ? (
          <em>This page does not mention this search.</em>
        ) : null}
      </td>
      <td>
        <span className="ss-site-report-cell-label">Pos.</span>
        <span className={`ss-place-pill is-${placeTone(row.position)}`}>
          {placeLabel(row.position)}
        </span>
      </td>
      <td>
        <span className="ss-site-report-cell-label">Volume</span>
        {formatNumber(row.volume)}
      </td>
      {showCpc ? (
        <td>
          <span className="ss-site-report-cell-label">CPC</span>
          {row.cpc == null ? "—" : `$${row.cpc.toFixed(2)}`}
        </td>
      ) : null}
      <td>
        <span className="ss-site-report-cell-label">Page</span>
        {path || "—"}
      </td>
    </tr>
  );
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
  capNote,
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
  capNote?: string;
  onDownloadPdf?: () => void;
  onDownloadCsv?: () => void;
}) {
  const serious = problems.filter((problem) => problem.serious).length;
  const history = snapshot?.history || [];
  const chartHistory =
    history.length && snapshot
      ? history.map((row, index) =>
          index === history.length - 1
            ? {
                ...row,
                estimatedTraffic: snapshot.estimatedTraffic ?? row.estimatedTraffic,
                organicKeywords: snapshot.organicKeywords ?? row.organicKeywords,
              }
            : row,
        )
      : history;
  const previousHistory = history.length >= 2 ? history[history.length - 2] : null;
  const keywordRows = (snapshot?.keywords || []).slice(0, CUSTOMER_REPORT_KEYWORD_ROWS);
  const closestRows = (snapshot?.closestKeywords || []).slice(0, 10);
  const shownKeywordRows = [...closestRows, ...keywordRows].filter(
    (row, index, rows) => rows.findIndex((item) => item.keyword === row.keyword) === index,
  );
  const anchorRows = (snapshot?.anchors || []).slice(0, CUSTOMER_REPORT_LINK_ROWS);
  const referringRows = (snapshot?.referringDomainRows || []).slice(0, CUSTOMER_REPORT_LINK_ROWS);
  const failedPaths = new Set(
    checkedPages
      .filter((page) => page.status == null || page.status >= 400)
      .map((page) => pagePath(page.url)),
  );
  const noindexShown = shownKeywordRows.filter((row) => row.noindex).length;
  const failedKeywordPages = shownKeywordRows.filter((row) => {
    const path = pagePath(row.liveUrl || row.url || "");
    return path.includes("404") || failedPaths.has(path);
  }).length;
  const top3 = snapshot?.top3 ?? null;
  const top10 = snapshot?.top10 ?? null;
  const page2 = snapshot?.page2 ?? null;
  const afterPage2 = snapshot?.afterPage2 ?? null;
  const firstPageOnly =
    top10 == null && top3 == null ? 0 : Math.max((top10 || 0) - (top3 || 0), 0);
  return (
    <section className="ss-site-report is-motion" aria-label="Domain overview">
      <div className="ss-site-report-top">
        <span className="ss-report-scan" aria-hidden="true" />
        <div>
          <p className="ss-site-report-kicker">Domain Overview</p>
          <h2>{host}</h2>
          <div className="ss-site-report-meta">
            <span>United States</span>
            <span>Google estimates</span>
            <span>{checkedLabel}</span>
          </div>
          <p className="ss-site-report-note">{summary.replace(/^Checked\s+/i, "")}</p>
          {capNote ? <p className="ss-site-report-cap">{capNote}</p> : null}
        </div>
        <div className="ss-site-report-actions">
          {onDownloadPdf ? (
            <button type="button" onClick={onDownloadPdf}>
              Export PDF
            </button>
          ) : null}
          {onDownloadCsv ? (
            <button type="button" onClick={onDownloadCsv}>
              CSV
            </button>
          ) : null}
        </div>
      </div>

      {snapshotPending ? (
        <p className="ss-site-report-note">Checking Google estimates for this website…</p>
      ) : null}
      {snapshotError ? <p className="ss-site-report-note">{snapshotError}</p> : null}

      <div className="ss-overview-kpis">
        <div className={`ss-overview-kpi is-score is-${scoreTone(score)}`}>
          <span>Site score</span>
          <ScoreRing score={score} />
          <em>Live page check, out of 100</em>
        </div>
        <div className="ss-overview-kpi is-traffic">
          <span>Organic traffic</span>
          <strong>
            <CountUp value={snapshot?.estimatedTraffic ?? null} />
            {changeLabel(snapshot?.trafficChange, previousHistory?.estimatedTraffic) ? (
              <small className={snapshot && (snapshot.trafficChange || 0) < 0 ? "is-down" : "is-up"}>
                {changeLabel(snapshot?.trafficChange, previousHistory?.estimatedTraffic)}
              </small>
            ) : null}
          </strong>
          <em>Estimated visits</em>
        </div>
        <div className="ss-overview-kpi is-keywords">
          <span>Organic keywords</span>
          <strong>
            <CountUp value={snapshot?.organicKeywords ?? null} />
            {changeLabel(snapshot?.keywordsChange, previousHistory?.organicKeywords) ? (
              <small className={snapshot && (snapshot.keywordsChange || 0) < 0 ? "is-down" : "is-up"}>
                {changeLabel(snapshot?.keywordsChange, previousHistory?.organicKeywords)}
              </small>
            ) : null}
          </strong>
          <em>Ranked searches</em>
        </div>
        <div className="ss-overview-kpi is-refs">
          <span>Ref. domains</span>
          <strong><CountUp value={snapshot?.referringDomains ?? null} /></strong>
          <em>
            Linking websites
            {snapshot?.referringPages != null ? ` · ${formatNumber(snapshot.referringPages)} pages` : ""}
          </em>
        </div>
        <div className="ss-overview-kpi is-links">
          <span>Backlinks</span>
          <strong><CountUp value={snapshot?.backlinks ?? null} /></strong>
          <em>Inbound links</em>
        </div>
        <div className="ss-overview-kpi is-paid">
          <span>Paid traffic</span>
          <strong><CountUp value={snapshot?.paidTraffic ?? null} /></strong>
          <em>Estimated visits</em>
        </div>
        <div className="ss-overview-kpi is-paidkw">
          <span>Paid keywords</span>
          <strong><CountUp value={snapshot?.paidKeywords ?? null} /></strong>
          <em>Paid searches</em>
        </div>
        <div className="ss-overview-kpi is-top3">
          <span>Top 3</span>
          <strong><CountUp value={top3} /></strong>
          <em>Places 1 to 3</em>
        </div>
        <div className="ss-overview-kpi is-page1">
          <span>First page</span>
          <strong><CountUp value={top10} /></strong>
          <em>Places 1 to 10</em>
        </div>
        <div className="ss-overview-kpi is-page2">
          <span>Page 2</span>
          <strong><CountUp value={page2} /></strong>
          <em>Places 11 to 20</em>
        </div>
        <div className="ss-overview-kpi is-pages">
          <span>Linking pages</span>
          <strong><CountUp value={snapshot?.referringPages ?? null} /></strong>
          <em>Pages that link here</em>
        </div>
        <div className="ss-overview-kpi is-after">
          <span>After page 2</span>
          <strong><CountUp value={afterPage2} /></strong>
          <em>Places 21 and later</em>
        </div>
      </div>

      {snapshot ? (
        <ul className="ss-overview-findings">
          <li className={noindexShown > 0 ? "is-warn" : undefined}>
            <span>Hidden from Google</span>
            <strong><CountUp value={noindexShown} /></strong>
            <i style={{ width: barWidth(noindexShown, shownKeywordRows.length) }} />
          </li>
          <li className={failedKeywordPages > 0 ? "is-bad" : undefined}>
            <span>Ranking page did not open</span>
            <strong><CountUp value={failedKeywordPages} /></strong>
            <i style={{ width: barWidth(failedKeywordPages, shownKeywordRows.length) }} />
          </li>
          <li>
            <span>After page 2</span>
            <strong><CountUp value={afterPage2} /></strong>
            <i style={{ width: barWidth(afterPage2, snapshot.organicKeywords) }} />
          </li>
        </ul>
      ) : null}

      <div className="ss-overview-split is-charts">
        <section className="ss-overview-panel is-positions">
          <h3>Google positions</h3>
          {top3 == null && top10 == null && page2 == null && afterPage2 == null ? (
            <p className="ss-site-report-note">Position counts appear when Google estimates are available.</p>
          ) : (
          <>
          <PositionDonut
            top3={top3 || 0}
            placesFourToTen={firstPageOnly}
            page2={page2 || 0}
            afterPage2={afterPage2 || 0}
          />
          <div className="ss-overview-firstpage">
            <span>First page, places 1 to 10</span>
            <strong>{formatNumber(top10)}</strong>
          </div>
          </>
          )}
        </section>
        <section className="ss-overview-panel is-traffic">
          <h3>Organic traffic</h3>
          {chartHistory.length ? (
            <HistoryChart
              history={chartHistory}
              field="estimatedTraffic"
              label="Estimated organic traffic by month"
              color="#0284c7"
              fillId="ss-traffic-fill"
            />
          ) : (
            <p className="ss-site-report-note">
              Monthly traffic appears when the search-data provider returns history for this website.
            </p>
          )}
        </section>
        <section className="ss-overview-panel is-keyword-history">
          <h3>Organic keywords</h3>
          {chartHistory.length ? (
            <HistoryChart
              history={chartHistory}
              field="organicKeywords"
              label="Ranked organic keywords by month"
              color="#7c3aed"
              fillId="ss-keyword-fill"
            />
          ) : (
            <p className="ss-site-report-note">
              Monthly keyword counts appear when the search-data provider returns history for this website.
            </p>
          )}
        </section>
      </div>

      <div className="ss-overview-split">
        {closestRows.length ? (
          <section className="ss-overview-panel is-keywords">
            <h3>Closest to the first page</h3>
            <p className="ss-site-report-note">
              Searches nearest to Google’s first page. A 404 or noindex mark means that ranking page needs a fix.
            </p>
            <table className="ss-site-report-table">
              <thead>
                <tr>
                  <th>Keyword</th>
                  <th>Pos.</th>
                  <th>Volume</th>
                  <th>Page</th>
                </tr>
              </thead>
              <tbody>
                {closestRows.map((row) => (
                  <KeywordReportRow
                    key={row.keyword}
                    row={row}
                    failedPaths={failedPaths}
                    showCpc={false}
                  />
                ))}
              </tbody>
            </table>
          </section>
        ) : null}

        <section className="ss-overview-panel is-keywords">
          <h3>Top organic keywords</h3>
          {snapshot?.keywords.length ? (
            <p className="ss-site-report-note">
              Showing {keywordRows.length}
              {snapshot.organicKeywords != null ? ` of ${formatNumber(snapshot.organicKeywords)}` : ""} ranked searches, highest volume first.
            </p>
          ) : null}
          {snapshot?.keywords.length ? (
            <table className="ss-site-report-table">
              <thead>
                <tr>
                  <th>Keyword</th>
                  <th>Pos.</th>
                  <th>Volume</th>
                  <th>CPC</th>
                  <th>Page</th>
                </tr>
              </thead>
              <tbody>
                {keywordRows.map((row) => (
                  <KeywordReportRow
                    key={row.keyword}
                    row={row}
                    failedPaths={failedPaths}
                    showCpc
                  />
                ))}
              </tbody>
            </table>
          ) : (
            <p className="ss-site-report-note">No ranked searches were returned for this website.</p>
          )}
        </section>
      </div>

      <div className="ss-overview-split">
        <section className="ss-overview-panel is-anchors">
          <h3>Top anchors</h3>
          {anchorRows.length ? (
            <table className="ss-site-report-table">
              <thead>
                <tr>
                  <th>Anchor</th>
                  <th>Domains</th>
                  <th>Backlinks</th>
                </tr>
              </thead>
              <tbody>
                {anchorRows.map((row) => (
                  <tr key={row.anchor}>
                    <td>
                      <span className="ss-site-report-cell-label">Anchor</span>
                      {row.anchor.length > 88 ? `${row.anchor.slice(0, 88)}…` : row.anchor}
                      {/seo links|dofollow|link building|trust flow/i.test(row.anchor) ? (
                        <em>This anchor looks like a paid-link message.</em>
                      ) : null}
                    </td>
                    <td>
                      <span className="ss-site-report-cell-label">Domains</span>
                      {formatNumber(row.domains)}
                    </td>
                    <td>
                      <span className="ss-site-report-cell-label">Backlinks</span>
                      {formatNumber(row.backlinks)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="ss-site-report-note">No anchor rows were returned.</p>
          )}
        </section>
        <section className="ss-overview-panel is-refs">
          <h3>Referring domains</h3>
          {referringRows.length ? (
            <table className="ss-site-report-table">
              <thead>
                <tr>
                  <th>Domain</th>
                  <th>Country</th>
                  <th>Backlinks</th>
                </tr>
              </thead>
              <tbody>
                {referringRows.map((row) => (
                  <tr key={row.domain}>
                    <td>
                      <span className="ss-site-report-cell-label">Domain</span>
                      {row.domain}
                    </td>
                    <td>
                      <span className="ss-site-report-cell-label">Country</span>
                      {row.country || "—"}
                    </td>
                    <td>
                      <span className="ss-site-report-cell-label">Backlinks</span>
                      {formatNumber(row.backlinks)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="ss-site-report-note">No referring-domain rows were returned.</p>
          )}
        </section>
      </div>

      <section className="ss-overview-panel is-check">
        <h3>Site check</h3>
        <div className="ss-overview-health">
          <div className="is-pages">
            <span>Pages checked</span>
            <strong>{formatNumber(pagesChecked ?? (checkedPages.length || null))}</strong>
          </div>
          <div className="is-sitemap">
            <span>Sitemap pages</span>
            <strong>{formatNumber(sitemapPages ?? null)}</strong>
          </div>
          <div className="is-links">
            <span>Links checked</span>
            <strong>{formatNumber(linksChecked ?? null)}</strong>
          </div>
          <div className={problems.length ? "is-warn" : "is-ok"}>
            <span>Problems</span>
            <strong>{problems.length}</strong>
          </div>
          <div className={serious ? "is-bad" : "is-ok"}>
            <span>Serious</span>
            <strong>{serious}</strong>
          </div>
          {phoneSpeed != null ? (
            <div className="is-speed">
              <span>Phone speed</span>
              <strong>{phoneSpeed}</strong>
            </div>
          ) : null}
        </div>

        {pagePreview?.title || pagePreview?.description ? (
          <div className="ss-site-report-serp">
            <em>{pagePreview.displayUrl || host}</em>
            <strong>{pagePreview.title || "No title found"}</strong>
            <p>{pagePreview.description || "No short description found."}</p>
          </div>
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
                  {problem.fix ? <p className="ss-site-report-fix">Do this: {problem.fix}</p> : null}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="ss-site-report-note">This check found no site problems to fix.</p>
        )}

        {checkedPages.some((page) => page.status == null || page.status >= 400) ? (
          <ul className="ss-site-report-broken">
            {checkedPages
              .filter((page) => page.status == null || page.status >= 400)
              .map((page) => (
                <li key={page.url}>
                  <span className="ss-status-pill is-bad">{page.status == null ? "Did not open" : page.status}</span>
                  <strong>{pagePath(page.url)}</strong>
                  <em>{page.url}</em>
                </li>
              ))}
          </ul>
        ) : null}

        {checkedPages.length ? (
          <details className="ss-site-report-pages">
            <summary>Show the {checkedPages.length} pages this check opened</summary>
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
                        {page.h1Count === 1 ? "1 main heading" : `${page.h1Count} main headings`}
                        {page.missingAlt ? ` · ${page.missingAlt} pictures with no description` : ""}
                      </em>
                    </td>
                    <td>
                      <span className="ss-site-report-cell-label">Status</span>
                      <span className={`ss-status-pill is-${statusTone(page.status)}`}>
                        {page.status == null ? "Did not open" : page.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        ) : null}

        {passed.length ? (
          <>
            <h3>Homepage checks that passed</h3>
            <ul className="ss-site-report-passed">
              {passed.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        ) : null}
      </section>

      {snapshot?.note ? <p className="ss-site-report-note">{snapshot.note}</p> : null}

      <div className="ss-site-report-next">
        <h3>What to do next</h3>
        <p className="ss-site-report-lead">
          {serious
            ? "Fix the serious site problems first. Call ShelfSEO if you want the fixes done for you."
            : problems.length
              ? "Fix the smaller site problems. Call ShelfSEO if you want the fixes done for you."
              : "No site problems are open. Call ShelfSEO if you want help with Google visibility."}
        </p>
        <a className="ss-site-report-call" href="tel:+19174605550">
          Call ShelfSEO (917) 460-5550
        </a>
      </div>
    </section>
  );
}
