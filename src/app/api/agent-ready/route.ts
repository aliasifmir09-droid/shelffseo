import { NextResponse } from "next/server";
import { scanAgentReady } from "@/lib/agent-ready/scan";
import { getCachedAudit, setCachedAudit } from "@/lib/server/audit-cache";
import { refuseCompanionWithoutReport } from "@/lib/server/free-report-access";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { VENDOR_RATE, checkRateLimit } from "@/lib/server/rate-limit";
import type { AgentReadinessReport } from "@/lib/agent-ready/types";

const MAX_BODY_BYTES = 8_000;

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const ip = clientIp(request);
  if (
    !checkRateLimit(
      `agent-ready:${ip}`,
      VENDOR_RATE.agentReady.max,
      VENDOR_RATE.agentReady.windowMs,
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
  const cacheKey = `agent-ready-v3:${normalizedUrl}`;
  const cached = getCachedAudit<AgentReadinessReport>(cacheKey);
  if (cached) {
    return NextResponse.json({ ...cached, cached: true });
  }

  const report = await scanAgentReady(normalizedUrl);
  setCachedAudit(cacheKey, report);
  return NextResponse.json({ ...report, cached: false });
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    version: "1.0",
    hint: "POST { url } → { url, mode, agentReadinessScore, protocolTargets, agentCanBuy, checks[], patches[] }. Demo by default; live micromarkup when DataForSEO secrets are set.",
  });
}
