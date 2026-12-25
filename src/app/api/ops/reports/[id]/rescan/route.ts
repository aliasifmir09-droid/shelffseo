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
  if (!await checkRateLimit(`ops-report-scan:${ip}`, 20, 15 * 60 * 1000)) {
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
  if (live.issues.some((issue) => issue.id === "crawl-failed")) {
    return NextResponse.json(
      {
        error:
          live.issues.find((issue) => issue.id === "crawl-failed")?.detail ||
          "The website could not be fetched.",
      },
      { status: 422 },
    );
  }

  const liveChecks = new Set([
    "http-status",
    "broken",
    "no-title",
    "title-length",
    "no-description",
    "description-length",
    "no-h1",
    "dup-h1",
    "noindex",
    "no-canonical",
    "no-schema",
    "thin-content",
    "live-ok",
  ]);
  const alias: Record<string, string> = { broken: "http-status" };
  const canonical = (id: string) => alias[id] || id;

  const openIds = new Set(
    live.issues
      .filter((issue) => issue.severity !== "pass")
      .map((issue) => issue.id),
  );
  const previous = new Map(
    current.issues.map((issue) => [canonical(issue.id), issue]),
  );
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
    const id = canonical(issue.id);
    if (openIds.has(id) || issues.some((row) => row.id === id)) continue;
    if (liveChecks.has(issue.id) || liveChecks.has(id)) {
      issues.push({
        ...issue,
        id,
        status: "verified",
        detail: `${issue.detail} Rescan no longer finds this issue.`,
      });
      continue;
    }
    issues.push({
      ...issue,
      detail: issue.detail.includes("This rescan did not recheck this item.")
        ? issue.detail
        : `${issue.detail} This rescan did not recheck this item.`,
    });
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
