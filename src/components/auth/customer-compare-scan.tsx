"use client";

import { useState } from "react";
import { CustomerCompareResult } from "@/components/auth/customer-compare-result";
import type { CustomerCompareScan, CustomerReport } from "@/lib/auth/reports";

export function CustomerCompareScan({
  report,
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
    <section className="ss-dash-panel" aria-label="Compare another website">
      <p className="ss-dash-crumb">Other site</p>
      <h2>See how another website compares</h2>
      <p className="ss-dash-muted">
        Your free report covers {report.hostname || report.website}. Enter a competitor or
        another public site. ShelfSEO checks that homepage and shows where each site is
        ahead. Page scores and page problems stay free. This is not a Google ranking.
        Contact ShelfSEO for the solution. Payment is not taken online.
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
          {pending ? "Scanning…" : "Compare this site"}
        </button>
      </form>
      {error ? <p className="ss-dash-error">{error}</p> : null}
      {result ? (
        <CustomerCompareResult
          yourHost={report.hostname || report.website}
          yourScore={report.details.pageScore ?? report.score}
          yourIssues={report.issues}
          yourPhoneSpeed={
            report.details.performance?.mode === "live"
              ? report.details.performance.performanceScore
              : null
          }
          compare={result}
          showContact={false}
        />
      ) : null}
    </section>
  );
}
