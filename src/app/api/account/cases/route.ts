import { NextResponse } from "next/server";
import { readCustomerSession } from "@/lib/auth/customer";
import { customerVisibleCase, listOpsCasesByEmail } from "@/lib/ops/cases";

export async function GET() {
  const session = await readCustomerSession().catch(() => null);
  if (!session) {
    return NextResponse.json(
      { error: "Login required.", code: "UNAUTHORIZED" },
      { status: 401 },
    );
  }

  try {
    const cases = (await listOpsCasesByEmail(session.email)).map(customerVisibleCase);
    return NextResponse.json({
      ok: true,
      email: session.email,
      cases,
    });
  } catch (error) {
    console.error(
      "[account/cases]",
      error instanceof Error ? error.message : error,
    );
    return NextResponse.json(
      { error: "Could not load your projects.", code: "STORE" },
      { status: 503 },
    );
  }
}
