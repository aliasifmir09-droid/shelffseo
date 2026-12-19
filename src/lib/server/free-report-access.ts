import { NextResponse } from "next/server";
import { readCustomerSession } from "@/lib/auth/customer";
import { isFreeCheckLocked } from "@/lib/server/free-check-lock";
import {
  companionWindowOpen,
  freeLimitPayload,
} from "@/lib/server/free-report-quota";

export function loginRequiredResponse() {
  return NextResponse.json(
    {
      error: "Log in with your email to get your free SEO report.",
      code: "LOGIN_REQUIRED",
      loginPath: "/login",
    },
    { status: 401 },
  );
}

export async function readReportEmail() {
  const session = await readCustomerSession().catch(() => null);
  return session?.email || null;
}

/** Companion scans belong to the one logged-in free report. */
export async function refuseCompanionWithoutReport(ip: string) {
  const email = await readReportEmail();
  if (!email) return loginRequiredResponse();

  const lock = await isFreeCheckLocked({ email });
  if (lock.locked && !companionWindowOpen(ip)) {
    return NextResponse.json(freeLimitPayload(lock.until, lock.hostname), {
      status: 429,
    });
  }
  return null;
}
