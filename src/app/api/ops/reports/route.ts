import { NextResponse } from "next/server";
import { listAllCustomerReports } from "@/lib/auth/reports";
import { readOpsSessionOk, refuseOpsUnauthorized } from "@/lib/ops/auth";

export async function GET() {
  if (!(await readOpsSessionOk())) return refuseOpsUnauthorized();
  try {
    const reports = await listAllCustomerReports(100);
    return NextResponse.json({ ok: true, reports });
  } catch (error) {
    console.error("[ops/reports]", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: "Customer reports are unavailable.", code: "OPS_DB" },
      { status: 503 },
    );
  }
}
