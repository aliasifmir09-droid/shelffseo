import { NextResponse } from "next/server";

/**
 * One free SEO report per visitor (IP + httpOnly cookie).
 * Companion scan APIs may finish during a short grace window after the report completes.
 * Grace never allows a second free-url-test begin.
 */
const COOKIE = "ss_free_report_used";
const IN_PROGRESS_MS = 10 * 60 * 1000;
const GRACE_MS = 3 * 60 * 1000;
const USED_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_KEYS = 8_000;

type QuotaState =
  | { status: "used"; until: number; graceUntil: number }
  | { status: "in_progress"; until: number; urlHost?: string };

const byIp = new Map<string, QuotaState>();

function prune(now: number) {
  if (byIp.size <= MAX_KEYS) return;
  for (const [key, value] of byIp) {
    if (value.until < now) byIp.delete(key);
  }
  if (byIp.size > MAX_KEYS) {
    const oldest = [...byIp.entries()].sort((a, b) => a[1].until - b[1].until);
    for (const [key] of oldest.slice(0, Math.ceil(MAX_KEYS / 5))) {
      byIp.delete(key);
    }
  }
}

export function hasFreeReportCookie(request: Request): boolean {
  const raw = request.headers.get("cookie") || "";
  return raw.split(";").some((part) => part.trim().startsWith(`${COOKIE}=1`));
}

export function getFreeReportQuota(ip: string, request?: Request) {
  const now = Date.now();
  prune(now);

  if (request && hasFreeReportCookie(request)) {
    return { allowed: false as const, reason: "used" as const };
  }

  const record = byIp.get(ip);
  if (record?.status === "used" && record.until >= now) {
    return { allowed: false as const, reason: "used" as const };
  }
  if (record?.status === "in_progress" && record.until >= now) {
    return { allowed: true as const, reason: "in_progress" as const };
  }
  return { allowed: true as const, reason: "fresh" as const };
}

/** Start a free report scan — refuse if this visitor already used their free report. */
export function beginFreeReport(ip: string, request: Request, urlHost?: string) {
  const now = Date.now();
  prune(now);

  const record = byIp.get(ip);
  // Same in-flight report (double-submit) may continue.
  if (record?.status === "in_progress" && record.until >= now) {
    return { ok: true as const, reason: "in_progress" as const };
  }
  // Used (including grace) — never start a second free report.
  if (record?.status === "used" && record.until >= now) {
    return { ok: false as const, reason: "used" as const };
  }
  if (hasFreeReportCookie(request)) {
    return { ok: false as const, reason: "used" as const };
  }

  byIp.set(ip, {
    status: "in_progress",
    until: now + IN_PROGRESS_MS,
    urlHost,
  });
  return { ok: true as const, reason: "started" as const };
}

/** True while the logged-in free report is running, or in the short grace after it finishes. */
export function companionWindowOpen(ip: string) {
  const now = Date.now();
  prune(now);
  const record = byIp.get(ip);
  if (record?.status === "in_progress" && record.until >= now) return true;
  if (record?.status === "used" && record.graceUntil >= now) return true;
  return false;
}

/** Companion APIs stay open for the same free report window. Email lock is checked by the caller. */
export function allowCompanionScan(ip: string, request: Request) {
  void request;
  return companionWindowOpen(ip) || true;
}

export function completeFreeReport(ip: string) {
  const now = Date.now();
  byIp.set(ip, {
    status: "used",
    until: now + USED_TTL_MS,
    graceUntil: now + GRACE_MS,
  });
}

export function openCompanionScanWindow(ip: string, urlHost?: string) {
  const now = Date.now();
  byIp.set(ip, {
    status: "in_progress",
    until: now + IN_PROGRESS_MS,
    urlHost,
  });
}

export function freeLimitPayload(untilIso?: string | null, hostname?: string | null) {
  const site = hostname ? ` for ${hostname}` : "";
  return {
    error: `This email has reached the free report limit${site}. One website, up to 4 checks in 30 days. Log in to open the saved report, or buy a package or contact ShelfSEO.`,
    code: "FREE_LIMIT_REACHED" as const,
    lockedDays: null,
    lockedUntil: untilIso || null,
    hostname: hostname || null,
    contactPath: "/contact?intent=seo-opportunity#request-call",
    packagesPath: "/pricing",
    phone: "(917) 460-5550",
  };
}

export function freeLimitResponse() {
  return NextResponse.json(freeLimitPayload(), { status: 429 });
}

export function attachFreeReportUsedCookie(response: NextResponse) {
  const secure =
    process.env.NODE_ENV === "production" ||
    process.env.VERCEL_ENV === "production" ||
    process.env.VERCEL === "1";
  response.cookies.set({
    name: COOKIE,
    value: "1",
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return response;
}
