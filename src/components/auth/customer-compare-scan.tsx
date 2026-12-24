"use client";

import Link from "next/link";
import { useState } from "react";
import type { CustomerCompareScan, CustomerReport } from "@/lib/auth/reports";

export function CustomerCompareScan({
  report,
  toolsUnlocked,
  onScanned,
}: {
  report: CustomerReport;
  toolsUnlocked: boolean;
  onScanned: (compareScan: CustomerCompareScan) => void;
}) {
  const saved = report.details.compareScan;
  const [website, setWebsite] = useState(saved?.hostname || "");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<CustomerCompareScan | null>(saved || null);

  async function scanOtherSite(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const res = await fetch("/api/account/compare-scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ website, reportId: report.id }),
      });
      const data = (await res.json().catch(() => null)) as {
        error?: string;
        compareScan?: CustomerCompareScan;
      } | null;
      if (!res.ok || !data?.compareScan) {
        throw new Error(data?.error || "Could not scan that website.");
      }
      setResult(data.compareScan);
      onScanned(data.compareScan);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not scan that website.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="ss-dash-panel" aria-label="Scan another website">
      <p className="ss-dash-crumb">Other site</p>
      <h2>Scan another website</h2>
      <p className="ss-dash-muted">
        Your free report covers {report.hostname || report.website}. Enter a competitor or
        another public site and ShelfSEO scans that homepage too. Scores and page issues
        stay free. Keyword volume, ranking keywords, and the keyword gap stay locked until
        payment is confirmed.
      </p>
      <form className="ss-dash-compare-form" onSubmit={(event) => void scanOtherSite(event)}>
        <input
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
          placeholder="competitor.com"
          aria-label="Other website to scan"
          autoComplete="off"
        />
        <button type="submit" disabled={pending || !website.trim()}>
          {pending ? "Scanning…" : "Scan other site"}
        </button>
      </form>
      {error ? <p className="ss-dash-error">{error}</p> : null}
      {result ? (
        <div className="ss-dash-compare-result">
          <div>
            <p className="ss-dash-crumb">Your site</p>
            <strong>{report.hostname || report.website}</strong>
            <p>{report.score == null ? "—" : report.score}/100</p>
          </div>
          <div>
            <p className="ss-dash-crumb">Other site</p>
            <strong>{result.hostname}</strong>
            <p>{result.score}/100</p>
            <p className="ss-dash-muted">
              {result.openIssues} open issue{result.openIssues === 1 ? "" : "s"}
            </p>
          </div>
          <ul className="ss-dash-issue-rows">
            {result.issues.map((issue) => (
              <li key={`${issue.title}-${issue.severity}`}>
                <span className="ss-dash-sev is-mid">{issue.severity}</span>
                <div>
                  <strong>{issue.title}</strong>
                  <p>{issue.detail}</p>
                </div>
              </li>
            ))}
          </ul>
          {!toolsUnlocked ? (
            <p className="ss-dash-muted">
              Want keyword volume and ranking keywords for these sites?{" "}
              <Link href="/tools/subscribe">Pay to unlock more</Link>.
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
