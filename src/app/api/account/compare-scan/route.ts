import { NextResponse } from "next/server";
import { readCustomerSession } from "@/lib/auth/customer";
import { canOpenCustomerReport, hasFullPackageAccess } from "@/lib/auth/package-access";
import {
  getCustomerReport,
  listCustomerReports,
  updateCustomerReportFix,
  type CustomerCompareScan,
} from "@/lib/auth/reports";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";
import { normalizeWebsite } from "@/lib/tools/subscription";
import { analyzeUrlLive, PAGE_CHECK_VERSION } from "@/lib/url-test/live-onpage";
import { fetchPagespeedEvidence } from "@/lib/url-test/pagespeed";

function hostKey(raw: string) {
  try {
    return new URL(raw.startsWith("http") ? raw : `https://${raw}`)
      .hostname.replace(/^www\./, "")
      .toLowerCase();
  } catch {
    return raw.replace(/^www\./, "").toLowerCase();
  }
}

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const session = await readCustomerSession().catch(() => null);
  if (!session?.email) {
    return NextResponse.json(
      { error: "Log in to scan another website.", code: "UNAUTHORIZED", loginPath: "/login?next=/account" },
      { status: 401 },
    );
  }

  const ip = clientIp(request);
  const company = hasFullPackageAccess(session.email);
  if (
    !await checkRateLimit(`compare-scan:${session.email}`, company ? 40 : 4, 60 * 60 * 1000) ||
    !await checkRateLimit(`compare-scan-ip:${ip}`, company ? 60 : 8, 60 * 60 * 1000)
  ) {
    return NextResponse.json(
      { error: "Too many other-site scans. Try again in an hour." },
      { status: 429 },
    );
  }

  let websiteRaw = "";
  let reportId = "";
  try {
    const body = (await request.json()) as { website?: string; reportId?: string };
    websiteRaw = String(body.website || "");
    reportId = String(body.reportId || "");
  } catch {
    websiteRaw = "";
  }

  const website = normalizeWebsite(websiteRaw);
  if (!website) {
    return NextResponse.json(
      { error: "Enter a public website, such as https://competitor.com." },
      { status: 400 },
    );
  }

  const reports = await listCustomerReports(session.email, 8);
  const report = reportId
    ? reports.find((item) => item.id === reportId) || (await getCustomerReport(reportId))
    : reports[0];
  if (!report || !canOpenCustomerReport(session.email, report.email)) {
    return NextResponse.json(
      { error: "Save your free report first, then scan another website." },
      { status: 400 },
    );
  }

  if (hostKey(website) === hostKey(report.hostname || report.website)) {
    return NextResponse.json(
      { error: "Enter a different website from the one on your report." },
      { status: 400 },
    );
  }

  const live = await analyzeUrlLive(website);
  if (live.issues.some((issue) => issue.id === "crawl-failed")) {
    return NextResponse.json(
      {
        error: live.issues[0]?.detail || "That website could not be scanned.",
        code: "CRAWL_FAILED",
      },
      { status: 422 },
    );
  }

  const openIssues = live.issues.filter((issue) => issue.severity !== "pass");
  const performance = await fetchPagespeedEvidence(live.url || website).catch(() => null);
  const phoneSpeed =
    performance?.mode === "live" && typeof performance.performanceScore === "number"
      ? performance.performanceScore
      : null;
  const compareScan: CustomerCompareScan = {
    website: live.url || website,
    hostname: live.hostname || hostKey(website),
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

  await updateCustomerReportFix(report.id, {
    details: { compareScan },
  });

  return NextResponse.json({
    ok: true,
    reportId: report.id,
    yourScore: report.details.pageScore ?? report.score,
    yourHost: report.hostname || hostKey(report.website),
    compareScan,
  });
}
