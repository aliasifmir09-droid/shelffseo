import { NextResponse } from "next/server";
import { readCustomerSession } from "@/lib/auth/customer";
import { canOpenCustomerReport, hasFullPackageAccess } from "@/lib/auth/package-access";
import { loadDomainSnapshot, snapshotIsFresh } from "@/lib/account/domain-snapshot";
import {
  getCustomerReport,
  listCustomerReports,
  updateCustomerReportFix,
} from "@/lib/auth/reports";
import { checkRateLimit } from "@/lib/server/rate-limit";

export async function GET(request: Request) {
  const session = await readCustomerSession().catch(() => null);
  if (!session?.email) {
    return NextResponse.json(
      { error: "Log in to see the search result for your website.", code: "UNAUTHORIZED" },
      { status: 401 },
    );
  }

  const reportId = new URL(request.url).searchParams.get("reportId") || "";
  const report = reportId
    ? await getCustomerReport(reportId)
    : (await listCustomerReports(session.email, 1))[0] || null;
  if (!report || !canOpenCustomerReport(session.email, report.email)) {
    return NextResponse.json(
      { error: "Save a free report for this website first." },
      { status: 404 },
    );
  }

  const cached = report.details.domainSnapshot;
  if (snapshotIsFresh(cached, report.hostname || report.website) && cached) {
    return NextResponse.json({ ok: true, snapshot: cached, cached: true });
  }

  if (!await checkRateLimit(`domain-snapshot:${session.email}`, hasFullPackageAccess(session.email) ? 80 : 20, 60 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many search lookups. Try again later." },
      { status: 429 },
    );
  }

  try {
    const snapshot = await loadDomainSnapshot(report.website || report.hostname);
    await updateCustomerReportFix(report.id, {
      details: { domainSnapshot: snapshot },
    }).catch(() => null);
    return NextResponse.json({ ok: true, snapshot, cached: false });
  } catch (error) {
    console.error(
      "[account/domain-snapshot]",
      error instanceof Error ? error.message : error,
    );
    return NextResponse.json(
      { error: "The search result could not be read right now." },
      { status: 503 },
    );
  }
}
