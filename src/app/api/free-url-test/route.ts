import { NextResponse } from "next/server";
import { getCachedAudit, setCachedAudit } from "@/lib/server/audit-cache";
import {
  fetchOnPageInstant,
  hasDataForSeoSecrets,
} from "@/lib/server/dataforseo";
import {
  attachFreeReportUsedCookie,
  beginFreeReport,
  completeFreeReport,
  freeLimitResponse,
  getFreeReportQuota,
} from "@/lib/server/free-report-quota";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { VENDOR_RATE, checkRateLimit } from "@/lib/server/rate-limit";
import {
  analyzeUrlDemo,
  mapOnPageToUrlTestResult,
  type UrlTestResult,
} from "@/lib/url-test/analyze";

const MAX_BODY_BYTES = 8_000;

function finishReport(ip: string, body: Record<string, unknown>) {
  completeFreeReport(ip);
  const response = NextResponse.json({
    ...body,
    freeReportRemaining: 0,
    freeLimitReached: true,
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
  try {
    const body = JSON.parse(rawText || "{}") as { url?: string };
    rawUrl = String(body?.url || "").trim();
  } catch {
    return NextResponse.json({ error: "Expected JSON body with url." }, { status: 400 });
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

  const normalizedUrl = parsedUrl.toString();
  const started = beginFreeReport(ip, request, parsedUrl.hostname);
  if (!started.ok) {
    return freeLimitResponse();
  }

  if (!hasDataForSeoSecrets()) {
    const demo = analyzeUrlDemo(normalizedUrl);
    return finishReport(ip, { ...demo, cached: false, mode: "demo" });
  }

  const cacheKey = `free-onpage:${normalizedUrl}`;
  const cached = getCachedAudit<UrlTestResult>(cacheKey);
  if (cached) {
    return finishReport(ip, { ...cached, cached: true, mode: "live" });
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
    return finishReport(ip, {
      ...mapped,
      cached: false,
      mode: "live",
      title: meta.title || "",
      description: meta.description || "",
      canonical: meta.canonical || "",
      h1: h1List,
      hasStructuredData: Boolean(checks.has_micromarkup),
      apiCostUsd: live.costUsd,
    });
  } catch {
    const demo = analyzeUrlDemo(normalizedUrl);
    return finishReport(ip, {
      ...demo,
      cached: false,
      mode: "demo",
      liveError: "Live crawl unavailable; showing sample results.",
    });
  }
}

export async function GET(request: Request) {
  const ip = clientIp(request);
  const quota = getFreeReportQuota(ip, request);
  const used = !quota.allowed;

  return NextResponse.json({
    ok: true,
    freeReportRemaining: used ? 0 : 1,
    freeLimitReached: used,
    contactPath: "/contact?intent=seo-opportunity#request-call",
    phone: "(917) 460-5550",
    dataforseoConfigured: Boolean(
      process.env.DATAFORSEO_LOGIN && process.env.DATAFORSEO_PASSWORD,
    ),
    pagespeedConfigured: Boolean(
      process.env.PAGESPEED_API_KEY?.trim() ||
        process.env.GOOGLE_PSI_API_KEY?.trim(),
    ),
    hint: "One free SEO report per visitor. POST { url } when remaining is 1.",
  });
}
