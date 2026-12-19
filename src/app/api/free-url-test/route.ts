import { NextResponse } from "next/server";
import { isValidEmail, normalizeEmail } from "@/lib/auth/customer";
import { saveCustomerReport } from "@/lib/auth/reports";
import { getCachedAudit, setCachedAudit } from "@/lib/server/audit-cache";
import {
  fetchOnPageInstant,
  hasDataForSeoSecrets,
} from "@/lib/server/dataforseo";
import {
  isFreeCheckLocked,
  lockFreeCheck,
} from "@/lib/server/free-check-lock";
import {
  attachFreeReportUsedCookie,
  beginFreeReport,
  completeFreeReport,
  freeLimitPayload,
  freeLimitResponse,
  getFreeReportQuota,
} from "@/lib/server/free-report-quota";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { VENDOR_RATE, checkRateLimit } from "@/lib/server/rate-limit";
import {
  mapOnPageToUrlTestResult,
  type UrlTestResult,
} from "@/lib/url-test/analyze";
import { analyzeUrlLive } from "@/lib/url-test/live-onpage";

const MAX_BODY_BYTES = 8_000;

async function finishReport(
  ip: string,
  body: Record<string, unknown> & {
    url?: string;
    hostname?: string;
    score?: number;
    mode?: string;
    summary?: string;
    issues?: Array<{
      id: string;
      severity: string;
      title: string;
      detail: string;
    }>;
  },
  email?: string,
) {
  completeFreeReport(ip);
  await lockFreeCheck({
    email,
    ip,
    hostname: body.hostname || "",
  });
  if (email && body.url) {
    void saveCustomerReport({
      email,
      website: String(body.url),
      score: typeof body.score === "number" ? body.score : null,
      mode: String(body.mode || ""),
      source: "free-report",
      summary: String(body.summary || ""),
      issues: (body.issues || []).map((issue) => ({
        id: issue.id,
        severity: issue.severity,
        title: issue.title,
        detail: issue.detail,
        status: issue.severity === "pass" ? "verified" : "open",
      })),
    }).catch(() => undefined);
  }
  const response = NextResponse.json({
    ...body,
    freeReportRemaining: 0,
    freeLimitReached: true,
    lockedDays: 30,
    savedToEmail: Boolean(email),
  });
  return attachFreeReportUsedCookie(response);
}

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const ip = clientIp(request);
  if (!checkRateLimit(`free-url:${ip}`, VENDOR_RATE.freeUrl.max, VENDOR_RATE.freeUrl.windowMs)) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Try again in an hour." },
      { status: 429 },
    );
  }

  const rawText = await request.text();
  if (rawText.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request body too large." }, { status: 413 });
  }

  let rawUrl = "";
  let email = "";
  try {
    const body = JSON.parse(rawText || "{}") as { url?: string; email?: string };
    rawUrl = String(body?.url || "").trim();
    email = normalizeEmail(String(body?.email || ""));
  } catch {
    return NextResponse.json({ error: "Expected JSON body with url." }, { status: 400 });
  }

  if (email && !isValidEmail(email)) {
    return NextResponse.json({ error: "Invalid email." }, { status: 400 });
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(rawUrl);
    if (!["http:", "https:"].includes(parsedUrl.protocol)) throw new Error();
  } catch {
    return NextResponse.json(
      { error: "Please enter a valid http/https URL." },
      { status: 400 },
    );
  }

  const durable = await isFreeCheckLocked({ email: email || undefined, ip });
  if (durable.locked) {
    return NextResponse.json(freeLimitPayload(durable.until), { status: 429 });
  }

  const normalizedUrl = parsedUrl.toString();
  const started = beginFreeReport(ip, request, parsedUrl.hostname);
  if (!started.ok) {
    return freeLimitResponse();
  }

  if (!hasDataForSeoSecrets()) {
    const live = await analyzeUrlLive(normalizedUrl);
    return finishReport(
      ip,
      { ...live, cached: false },
      email || undefined,
    );
  }

  const cacheKey = `free-onpage:${normalizedUrl}`;
  const cached = getCachedAudit<UrlTestResult>(cacheKey);
  if (cached) {
    return finishReport(
      ip,
      { ...cached, cached: true, mode: "live" },
      email || undefined,
    );
  }

  try {
    const live = await fetchOnPageInstant(normalizedUrl);
    const meta = live.item.meta || {};
    const checks = live.item.checks || {};
    const h1List = meta.htags?.h1 || [];

    const mapped = mapOnPageToUrlTestResult({
      url: normalizedUrl,
      statusCode: live.item.status_code,
      onpageScore: live.item.onpage_score ?? null,
      costUsd: live.costUsd,
      meta: {
        title: meta.title || null,
        titleLength: meta.title_length ?? 0,
        description: meta.description || null,
        descriptionLength: meta.description_length ?? 0,
        h1: h1List,
        h2: meta.htags?.h2 || [],
        canonical: meta.canonical || null,
        hasMicrodataOrJsonLd: Boolean(checks.has_micromarkup),
      },
      issues: {
        noTitle: !meta.title,
        noDescription: !meta.description,
        noH1Tag: h1List.length === 0,
        duplicateH1Tag: h1List.length > 1,
        noMicromarkup: checks.has_micromarkup === false,
        isBroken: Boolean(checks.is_broken),
      },
    });

    if (
      meta.title &&
      (meta.title.length < 30 || meta.title.length > 65) &&
      !mapped.issues.some((i) => i.id === "title-length")
    ) {
      mapped.issues.push({
        id: "title-length",
        severity: "medium",
        title: "Title length outside 30–65 chars",
        detail: `Title length is ${meta.title.length} chars (target 30–65).`,
      });
    }

    setCachedAudit(cacheKey, mapped);
    return finishReport(
      ip,
      {
        ...mapped,
        cached: false,
        mode: "live",
        title: meta.title || "",
        description: meta.description || "",
        canonical: meta.canonical || "",
        h1: h1List,
        hasStructuredData: Boolean(checks.has_micromarkup),
        apiCostUsd: live.costUsd,
      },
      email || undefined,
    );
  } catch {
    const live = await analyzeUrlLive(normalizedUrl);
    return finishReport(
      ip,
      {
        ...live,
        cached: false,
        liveError: "DataForSEO was unavailable, so this report used a direct page crawl.",
      },
      email || undefined,
    );
  }
}

export async function GET(request: Request) {
  const ip = clientIp(request);
  const quota = getFreeReportQuota(ip, request);
  const durable = await isFreeCheckLocked({ ip });
  const used = !quota.allowed || durable.locked;

  return NextResponse.json({
    ok: true,
    freeReportRemaining: used ? 0 : 1,
    freeLimitReached: used,
    lockedDays: 30,
    lockedUntil: durable.until,
    contactPath: "/contact?intent=seo-opportunity#request-call",
    packagesPath: "/pricing",
    phone: "(917) 460-5550",
    dataforseoConfigured: Boolean(
      process.env.DATAFORSEO_LOGIN && process.env.DATAFORSEO_PASSWORD,
    ),
    pagespeedConfigured: Boolean(
      process.env.PAGESPEED_API_KEY?.trim() ||
        process.env.GOOGLE_PSI_API_KEY?.trim(),
    ),
    hint: "One free SEO report every 30 days. Log in to see past data. Another check needs a package or Contact.",
  });
}
