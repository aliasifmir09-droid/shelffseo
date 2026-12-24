import { NextResponse } from "next/server";
import { readCustomerSession } from "@/lib/auth/customer";
import { getCustomerReport, updateCustomerReportFix } from "@/lib/auth/reports";
import { safeSameHostFetch } from "@/lib/server/safe-origin-fetch";
import { checkRateLimit } from "@/lib/server/rate-limit";
import { refuseCrossSiteWrite } from "@/lib/server/http-guard";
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
  if (!report || report.email !== session.email) {
    return NextResponse.json(
      { error: "Save a free report for this website first." },
      { status: 404 },
    );
  }

  const needsSchemaCheck = report.issues.some(schemaIssue);
  const needsSpeed = report.details.performance?.mode !== "live";
  if (!needsSchemaCheck && !needsSpeed) {
    return NextResponse.json({ ok: true, report, changed: false });
  }

  if (!checkRateLimit(`refresh-result:${session.email}`, 12, 60 * 60 * 1000)) {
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
  if (needsSchemaCheck) {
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

  const updated = await updateCustomerReportFix(report.id, {
    issues,
    details: {
      performance,
      pageCheckedAt,
    },
  });

  return NextResponse.json({
    ok: true,
    report: updated || report,
    changed: true,
  });
}
