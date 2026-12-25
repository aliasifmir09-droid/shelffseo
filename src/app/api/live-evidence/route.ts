import { NextResponse } from "next/server";
import { checkDataForSeoAuth } from "@/lib/server/dataforseo";
import { getCachedAudit, setCachedAudit } from "@/lib/server/audit-cache";
import { refuseCompanionWithoutReport } from "@/lib/server/free-report-access";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { VENDOR_RATE, checkRateLimit } from "@/lib/server/rate-limit";
import {
  collectLiveEvidence,
  type LiveEvidenceReport,
} from "@/lib/url-test/live-evidence";

const MAX_BODY_BYTES = 8_000;

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const ip = clientIp(request);
  if (
    !await checkRateLimit(
      `live-evidence:${ip}`,
      VENDOR_RATE.liveEvidence.max,
      VENDOR_RATE.liveEvidence.windowMs,
    )
  ) {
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

  let rawUrl = "";
  try {
    const body = JSON.parse(rawText || "{}") as { url?: string };
    rawUrl = String(body?.url || "").trim();
  } catch {
    return NextResponse.json(
      { error: "Expected JSON body with url." },
      { status: 400 },
    );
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
  const cacheKey = `live-evidence-v6:${normalizedUrl}`;
  const cached = getCachedAudit<LiveEvidenceReport>(cacheKey);
  if (cached) {
    return NextResponse.json({ ...cached, cached: true });
  }

  const report = await collectLiveEvidence(normalizedUrl);
  setCachedAudit(cacheKey, report);
  return NextResponse.json({ ...report, cached: false });
}

let authCache: { at: number; value: "accepted" | "rejected" | "missing" } | null =
  null;

export async function GET() {
  if (!authCache || Date.now() - authCache.at > 5 * 60_000) {
    authCache = {
      at: Date.now(),
      value: await checkDataForSeoAuth().catch(() => "rejected" as const),
    };
  }
  return NextResponse.json({
    ok: true,
    version: "1.0",
    pagespeedConfigured: Boolean(
      process.env.PAGESPEED_API_KEY?.trim() ||
        process.env.GOOGLE_PSI_API_KEY?.trim(),
    ),
    dataforseoConfigured: Boolean(
      process.env.DATAFORSEO_LOGIN && process.env.DATAFORSEO_PASSWORD,
    ),
    dataforseoAuth: authCache.value,
    hint: "POST { url } → robots/sitemap/llms, CWV, broken internal links, image alt/LCP checks (demo fallback).",
  });
}
