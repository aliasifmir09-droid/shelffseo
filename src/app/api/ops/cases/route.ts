import { NextResponse } from "next/server";
import {
  createOpsCaseFromLead,
  ensureSeedCases,
  listOpsCases,
} from "@/lib/ops/cases";
import { readOpsSessionOk, refuseOpsUnauthorized } from "@/lib/ops/auth";
import { refuseCrossSiteWrite } from "@/lib/server/http-guard";

export async function GET() {
  if (!(await readOpsSessionOk())) return refuseOpsUnauthorized();

  try {
    await ensureSeedCases();
    const cases = await listOpsCases(100);
    const openIssues = cases.reduce(
      (sum, c) =>
        sum + c.issues.filter((i) => (i.status || "open") === "open").length,
      0,
    );
    return NextResponse.json({
      ok: true,
      cases,
      stats: {
        total: cases.length,
        detected: cases.filter((c) => c.status === "detected").length,
        inProgress: cases.filter((c) => c.status === "in_progress").length,
        fixed: cases.filter((c) => c.status === "fixed").length,
        verified: cases.filter((c) => c.status === "verified").length,
        openIssues,
      },
    });
  } catch (error) {
    console.error("[ops/cases]", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: "Ops store unavailable.", code: "OPS_DB" },
      { status: 503 },
    );
  }
}

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;
  if (!(await readOpsSessionOk())) return refuseOpsUnauthorized();

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const text = (key: string, max: number) =>
    String(body[key] || "")
      .trim()
      .slice(0, max);
  const email = text("email", 200);
  const website = text("website", 300);
  const name = text("name", 160);
  if (!email && !website && !name) {
    return NextResponse.json(
      { error: "Add a name, email, or website." },
      { status: 400 },
    );
  }

  try {
    const created = await createOpsCaseFromLead({
      name,
      company: text("company", 160),
      email,
      phone: text("phone", 40),
      website,
      cityState: text("cityState", 120),
      service: text("service", 120),
      businessType: text("businessType", 120),
      budget: text("budget", 80),
      timeline: text("timeline", 80),
      message: text("message", 4000),
      intent: "admin",
      path: "admin",
    });
    return NextResponse.json({ ok: true, case: created });
  } catch (error) {
    console.error("[ops/cases]", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: "Could not save that customer." },
      { status: 503 },
    );
  }
}
