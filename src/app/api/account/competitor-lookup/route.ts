import { NextResponse } from "next/server";
import { CUSTOMER_COMPETITOR_LOOKUPS_PER_DAY } from "@/lib/account/report-cap";
import {
  backlinkGap,
  compareDomains,
  hostKey,
  keywordGap,
  topPages,
} from "@/lib/account/seo-lookup";
import { readCustomerSession } from "@/lib/auth/customer";
import { canOpenCustomerReport, hasFullPackageAccess } from "@/lib/auth/package-access";
import { getCustomerReport, listCustomerReports } from "@/lib/auth/reports";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";

const KINDS = new Set(["compare", "keyword-gap", "backlink-gap", "top-pages"]);

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const session = await readCustomerSession().catch(() => null);
  if (!session?.email) {
    return NextResponse.json(
      { error: "Log in to compare websites.", code: "UNAUTHORIZED" },
      { status: 401 },
    );
  }

  const company = hasFullPackageAccess(session.email);
  const ip = clientIp(request);
  if (
    !(await checkRateLimit(
      `competitor-lookup:${session.email}`,
      company ? 80 : CUSTOMER_COMPETITOR_LOOKUPS_PER_DAY,
      24 * 60 * 60 * 1000,
    )) ||
    !(await checkRateLimit(`competitor-lookup-ip:${ip}`, company ? 120 : 16, 24 * 60 * 60 * 1000))
  ) {
    return NextResponse.json(
      { error: "This login has used its competitor lookups for today." },
      { status: 429 },
    );
  }

  let kind = "";
  let competitorRaw = "";
  let reportId = "";
  try {
    const body = (await request.json()) as {
      kind?: string;
      competitor?: string;
      reportId?: string;
    };
    kind = String(body.kind || "");
    competitorRaw = String(body.competitor || "");
    reportId = String(body.reportId || "");
  } catch {
    kind = "";
  }
  if (!KINDS.has(kind)) {
    return NextResponse.json({ error: "Unknown lookup." }, { status: 400 });
  }

  const report = reportId
    ? await getCustomerReport(reportId)
    : (await listCustomerReports(session.email, 1))[0] || null;
  if (!report || !canOpenCustomerReport(session.email, report.email)) {
    return NextResponse.json({ error: "Save a report for this website first." }, { status: 404 });
  }

  const site = hostKey(report.hostname || report.website);
  const competitor = hostKey(competitorRaw);
  if (kind !== "top-pages") {
    if (!competitor || !competitor.includes(".")) {
      return NextResponse.json({ error: "Enter the other website." }, { status: 400 });
    }
    if (competitor === site) {
      return NextResponse.json({ error: "Enter a different website." }, { status: 400 });
    }
  }

  try {
    const result =
      kind === "compare"
        ? await compareDomains(site, competitor)
        : kind === "keyword-gap"
          ? await keywordGap(site, competitor)
          : kind === "backlink-gap"
            ? await backlinkGap(site, competitor)
            : await topPages(site);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 503 });
    }
    return NextResponse.json(result);
  } catch (error) {
    console.error("[account/competitor-lookup]", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "The lookup could not finish." }, { status: 502 });
  }
}
