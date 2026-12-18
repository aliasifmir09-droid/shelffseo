import { NextResponse } from "next/server";
import { readCustomerSession } from "@/lib/auth/customer";
import { listCustomerReports } from "@/lib/auth/reports";
import { listOpsCasesByEmail } from "@/lib/ops/cases";

export async function GET() {
  const session = await readCustomerSession().catch(() => null);
  if (!session) {
    return NextResponse.json(
      { error: "Login required.", code: "UNAUTHORIZED" },
      { status: 401 },
    );
  }

  try {
    const [cases, reports] = await Promise.all([
      listOpsCasesByEmail(session.email),
      listCustomerReports(session.email),
    ]);
    return NextResponse.json({
      ok: true,
      email: session.email,
      cases,
      reports,
    });
  } catch (error) {
    console.error(
      "[account/history]",
      error instanceof Error ? error.message : error,
    );
    return NextResponse.json(
      { error: "Could not load your history.", code: "STORE" },
      { status: 503 },
    );
  }
}
