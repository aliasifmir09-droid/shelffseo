import { NextResponse } from "next/server";
import { isValidEmail } from "@/lib/auth/customer";
import {
  getCustomerReport,
  updateCustomerReportFix,
  type CustomerReportDetails,
} from "@/lib/auth/reports";
import { readOpsSessionOk, refuseOpsUnauthorized } from "@/lib/ops/auth";
import type { OpsIssue } from "@/lib/ops/types";
import { refuseCrossSiteWrite } from "@/lib/server/http-guard";

type Ctx = { params: Promise<{ id: string }> };

const ISSUE_STATUSES = new Set(["open", "in_progress", "fixed", "verified"]);
const FIX_STATUSES = new Set(["detected", "in_progress", "fixed", "verified"]);

export async function PATCH(request: Request, ctx: Ctx) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;
  if (!(await readOpsSessionOk())) return refuseOpsUnauthorized();

  const { id } = await ctx.params;
  const current = await getCustomerReport(id);
  if (!current) {
    return NextResponse.json({ error: "Report not found" }, { status: 404 });
  }

  let body: {
    issues?: OpsIssue[];
    fixNotes?: string;
    fixStatus?: CustomerReportDetails["fixStatus"];
    email?: string;
    website?: string;
    summary?: string;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const issues = Array.isArray(body.issues)
    ? body.issues
        .filter((issue) => issue && typeof issue.id === "string")
        .map((issue) => ({
          id: issue.id,
          severity: String(issue.severity || "medium"),
          title: String(issue.title || issue.id),
          detail: String(issue.detail || ""),
          status: ISSUE_STATUSES.has(String(issue.status))
            ? issue.status
            : "open",
        }))
    : undefined;

  if (body.fixStatus && !FIX_STATUSES.has(body.fixStatus)) {
    return NextResponse.json({ error: "Invalid fix status" }, { status: 400 });
  }
  if (typeof body.email === "string" && body.email.trim() && !isValidEmail(body.email)) {
    return NextResponse.json({ error: "Enter a valid customer email." }, { status: 400 });
  }

  const updated = await updateCustomerReportFix(id, {
    issues,
    email: typeof body.email === "string" ? body.email : undefined,
    website: typeof body.website === "string" ? body.website : undefined,
    summary:
      typeof body.summary === "string" ? body.summary.slice(0, 500) : undefined,
    details: {
      fixNotes:
        typeof body.fixNotes === "string"
          ? body.fixNotes.slice(0, 4000)
          : current.details.fixNotes,
      fixStatus: body.fixStatus ?? current.details.fixStatus ?? "detected",
    },
  });

  return NextResponse.json({ ok: true, report: updated });
}
