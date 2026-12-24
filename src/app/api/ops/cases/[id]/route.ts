import { NextResponse } from "next/server";
import { getOpsCase, updateOpsCase } from "@/lib/ops/cases";
import { OPS_STATUSES, type OpsIssue, type OpsStatus } from "@/lib/ops/types";
import { readOpsSessionOk, refuseOpsUnauthorized } from "@/lib/ops/auth";
import { refuseCrossSiteWrite } from "@/lib/server/http-guard";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_request: Request, ctx: Ctx) {
  if (!(await readOpsSessionOk())) return refuseOpsUnauthorized();
  const { id } = await ctx.params;
  const item = await getOpsCase(id);
  if (!item) {
    return NextResponse.json({ error: "Case not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true, case: item });
}

export async function PATCH(request: Request, ctx: Ctx) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;
  if (!(await readOpsSessionOk())) return refuseOpsUnauthorized();

  const { id } = await ctx.params;
  let body: {
    status?: string;
    priority?: string;
    notes?: string;
    issues?: OpsIssue[];
    name?: string;
    company?: string;
    email?: string;
    phone?: string;
    website?: string;
    cityState?: string;
    service?: string;
    businessType?: string;
    budget?: string;
    timeline?: string;
    message?: string;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (
    body.status &&
    !OPS_STATUSES.includes(body.status as OpsStatus)
  ) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const priorities = ["low", "normal", "high", "urgent"] as const;
  if (
    body.priority &&
    !priorities.includes(body.priority as (typeof priorities)[number])
  ) {
    return NextResponse.json({ error: "Invalid priority" }, { status: 400 });
  }

  const text = (value: unknown, max: number) =>
    typeof value === "string" ? value.trim().slice(0, max) : undefined;

  const updated = await updateOpsCase(id, {
    status: body.status as OpsStatus | undefined,
    priority: body.priority as
      | "low"
      | "normal"
      | "high"
      | "urgent"
      | undefined,
    notes: typeof body.notes === "string" ? body.notes.slice(0, 4000) : undefined,
    issues: Array.isArray(body.issues) ? body.issues : undefined,
    name: text(body.name, 160),
    company: text(body.company, 160),
    email: text(body.email, 200),
    phone: text(body.phone, 40),
    website: text(body.website, 300),
    cityState: text(body.cityState, 120),
    service: text(body.service, 120),
    businessType: text(body.businessType, 120),
    budget: text(body.budget, 80),
    timeline: text(body.timeline, 80),
    message: text(body.message, 4000),
  });

  if (!updated) {
    return NextResponse.json({ error: "Case not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true, case: updated });
}
