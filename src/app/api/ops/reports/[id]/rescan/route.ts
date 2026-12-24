import { NextResponse } from "next/server";
import {
  getCustomerReport,
  updateCustomerReportFix,
} from "@/lib/auth/reports";
import { readOpsSessionOk, refuseOpsUnauthorized } from "@/lib/ops/auth";
import type { OpsIssue } from "@/lib/ops/types";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";
import { analyzeUrlLive } from "@/lib/url-test/live-onpage";

type Ctx = { params: Promise<{ id: string }> };

export async function POST(request: Request, ctx: Ctx) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;
  if (!(await readOpsSessionOk())) return refuseOpsUnauthorized();

  const ip = clientIp(request);
  if (!checkRateLimit(`ops-report-scan:${ip}`, 20, 15 * 60 * 1000)) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  const { id } = await ctx.params;
  const current = await getCustomerReport(id);
  if (!current) {
    return NextResponse.json({ error: "Report not found" }, { status: 404 });
  }
  if (!current.website.trim()) {
    return NextResponse.json({ error: "Report has no website" }, { status: 400 });
  }

  const live = await analyzeUrlLive(current.website);
  const openIds = new Set(
    live.issues
      .filter((issue) => issue.severity !== "pass")
      .map((issue) => issue.id),
  );
  const previous = new Map(current.issues.map((issue) => [issue.id, issue]));
  const issues: OpsIssue[] = live.issues.map((issue) => {
    const before = previous.get(issue.id);
    if (issue.severity === "pass") {
      return {
        id: issue.id,
        severity: issue.severity,
        title: issue.title,
        detail: issue.detail,
        status: "verified",
      };
    }
    return {
      id: issue.id,
      severity: issue.severity,
      title: issue.title,
      detail: issue.detail,
      status: before?.status === "fixed" ? "fixed" : before?.status || "open",
    };
  });

  for (const issue of current.issues) {
    if (issue.severity === "pass") continue;
    if (!openIds.has(issue.id) && !issues.some((row) => row.id === issue.id)) {
      issues.push({
        ...issue,
        status: "verified",
        detail: `${issue.detail} Rescan no longer finds this issue.`,
      });
    }
  }

  const stillOpen = issues.some(
    (issue) =>
      issue.severity !== "pass" &&
      issue.status !== "fixed" &&
      issue.status !== "verified",
  );

  const updated = await updateCustomerReportFix(id, {
    score: live.score,
    summary: live.summary,
    issues,
    details: {
      scannedAt: new Date().toISOString(),
      fixStatus: stillOpen ? current.details.fixStatus || "in_progress" : "verified",
    },
  });

  return NextResponse.json({ ok: true, report: updated });
}
