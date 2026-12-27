"use client";

import { useEffect, useState } from "react";
import type { CustomerDomainSnapshot, CustomerReport } from "@/lib/auth/reports";

type KeywordHit = { keyword: string; volume: number | null; cpc?: number | null; position?: number | null };

function num(value: number | null | undefined) {
  if (value == null) return "—";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
}

function pathOf(url: string) {
  try {
    return new URL(url).pathname || "/";
  } catch {
    return url || "—";
  }
}

export function CustomerSeoToolkit({
  view,
  report,
  onOpenReport,
  onOpenProblems,
}: {
  view: string;
  report: CustomerReport;
  onOpenReport: () => void;
  onOpenProblems: () => void;
}) {
  const site = report.hostname || report.website;
  const [snapshot, setSnapshot] = useState<CustomerDomainSnapshot | null>(
    report.details.domainSnapshot || null,
  );

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/account/domain-snapshot?reportId=${encodeURIComponent(report.id)}`, {
      cache: "no-store",
    })
      .then(async (res) => {
        const data = (await res.json().catch(() => null)) as {
          snapshot?: CustomerDomainSnapshot;
        } | null;
        if (!cancelled && res.ok && data?.snapshot) setSnapshot(data.snapshot);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [report.id]);
  const [phrase, setPhrase] = useState("");
  const [competitor, setCompetitor] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [keywordRows, setKeywordRows] = useState<KeywordHit[]>([]);
  const [keywordNote, setKeywordNote] = useState("");
  const [compare, setCompare] = useState<{
    competitor: string;
    organicKeywords: number | null;
    estimatedTraffic: number | null;
    top10: number | null;
    keywords: { keyword: string; position: number | null; volume: number | null; url: string }[];
    note: string;
  } | null>(null);
  const [gap, setGap] = useState<{
    missing: { keyword: string; volume: number | null; position: number | null }[];
    shared: { keyword: string; volume: number | null; yourPosition: number | null; theirPosition: number | null }[];
    note: string;
  } | null>(null);
  const [linkGap, setLinkGap] = useState<{ domain: string; backlinks: number | null }[] | null>(null);
  const [linkNote, setLinkNote] = useState("");
  const [pages, setPages] = useState<{ page: string; keywords: number | null; traffic: number | null }[] | null>(null);
  const [pageNote, setPageNote] = useState("");

  async function runKeyword(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const res = await fetch("/api/account/keyword-find", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword: phrase }),
      });
      const data = (await res.json().catch(() => null)) as {
        error?: string;
        rows?: KeywordHit[];
        note?: string;
      } | null;
      if (!res.ok) throw new Error(data?.error || "The keyword search failed.");
      setKeywordRows(data?.rows || []);
      setKeywordNote(data?.note || "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "The keyword search failed.");
    } finally {
      setPending(false);
    }
  }

  async function runLookup(kind: "compare" | "keyword-gap" | "backlink-gap" | "top-pages") {
    setPending(true);
    setError("");
    try {
      const res = await fetch("/api/account/competitor-lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, competitor, reportId: report.id }),
      });
      const data = (await res.json().catch(() => null)) as Record<string, unknown> | null;
      if (!res.ok) throw new Error(String(data?.error || "The lookup failed."));
      if (kind === "compare") {
        setCompare(data as typeof compare);
      } else if (kind === "keyword-gap") {
        setGap(data as typeof gap);
      } else if (kind === "backlink-gap") {
        setLinkGap((data?.rows as { domain: string; backlinks: number | null }[]) || []);
        setLinkNote(String(data?.note || ""));
      } else {
        setPages((data?.rows as { page: string; keywords: number | null; traffic: number | null }[]) || []);
        setPageNote(String(data?.note || ""));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "The lookup failed.");
    } finally {
      setPending(false);
    }
  }

  const closest = snapshot?.closestKeywords?.length
    ? snapshot.closestKeywords
    : [...(snapshot?.keywords || [])].sort((a, b) => (a.position || 999) - (b.position || 999)).slice(0, 10);
  const openIssues = report.issues.filter((issue) => issue.severity !== "pass" && issue.severity !== "info");

  return (
    <section key={view} className="ss-dash-panel ss-seo-toolkit is-motion" aria-label="SEO toolkit">
      <p className="ss-dash-crumb">SEO toolkit · {site}</p>
      {view === "overview" || view === "domain" ? (
        <>
          <h2>Domain Overview</h2>
          <p className="ss-dash-muted">
            US Google estimates for this website, from the saved report. These are not Search Console clicks.
          </p>
          <div className="ss-seo-metrics">
            <div><span>Organic keywords</span><strong>{num(snapshot?.organicKeywords)}</strong></div>
            <div><span>Estimated visits</span><strong>{num(snapshot?.estimatedTraffic)}</strong></div>
            <div><span>Top 3</span><strong>{num(snapshot?.top3)}</strong></div>
            <div><span>First page</span><strong>{num(snapshot?.top10)}</strong></div>
            <div><span>Page 2</span><strong>{num(snapshot?.page2)}</strong></div>
            <div><span>After page 2</span><strong>{num(snapshot?.afterPage2)}</strong></div>
            <div><span>Linking sites</span><strong>{num(snapshot?.referringDomains)}</strong></div>
            <div><span>Backlinks</span><strong>{num(snapshot?.backlinks)}</strong></div>
          </div>
          <div className="ss-seo-split">
            <div>
              <h3>Closest to the first page</h3>
              <KeywordTable rows={closest} />
            </div>
            <div>
              <h3>Highest-volume searches</h3>
              <KeywordTable rows={(snapshot?.keywords || []).slice(0, 10)} />
            </div>
          </div>
          <div className="ss-seo-split">
            <div>
              <h3>Linking sites</h3>
              <table className="ss-seo-table">
                <thead><tr><th>Site</th><th>Links</th></tr></thead>
                <tbody>
                  {(snapshot?.referringDomainRows || []).slice(0, 8).map((row) => (
                    <tr key={row.domain}>
                      <td>{row.domain}</td>
                      <td>{num(row.backlinks)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div>
              <h3>Anchor text</h3>
              <ul className="ss-seo-anchors">
                {(snapshot?.anchors || []).slice(0, 8).map((row) => (
                  <li key={row.anchor}>
                    <strong>{row.anchor.length > 90 ? `${row.anchor.slice(0, 90)}…` : row.anchor}</strong>
                    <span>{num(row.domains)} sites · {num(row.backlinks)} links</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <button type="button" className="ss-dash-btn-primary" onClick={onOpenReport}>
            Open the full report
          </button>
        </>
      ) : null}

      {view === "keywords" || view === "find" || view === "magic" || view === "keyword-overview" ? (
        <>
          <h2>{view === "magic" ? "Keyword Magic Tool" : "Keyword Overview"}</h2>
          <p className="ss-dash-muted">
            Type a phrase a customer might search. The free login can run 10 keyword searches a day. Results are US Google estimates.
          </p>
          <form className="ss-seo-form" onSubmit={runKeyword}>
            <input
              value={phrase}
              onChange={(event) => setPhrase(event.target.value)}
              placeholder="business cards printing"
              aria-label="Keyword to find"
            />
            <button type="submit" className="ss-dash-btn-primary" disabled={pending}>
              {pending ? "Searching…" : "Find keywords"}
            </button>
          </form>
          {keywordNote ? <p className="ss-dash-muted">{keywordNote}</p> : null}
          {keywordRows.length ? (
            <table className="ss-seo-table">
              <thead><tr><th>Keyword</th><th>Volume</th><th>CPC</th></tr></thead>
              <tbody>
                {keywordRows.map((row) => (
                  <tr key={row.keyword}>
                    <td>{row.keyword}</td>
                    <td>{num(row.volume)}</td>
                    <td>{row.cpc == null ? "—" : `$${row.cpc.toFixed(2)}`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : null}
        </>
      ) : null}

      {view === "compare" || view === "gap" || view === "links-gap" ? (
        <>
          <h2>
            {view === "compare" ? "Compare Domains" : view === "gap" ? "Keyword Gap" : "Backlink Gap"}
          </h2>
          <p className="ss-dash-muted">
            {view === "compare"
              ? "Enter one other website. This compares its Google estimates with your saved report."
              : view === "gap"
                ? "Enter one other website. Missing searches are ones they rank for and you do not."
                : "Enter one other website. This lists sites that link to them and were not found linking to you."}
            {" "}The free login can run 8 competitor lookups a day.
          </p>
          <form
            className="ss-seo-form"
            onSubmit={(event) => {
              event.preventDefault();
              void runLookup(view === "compare" ? "compare" : view === "gap" ? "keyword-gap" : "backlink-gap");
            }}
          >
            <input
              value={competitor}
              onChange={(event) => setCompetitor(event.target.value)}
              placeholder="competitor.com"
              aria-label="Other website"
            />
            <button type="submit" className="ss-dash-btn-primary" disabled={pending}>
              {pending ? "Checking…" : "Compare"}
            </button>
          </form>
        </>
      ) : null}

      {view === "compare" && compare ? (
        <>
          <div className="ss-seo-metrics">
            <div><span>{site} keywords</span><strong>{num(snapshot?.organicKeywords)}</strong></div>
            <div><span>{compare.competitor} keywords</span><strong>{num(compare.organicKeywords)}</strong></div>
            <div><span>{site} visits</span><strong>{num(snapshot?.estimatedTraffic)}</strong></div>
            <div><span>{compare.competitor} visits</span><strong>{num(compare.estimatedTraffic)}</strong></div>
          </div>
          <p className="ss-dash-muted">{compare.note}</p>
          <table className="ss-seo-table">
            <thead><tr><th>Their search</th><th>Pos.</th><th>Volume</th><th>Page</th></tr></thead>
            <tbody>
              {compare.keywords.map((row) => (
                <tr key={row.keyword}>
                  <td>{row.keyword}</td>
                  <td>{row.position ?? "—"}</td>
                  <td>{num(row.volume)}</td>
                  <td>{pathOf(row.url)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : null}

      {view === "gap" && gap ? (
        <>
          <p className="ss-dash-muted">{gap.note}</p>
          <h3>They rank, you do not</h3>
          <table className="ss-seo-table">
            <thead><tr><th>Keyword</th><th>Their position</th><th>Volume</th></tr></thead>
            <tbody>
              {gap.missing.map((row) => (
                <tr key={row.keyword}>
                  <td>{row.keyword}</td>
                  <td>{row.position ?? "—"}</td>
                  <td>{num(row.volume)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3>Both websites rank</h3>
          <table className="ss-seo-table">
            <thead><tr><th>Keyword</th><th>You</th><th>Them</th><th>Volume</th></tr></thead>
            <tbody>
              {gap.shared.map((row) => (
                <tr key={row.keyword}>
                  <td>{row.keyword}</td>
                  <td>{row.yourPosition ?? "—"}</td>
                  <td>{row.theirPosition ?? "—"}</td>
                  <td>{num(row.volume)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : null}

      {view === "links-gap" && linkGap ? (
        <>
          <p className="ss-dash-muted">{linkNote}</p>
          <table className="ss-seo-table">
            <thead><tr><th>Linking site</th><th>Backlinks</th></tr></thead>
            <tbody>
              {linkGap.map((row) => (
                <tr key={row.domain}>
                  <td>{row.domain}</td>
                  <td>{num(row.backlinks)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : null}

      {view === "rankings" || view === "tracking" ? (
        <>
          <h2>{view === "tracking" ? "Position Tracking" : "Organic Rankings"}</h2>
          <p className="ss-dash-muted">
            {view === "tracking"
              ? "These are the positions from the latest check. This free view does not store a daily rank."
              : "Searches this website ranks for, closest to Google’s first page first."}
          </p>
          <KeywordTable rows={closest} />
        </>
      ) : null}

      {view === "pages" ? (
        <>
          <h2>Top Pages</h2>
          <p className="ss-dash-muted">Load the pages Google estimates send the most visits to.</p>
          <button
            type="button"
            className="ss-dash-btn-primary"
            disabled={pending}
            onClick={() => void runLookup("top-pages")}
          >
            {pending ? "Loading…" : "Show top pages"}
          </button>
          {pageNote ? <p className="ss-dash-muted">{pageNote}</p> : null}
          {pages ? (
            <table className="ss-seo-table">
              <thead><tr><th>Page</th><th>Keywords</th><th>Est. visits</th></tr></thead>
              <tbody>
                {pages.map((row) => (
                  <tr key={row.page}>
                    <td>{pathOf(row.page)}</td>
                    <td>{num(row.keywords)}</td>
                    <td>{num(row.traffic)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : null}
        </>
      ) : null}

      {view === "backlinks" ? (
        <>
          <h2>Backlinks</h2>
          <p className="ss-dash-muted">
            {num(snapshot?.backlinks)} inbound links from {num(snapshot?.referringDomains)} websites, from the saved report.
          </p>
          <table className="ss-seo-table">
            <thead><tr><th>Linking site</th><th>Backlinks</th></tr></thead>
            <tbody>
              {(snapshot?.referringDomainRows || []).slice(0, 8).map((row) => (
                <tr key={row.domain}>
                  <td>{row.domain}</td>
                  <td>{num(row.backlinks)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3>Anchor text</h3>
          <ul className="ss-seo-anchors">
            {(snapshot?.anchors || []).slice(0, 8).map((row) => (
              <li key={row.anchor}>
                <strong>{row.anchor.length > 90 ? `${row.anchor.slice(0, 90)}…` : row.anchor}</strong>
                <span>{num(row.domains)} sites · {num(row.backlinks)} links</span>
                {/seo links|dofollow|link building|trust flow/i.test(row.anchor) ? (
                  <em>This anchor looks like a paid-link message.</em>
                ) : null}
              </li>
            ))}
          </ul>
        </>
      ) : null}

      {view === "audit" ? (
        <>
          <h2>Site Audit</h2>
          <p className="ss-dash-muted">
            Score {report.score ?? "—"} from the live page check. {openIssues.length} problems are open on this report.
          </p>
          <ul className="ss-seo-anchors">
            {openIssues.slice(0, 8).map((issue) => (
              <li key={`${issue.id}-${issue.title}`}>
                <strong>{issue.title}</strong>
                <span>{issue.detail}</span>
              </li>
            ))}
          </ul>
          <button type="button" className="ss-dash-btn-primary" onClick={onOpenProblems}>
            Open problems to fix
          </button>
        </>
      ) : null}

      {error ? <p className="ss-dash-error">{error}</p> : null}
    </section>
  );
}

function KeywordTable({
  rows,
}: {
  rows: {
    keyword: string;
    position: number | null;
    volume: number | null;
    url: string;
    liveUrl?: string;
    noindex?: boolean;
  }[];
}) {
  if (!rows.length) {
    return <p className="ss-dash-muted">No ranked searches are saved on this report yet. Open the report and wait for the Google estimates.</p>;
  }
  return (
    <table className="ss-seo-table">
      <thead><tr><th>Keyword</th><th>Pos.</th><th>Volume</th><th>Page</th></tr></thead>
      <tbody>
        {rows.map((row) => {
          const path = pathOf(row.liveUrl || row.url || "");
          return (
            <tr key={row.keyword}>
              <td>
                {row.keyword}
                {path.includes("404") ? <em className="ss-seo-flag is-bad">Ranking page is a 404</em> : null}
                {row.noindex ? <em className="ss-seo-flag is-warn">Page is marked noindex</em> : null}
              </td>
              <td>{row.position ?? "—"}</td>
              <td>{num(row.volume)}</td>
              <td>{path}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
