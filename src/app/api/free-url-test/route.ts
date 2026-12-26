import { NextResponse } from "next/server";
import { readCustomerSession } from "@/lib/auth/customer";
import { hasFullPackageAccess } from "@/lib/auth/package-access";
import {
  listCustomerReports,
  saveCustomerReport,
  type CustomerReportDetails,
} from "@/lib/auth/reports";
import {
  isFailedCrawlReport,
  refreshFailedSavedReport,
} from "@/lib/auth/refresh-failed-report";
import { fetchPagespeedEvidence } from "@/lib/url-test/pagespeed";
import { loginRequiredResponse } from "@/lib/server/free-report-access";
import {
  isFreeCheckLocked,
  lockFreeCheck,
} from "@/lib/server/free-check-lock";
import {
  completeFreeReport,
  freeLimitPayload,
  openCompanionScanWindow,
} from "@/lib/server/free-report-quota";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { sendInboxNotice } from "@/lib/server/resend-mail";
import { VENDOR_RATE, checkRateLimit } from "@/lib/server/rate-limit";
import type { UrlTestResult } from "@/lib/url-test/analyze";
import { analyzeUrlLive, PAGE_CHECK_VERSION } from "@/lib/url-test/live-onpage";

const MAX_BODY_BYTES = 8_000;

function hostOf(raw: string) {
  try {
    return new URL(raw).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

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
    nextSteps?: string[];
    pagesChecked?: number;
    linksChecked?: number;
    sitemapPages?: number;
    checkedPages?: CustomerReportDetails["checkedPages"];
    pagePreview?: { title?: string; description?: string; displayUrl?: string };
  },
  email: string,
) {
  if (isFailedCrawlReport(body)) {
    return NextResponse.json(
      {
        ...body,
        freeReportRemaining: 1,
        freeLimitReached: false,
        savedToEmail: false,
        error:
          body.issues?.find((issue) => issue.id === "crawl-failed")?.detail ||
          "The page could not be fetched. Check the URL and try again.",
      },
      { status: 422 },
    );
  }

  completeFreeReport(ip);
  await lockFreeCheck({
    email,
    ip,
    hostname: body.hostname || "",
  });
  await sendInboxNotice({
    subject: `Free SEO report · ${email} · ${body.hostname || body.url || "website"}`,
    lines: [
      "Someone used an email and received a free SEO report.",
      `Email: ${email}`,
      `Website: ${body.url || "—"}`,
      `Host: ${body.hostname || "—"}`,
      `Score: ${typeof body.score === "number" ? body.score : "—"}`,
      `Summary: ${body.summary || "—"}`,
    ],
  });
  if (body.url) {
    const performance = await fetchPagespeedEvidence(String(body.url)).catch(
      () => null,
    );
    const saved = await saveCustomerReport({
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
      details: {
        performance,
        nextSteps: Array.isArray(body.nextSteps)
          ? (body.nextSteps as string[])
          : undefined,
        scannedAt: new Date().toISOString(),
        pageCheckVersion: PAGE_CHECK_VERSION,
        pageScore: typeof body.score === "number" ? body.score : null,
        pagesChecked: typeof body.pagesChecked === "number" ? body.pagesChecked : undefined,
        linksChecked: typeof body.linksChecked === "number" ? body.linksChecked : undefined,
        sitemapPages: typeof body.sitemapPages === "number" ? body.sitemapPages : undefined,
        checkedPages: Array.isArray(body.checkedPages)
          ? (body.checkedPages as CustomerReportDetails["checkedPages"])
          : undefined,
        pagePreview:
          body.pagePreview && typeof body.pagePreview === "object"
            ? {
                title: String((body.pagePreview as { title?: string }).title || ""),
                description: String(
                  (body.pagePreview as { description?: string }).description || "",
                ),
                displayUrl: String(
                  (body.pagePreview as { displayUrl?: string }).displayUrl || "",
                ),
              }
            : undefined,
      },
    }).catch(() => null);
    return NextResponse.json({
      ...body,
      reportId: saved?.id || "",
      freeReportRemaining: 0,
      freeLimitReached: true,
      savedToEmail: true,
    });
  }
  return NextResponse.json({
    ...body,
    freeReportRemaining: 0,
    freeLimitReached: true,
    savedToEmail: true,
  });
}

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const ip = clientIp(request);
  const session = await readCustomerSession().catch(() => null);
  if (!session?.email) return loginRequiredResponse();
  const email = session.email;
  const company = hasFullPackageAccess(email);
  if (
    !await checkRateLimit(
      company ? `free-url-company:${email}` : `free-url:${ip}`,
      company ? 60 : VENDOR_RATE.freeUrl.max,
      VENDOR_RATE.freeUrl.windowMs,
    )
  ) {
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

  const durable = await isFreeCheckLocked({ email });
  if (durable.locked) {
    const requested = hostOf(parsedUrl.toString());
    const saved = durable.hostname ? durable.hostname.replace(/^www\./, "") : "";
    const payload = freeLimitPayload(durable.until, durable.hostname);
    if (saved && requested && saved !== requested) {
      payload.error = `This email already used its one free SEO report for ${durable.hostname}. Log in to open that report.`;
    }
    return NextResponse.json(payload, { status: 429 });
  }

  const { resolveScanUrl } = await import("@/lib/url-test/resolve-scan-url");
  const normalizedUrl = await resolveScanUrl(parsedUrl.toString());
  openCompanionScanWindow(ip, parsedUrl.hostname);

  const live = await analyzeUrlLive(normalizedUrl);
  return finishReport(ip, { ...live, cached: false }, email);
}

export async function GET() {
  const session = await readCustomerSession().catch(() => null);
  if (!session?.email) {
    return NextResponse.json({
      ok: true,
      loginRequired: true,
      freeReportRemaining: 1,
      freeLimitReached: false,
      contactPath: "/contact?intent=seo-opportunity#request-call",
      packagesPath: "/pricing",
      phone: "(917) 460-5550",
      hint: "Log in with one email to get one free SEO report for one website.",
    });
  }

  const durable = await isFreeCheckLocked({ email: session.email });
  let savedReport: UrlTestResult | null = null;
  let savedReportId = "";
  if (durable.locked) {
    await refreshFailedSavedReport(session.email).catch(() => null);
    const reports = await listCustomerReports(session.email, 1).catch(() => []);
    const latest = reports[0];
    savedReportId = latest?.id || "";
    if (latest) {
      savedReport = {
        url: latest.website,
        hostname: latest.hostname,
        source: "live-crawl",
        score: latest.score ?? 0,
        mode: latest.mode === "demo" ? "demo" : "live",
        summary: latest.summary || `Saved SEO report for ${latest.hostname}.`,
        issues: latest.issues.map((issue) => ({
          id: issue.id,
          severity:
            issue.severity === "critical" ||
            issue.severity === "high" ||
            issue.severity === "medium" ||
            issue.severity === "pass"
              ? issue.severity
              : "medium",
          title: issue.title,
          detail: issue.detail,
        })),
        nextSteps: latest.details.nextSteps || [
          "Open this report anytime from your dashboard.",
        ],
        estimatedCostCents: 0,
        pagesChecked: latest.details.pagesChecked,
        linksChecked: latest.details.linksChecked,
        sitemapPages: latest.details.sitemapPages,
        checkedPages: latest.details.checkedPages,
        pagePreview: latest.details.pagePreview
          ? {
              title: latest.details.pagePreview.title,
              description: latest.details.pagePreview.description,
              displayUrl: latest.details.pagePreview.displayUrl,
              canonical: null,
              ogTitle: null,
              ogDescription: null,
              ogImage: null,
              twitterCard: null,
              source: "live",
              titleChars: latest.details.pagePreview.title.length,
              descriptionChars: latest.details.pagePreview.description.length,
              titleOk: true,
              descriptionOk: true,
              ogComplete: false,
              notes: [],
            }
          : undefined,
      };
    }
  }

  return NextResponse.json({
    ok: true,
    loginRequired: false,
    email: session.email,
    freeReportRemaining: durable.locked ? 0 : 1,
    freeLimitReached: durable.locked,
    lockedUntil: durable.until,
    hostname: durable.hostname,
    savedReport,
    savedReportId,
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
    hint: durable.locked
      ? "This email already used its one free SEO report. Open the saved report, or buy a package or contact ShelfSEO for another scan."
      : "One email gets one free SEO report for one website.",
  });
}
