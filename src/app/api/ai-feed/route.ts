import { NextResponse } from "next/server";
import { getCachedAudit, setCachedAudit } from "@/lib/server/audit-cache";
import { refuseCompanionWithoutReport } from "@/lib/server/free-report-access";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { VENDOR_RATE, checkRateLimit } from "@/lib/server/rate-limit";
import { isFictionalOrDemoHost, safeSameHostFetch } from "@/lib/server/safe-origin-fetch";
import {
  collectMerchantFeed,
  sampleMerchantFeedReport,
  type MerchantFeedReport,
} from "@/lib/url-test/merchant-feed";

const MAX_BODY_BYTES = 12_000;

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const ip = clientIp(request);
  if (!await checkRateLimit(`ai-feed:${ip}`, VENDOR_RATE.aiFeed.max, VENDOR_RATE.aiFeed.windowMs)) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Try again in an hour." },
      { status: 429 },
    );
  }
  const blockedReport = await refuseCompanionWithoutReport(ip);
  if (blockedReport) return blockedReport;

  const rawText = await request.text();
  if (rawText.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request body too large." }, { status: 413 });
  }

  let pageUrl = "";
  let feedUrl = "";
  try {
    const body = JSON.parse(rawText || "{}") as {
      url?: string;
      feedUrl?: string;
    };
    pageUrl = String(body?.url || "").trim();
    feedUrl = String(body?.feedUrl || "").trim();
  } catch {
    return NextResponse.json(
      { error: "Expected JSON body with url." },
      { status: 400 },
    );
  }

  let parsed: URL;
  try {
    parsed = new URL(pageUrl);
    if (!["http:", "https:"].includes(parsed.protocol)) throw new Error();
  } catch {
    return NextResponse.json(
      { error: "Please enter a valid http/https page URL." },
      { status: 400 },
    );
  }

  const cacheKey = `ai-feed-v2:${parsed.toString()}|${feedUrl || "-"}`;
  const cached = getCachedAudit<MerchantFeedReport>(cacheKey);
  if (cached) {
    return NextResponse.json({ ...cached, cached: true });
  }

  if (isFictionalOrDemoHost(parsed.hostname) && !feedUrl) {
    const demo = sampleMerchantFeedReport(parsed.toString());
    setCachedAudit(cacheKey, demo);
    return NextResponse.json({ ...demo, cached: false });
  }

  let pageHtml: string | null = null;
  if (!isFictionalOrDemoHost(parsed.hostname)) {
    try {
      const page = await safeSameHostFetch({
        pageUrl: parsed.toString(),
        method: "GET",
        maxBytes: 400_000,
      });
      if (page.ok) pageHtml = page.bodyText;
    } catch {
      pageHtml = null;
    }
  }

  const report = await collectMerchantFeed({
    pageUrl: parsed.toString(),
    feedUrl: feedUrl || null,
    pageHtml,
  });
  setCachedAudit(cacheKey, report);
  return NextResponse.json({ ...report, cached: false });
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    version: "1.0",
    hint: "POST { url, feedUrl? } → Merchant/ACP feed parse + page Offer parity.",
  });
}
