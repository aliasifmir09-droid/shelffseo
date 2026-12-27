import { NextResponse } from "next/server";
import { readCustomerSession } from "@/lib/auth/customer";
import { hasFullPackageAccess } from "@/lib/auth/package-access";
import { listAllCustomerReports, listCustomerReports } from "@/lib/auth/reports";
import { refreshFailedSavedReport } from "@/lib/auth/refresh-failed-report";
import { customerVisibleCase, listOpsCasesByEmail } from "@/lib/ops/cases";
import { customerChecksInWindow, isFreeCheckLocked } from "@/lib/server/free-check-lock";
import { CUSTOMER_REPORT_CHECKS_PER_30_DAYS } from "@/lib/account/report-cap";
import { customerResearchUnlocked } from "@/lib/tools/paid-lock";
import { readToolSubscription } from "@/lib/tools/subscription";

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
    const [cases, reports, lock, checksUsed, toolsUnlocked, subscription] = await Promise.all([
      listOpsCasesByEmail(session.email).then((rows) => rows.map(customerVisibleCase)),
      hasFullPackageAccess(session.email)
        ? listAllCustomerReports(200)
        : listCustomerReports(session.email),
      isFreeCheckLocked({ email: session.email }),
      hasFullPackageAccess(session.email)
        ? Promise.resolve(0)
        : customerChecksInWindow(session.email),
      customerResearchUnlocked(session.email),
      readToolSubscription(session.email).catch(() => null),
    ]);
    return NextResponse.json({
      ok: true,
      email: session.email,
      cases,
      reports,
      packageAccess: hasFullPackageAccess(session.email),
      toolsUnlocked,
      toolSubscription: subscription
        ? { status: subscription.status, hostname: subscription.hostname }
        : null,
      lock: {
        locked: !hasFullPackageAccess(session.email) && checksUsed >= CUSTOMER_REPORT_CHECKS_PER_30_DAYS,
        until: lock.until,
        hostname: lock.hostname,
        oneTime: false,
        checksUsed,
        checksRemaining: hasFullPackageAccess(session.email)
          ? null
          : Math.max(0, CUSTOMER_REPORT_CHECKS_PER_30_DAYS - checksUsed),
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
