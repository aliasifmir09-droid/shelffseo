import {
  listCustomerReports,
  saveCustomerReport,
  type CustomerReport,
} from "@/lib/auth/reports";
import { analyzeUrl } from "@/lib/url-test/analyze";
import { fetchPagespeedEvidence } from "@/lib/url-test/pagespeed";

export function isFailedCrawlReport(report: {
  score?: number | null;
  summary?: string;
  issues?: Array<{ id?: string; title?: string; detail?: string }>;
}): boolean {
  const issues = report.issues || [];
  if (issues.some((issue) => issue.id === "crawl-failed")) return true;
  if (
    issues.some(
      (issue) =>
        issue.title === "Page could not be fetched" ||
        /cross-host/i.test(issue.detail || ""),
    )
  ) {
    return true;
  }
  return (
    (report.score ?? 0) === 0 &&
    /could not read|could not be fetched/i.test(report.summary || "")
  );
}

/**
 * A failed fetch is not a finished free report. Rebuild it so a locked
 * account can still open a real scan of the website that was submitted.
 */
export async function refreshFailedSavedReport(
  email: string,
): Promise<CustomerReport | null> {
  const reports = await listCustomerReports(email, 1).catch(() => []);
  const latest = reports[0];
  if (!latest || !isFailedCrawlReport(latest)) return latest ?? null;

  const website = latest.website.startsWith("http")
    ? latest.website
    : `https://${latest.website}`;
  const live = await analyzeUrl(website);
  if (isFailedCrawlReport(live)) return latest;

  const performance = await fetchPagespeedEvidence(website).catch(() => null);
  return saveCustomerReport({
    email,
    website: live.url || website,
    score: live.score,
    mode: live.mode,
    source: live.source || "free-report",
    summary: live.summary,
    issues: live.issues.map((issue) => ({
      id: issue.id,
      severity: issue.severity,
      title: issue.title,
      detail: issue.detail,
      status: issue.severity === "pass" ? "verified" : "open",
    })),
    details: {
      performance,
      nextSteps: live.nextSteps,
      scannedAt: new Date().toISOString(),
    },
  });
}
