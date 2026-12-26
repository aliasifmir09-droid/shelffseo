import { NextResponse } from "next/server";
import { readCustomerSession } from "@/lib/auth/customer";
import { canOpenCustomerReport, hasFullPackageAccess } from "@/lib/auth/package-access";
import {
  getCustomerReport,
  updateCustomerReportFix,
  type CustomerCompareScan,
} from "@/lib/auth/reports";
import type { OpsIssue } from "@/lib/ops/types";
import { safeSameHostFetch } from "@/lib/server/safe-origin-fetch";
import { checkRateLimit } from "@/lib/server/rate-limit";
import { refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { analyzeUrlLive, PAGE_CHECK_VERSION } from "@/lib/url-test/live-onpage";
import { pageHasStructuredData, resolveScanUrl } from "@/lib/url-test/resolve-scan-url";
import { fetchPagespeedEvidence } from "@/lib/url-test/pagespeed";

function schemaIssue(issue: { id?: string; title?: string }) {
  const title = (issue.title || "").toLowerCase();
  return (
    issue.id === "no-schema" ||
    title.includes("structured data") ||
    title.includes("json-ld") ||
    title.includes("business details")
  );
}

function mergePageIssues(
  previous: OpsIssue[],
  next: { id: string; severity: string; title: string; detail: string }[],
): OpsIssue[] {
  const earlier = new Map(previous.map((issue) => [issue.id, issue]));
  const mapped = next.map((issue) => {
    const old = earlier.get(issue.id);
    return {
      id: issue.id,
      severity: issue.severity,
      title: issue.title,
      detail: issue.detail,
      status: old?.status || (issue.severity === "pass" ? "verified" : "open"),
    } satisfies OpsIssue;
  });
  const ids = new Set(mapped.map((issue) => issue.id));
  const speedIssues = previous.filter(
    (issue) => issue.id.startsWith("cwv-") && !ids.has(issue.id),
  );
  return [...mapped, ...speedIssues];
}

async function measuredPhoneSpeed(url: string): Promise<number | null> {
  const performance = await fetchPagespeedEvidence(url).catch(() => null);
  if (performance?.mode === "live" && typeof performance.performanceScore === "number") {
    return performance.performanceScore;
  }
  return null;
}

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const session = await readCustomerSession().catch(() => null);
  if (!session?.email) {
    return NextResponse.json(
      { error: "Log in to see the result for your website.", code: "UNAUTHORIZED" },
      { status: 401 },
    );
  }

  let reportId = "";
  try {
    const body = (await request.json()) as { reportId?: string };
    reportId = String(body.reportId || "");
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const report = reportId ? await getCustomerReport(reportId) : null;
  if (!report || !canOpenCustomerReport(session.email, report.email)) {
    return NextResponse.json(
      { error: "Save a free report for this website first." },
      { status: 404 },
    );
  }

  const staleNextSteps = (report.details.nextSteps || []).some((step) =>
    /indexability|implement the fixes/i.test(step),
  );
  const needsPageCheck =
    report.details.pageCheckVersion !== PAGE_CHECK_VERSION || staleNextSteps;
  const needsCompareCheck =
    Boolean(report.details.compareScan) &&
    report.details.compareScan?.pageCheckVersion !== PAGE_CHECK_VERSION;
  const needsSchemaCheck = !needsPageCheck && report.issues.some(schemaIssue);
  const needsSpeed = report.details.performance?.mode !== "live";
  if (!needsPageCheck && !needsCompareCheck && !needsSchemaCheck && !needsSpeed) {
    return NextResponse.json({ ok: true, report, changed: false });
  }

  if (!await checkRateLimit(`refresh-result:${session.email}`, hasFullPackageAccess(session.email) ? 80 : 12, 60 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many result checks. Try again later." },
      { status: 429 },
    );
  }

  const website = report.website || `https://${report.hostname}`;
  const scanUrl = await resolveScanUrl(
    website.startsWith("http") ? website : `https://${website}`,
  );

  let issues = report.issues;
  let pageCheckedAt = report.details.pageCheckedAt;
  let pageScore = report.details.pageScore;
  let pageCheckVersion = report.details.pageCheckVersion;
  let score = report.score;
  let summary = report.summary;
  let nextSteps = report.details.nextSteps;
  let compareScan = report.details.compareScan;
  let pagesChecked = report.details.pagesChecked;
  let linksChecked = report.details.linksChecked;
  let sitemapPages = report.details.sitemapPages;
  let checkedPages = report.details.checkedPages;
  let pagePreview = report.details.pagePreview;

  if (needsPageCheck) {
    try {
      const live = await analyzeUrlLive(scanUrl);
      if (!live.issues.some((issue) => issue.id === "crawl-failed")) {
        issues = mergePageIssues(report.issues, live.issues);
        pageScore = live.score;
        pageCheckVersion = PAGE_CHECK_VERSION;
        pageCheckedAt = new Date().toISOString();
        score = live.score;
        summary = live.summary || summary;
        nextSteps = live.nextSteps;
        pagesChecked = live.pagesChecked;
        linksChecked = live.linksChecked;
        sitemapPages = live.sitemapPages;
        checkedPages = live.checkedPages;
        pagePreview = live.pagePreview
          ? {
              title: live.pagePreview.title,
              description: live.pagePreview.description,
              displayUrl: live.pagePreview.displayUrl,
            }
          : pagePreview;
      }
    } catch {
      // Keep the saved finding if the live page cannot be read.
    }
  } else if (needsSchemaCheck) {
    try {
      const page = await safeSameHostFetch({
        pageUrl: scanUrl,
        method: "GET",
        maxBytes: 400_000,
      });
      pageCheckedAt = new Date().toISOString();
      if (page.bodyText && pageHasStructuredData(page.bodyText)) {
        issues = issues.filter((issue) => !schemaIssue(issue));
        if (!issues.some((issue) => issue.severity !== "pass")) {
          issues = [
            ...issues,
            {
              id: "live-ok",
              severity: "pass",
              title: "The page has the basic details Google looks for",
              detail: "The live page includes a title and business details Google can read.",
              status: "verified",
            },
          ];
        }
      }
    } catch {
      // Keep the saved finding if the live page cannot be read.
    }
  }

  let performance = report.details.performance;
  if (needsSpeed) {
    performance = await fetchPagespeedEvidence(scanUrl).catch(() => performance);
  }

  if (needsCompareCheck && compareScan) {
    try {
      const live = await analyzeUrlLive(compareScan.website);
      if (!live.issues.some((issue) => issue.id === "crawl-failed")) {
        const openIssues = live.issues.filter((issue) => issue.severity !== "pass");
        const phoneSpeed =
          (await measuredPhoneSpeed(compareScan.website)) ?? compareScan.phoneSpeed ?? null;
        const nextCompare: CustomerCompareScan = {
          website: live.url || compareScan.website,
          hostname: live.hostname || compareScan.hostname,
          score: live.score,
          summary: live.summary,
          openIssues: openIssues.length,
          issues: live.issues.map((issue) => ({
            id: issue.id,
            title: issue.title,
            severity: issue.severity,
            detail: issue.detail,
          })),
          scannedAt: new Date().toISOString(),
          phoneSpeed,
          pageCheckVersion: PAGE_CHECK_VERSION,
        };
        compareScan = nextCompare;
      }
    } catch {
      // Keep the saved comparison if the other homepage cannot be read.
    }
  }

  const updated = await updateCustomerReportFix(report.id, {
    score,
    summary,
    issues,
    details: {
      performance,
      pageCheckedAt,
      pageScore,
      pageCheckVersion,
      nextSteps,
      pagesChecked,
      linksChecked,
      sitemapPages,
      checkedPages,
      pagePreview,
      ...(compareScan ? { compareScan } : {}),
    },
  });

  return NextResponse.json({
    ok: true,
    report: updated || report,
    changed: true,
  });
}
