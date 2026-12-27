"use client";

import { useEffect, useRef, useState } from "react";
import { WebsiteReport } from "@/components/report/website-report";
import {
  byFixPriority,
  fixAction,
  issueBucket,
  passedChecks,
  plainIssue,
} from "@/lib/account/result-problems";
import { CUSTOMER_REPORT_CAP_NOTE } from "@/lib/account/report-cap";
import { DOMAIN_SNAPSHOT_VERSION } from "@/lib/account/snapshot-version";
import type { CustomerDomainSnapshot, CustomerReport } from "@/lib/auth/reports";

export function CustomerResultBoard({
  report,
  onReport,
  showCap = true,
}: {
  report: CustomerReport;
  onReport?: (report: CustomerReport) => void;
  showCap?: boolean;
}) {
  const [current, setCurrent] = useState(report);
  const [snapshot, setSnapshot] = useState<CustomerDomainSnapshot | null>(
    report.details.domainSnapshot || null,
  );
  const [pending, setPending] = useState(
    report.details.domainSnapshot?.version !== DOMAIN_SNAPSHOT_VERSION,
  );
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
      .catch(() => null);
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

  const problems = byFixPriority(
    current.issues.filter((issue) => issueBucket(issue.severity) !== "pass"),
  ).map((issue) => {
    const plain = plainIssue(issue);
    return {
      id: issue.id || issue.title,
      title: plain.title,
      detail: plain.detail,
      serious: issueBucket(issue.severity) === "error",
      fix: fixAction(issue),
    };
  });
  const perf = current.details.performance;
  const scannedAt = current.details.scannedAt || current.createdAt;

  return (
    <WebsiteReport
      host={current.hostname || current.website}
      checkedLabel={`Checked ${new Date(scannedAt).toLocaleDateString()}`}
      summary={current.summary}
      score={current.details.pageScore ?? current.score}
      phoneSpeed={
        perf?.mode === "live" && perf.performanceScore != null ? perf.performanceScore : null
      }
      pagesChecked={current.details.pagesChecked}
      linksChecked={current.details.linksChecked}
      sitemapPages={current.details.sitemapPages}
      checkedPages={current.details.checkedPages}
      pagePreview={current.details.pagePreview}
      problems={problems}
      passed={passedChecks(current.issues).map((issue) => plainIssue(issue).title)}
      snapshot={snapshot}
      snapshotPending={pending}
      snapshotError={error}
      capNote={showCap ? CUSTOMER_REPORT_CAP_NOTE : undefined}
    />
  );
}
