import { NextResponse } from "next/server";
import { ensureSeedCases, listOpsCases } from "@/lib/ops/cases";
import { readOpsSessionOk, refuseOpsUnauthorized } from "@/lib/ops/auth";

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
