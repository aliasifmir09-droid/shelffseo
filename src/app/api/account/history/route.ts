import { NextResponse } from "next/server";
import { readCustomerSession } from "@/lib/auth/customer";
import { hasFullPackageAccess } from "@/lib/auth/package-access";
import { listCustomerReports } from "@/lib/auth/reports";
import { refreshFailedSavedReport } from "@/lib/auth/refresh-failed-report";
import { customerVisibleCase, listOpsCasesByEmail } from "@/lib/ops/cases";
import { isFreeCheckLocked } from "@/lib/server/free-check-lock";

export async function GET() {
  const session = await readCustomerSession().catch(() => null);
  if (!session) {
    return NextResponse.json(
      { error: "Login required.", code: "UNAUTHORIZED" },
      { status: 401 },
    );
  }

  try {
    await refreshFailedSavedReport(session.email).catch(() => null);
    const [cases, reports, lock] = await Promise.all([
      listOpsCasesByEmail(session.email).then((rows) => rows.map(customerVisibleCase)),
      listCustomerReports(session.email),
      isFreeCheckLocked({ email: session.email }),
    ]);
    return NextResponse.json({
      ok: true,
      email: session.email,
      cases,
      reports,
      packageAccess: hasFullPackageAccess(session.email),
      lock: {
        locked: lock.locked,
        until: lock.until,
        hostname: lock.hostname,
        oneTime: !hasFullPackageAccess(session.email),
      },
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
