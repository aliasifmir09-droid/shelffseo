"use client";

import { useEffect, useState } from "react";
import { WebsiteReport } from "@/components/report/website-report";
import type { ReportSeverity } from "@/lib/url-test/map-scan-issues";
import type { AiFeedSummary } from "@/lib/url-test/ai-feed-summary";
import type { LiveEvidenceReport } from "@/lib/url-test/live-evidence";
import type { PagePreview } from "@/lib/url-test/page-preview";
import { downloadFreeReportCsv } from "@/lib/url-test/download-report-csv";
import { downloadFreeReportPdf } from "@/lib/url-test/download-report-pdf";
import type { PassedCheck } from "@/lib/url-test/report-categories";
import type { CustomerDomainSnapshot } from "@/lib/auth/reports";
import type { CheckedPage } from "@/lib/url-test/site-sample";

export interface ScanIssueItem {
  id: string;
  title: string;
  rankingImpact: string;
  freeSummary: string;
  aiFixPreview: string;
  unlockedFixText: string;
  unlockedDevNote: string;
  isResolved?: boolean;
  severity?: ReportSeverity;
}

interface ScanResultsPanelProps {
  url: string;
  score: number;
  isSampleMode?: boolean;
  onRescanClick?: () => void;
  issues: ScanIssueItem[];
  passedChecks?: PassedCheck[];
  aiFeed?: AiFeedSummary | null;
  liveEvidence?: LiveEvidenceReport | null;
  pagePreview?: PagePreview | null;
  compareUrl?: string | null;
  reportId?: string;
  pagesChecked?: number | null;
  linksChecked?: number | null;
  sitemapPages?: number | null;
  checkedPages?: CheckedPage[];
}

function hostOf(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export function ScanResultsPanel({
  url,
  score,
  isSampleMode = true,
  issues,
  passedChecks = [],
  aiFeed = null,
  liveEvidence = null,
  pagePreview = null,
  reportId = "",
  pagesChecked = null,
  linksChecked = null,
  sitemapPages = null,
  checkedPages = [],
}: ScanResultsPanelProps) {
  const [snapshot, setSnapshot] = useState<CustomerDomainSnapshot | null>(null);
  const [pending, setPending] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const query = reportId ? `?reportId=${encodeURIComponent(reportId)}` : "";
    fetch(`/api/account/domain-snapshot${query}`, { cache: "no-store" })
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
  }, [url, reportId]);

  const phoneSpeed =
    liveEvidence?.performance.mode === "live"
      ? liveEvidence.performance.performanceScore
      : null;

  return (
    <div id="shelfseo-full-report">
      <WebsiteReport
        host={hostOf(url)}
        checkedLabel={isSampleMode ? "Sample check" : "Live check"}
        summary="The site score comes from the live page check. Google figures are estimates."
        score={score}
        phoneSpeed={phoneSpeed}
        pagesChecked={pagesChecked}
        linksChecked={linksChecked}
        sitemapPages={sitemapPages}
        checkedPages={checkedPages}
        pagePreview={
          pagePreview
            ? {
                title: pagePreview.title,
                description: pagePreview.description,
                displayUrl: pagePreview.displayUrl,
              }
            : null
        }
        problems={issues.map((issue) => ({
          id: issue.id,
          title: issue.title,
          detail: issue.freeSummary,
          serious: issue.severity === "error",
        }))}
        passed={passedChecks.map((item) => item.title)}
        snapshot={snapshot}
        snapshotPending={pending}
        snapshotError={error}
        onDownloadPdf={() =>
          downloadFreeReportPdf({
            url,
            score,
            isSampleMode,
            issues,
            passedChecks,
            aiFeed,
            liveEvidence,
            pagePreview,
            snapshot,
          })
        }
        onDownloadCsv={() =>
          downloadFreeReportCsv({
            url,
            score,
            isSampleMode,
            issues,
            aiFeed,
            liveEvidence,
            pagePreview,
          })
        }
      />
    </div>
  );
}
