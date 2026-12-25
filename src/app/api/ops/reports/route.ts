import { NextResponse } from "next/server";
import { isValidEmail } from "@/lib/auth/customer";
import { listAllCustomerReports, saveCustomerReport } from "@/lib/auth/reports";
import { readOpsSessionOk, refuseOpsUnauthorized } from "@/lib/ops/auth";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";
import { analyzeUrlLive } from "@/lib/url-test/live-onpage";

export async function GET() {
  if (!(await readOpsSessionOk())) return refuseOpsUnauthorized();
  try {
    const reports = await listAllCustomerReports(100);
    return NextResponse.json({ ok: true, reports });
  } catch (error) {
    console.error("[ops/reports]", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: "Customer reports are unavailable.", code: "OPS_DB" },
      { status: 503 },
    );
  }
}

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;
  if (!(await readOpsSessionOk())) return refuseOpsUnauthorized();

  const ip = clientIp(request);
  if (!await checkRateLimit(`ops-report-create:${ip}`, 20, 15 * 60 * 1000)) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  let body: { email?: string; website?: string };
  try {
    body = (await request.json()) as { email?: string; website?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = String(body.email || "").trim();
  const rawSite = String(body.website || "").trim();
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Enter a customer email." }, { status: 400 });
  }
  if (!rawSite) {
    return NextResponse.json({ error: "Enter a website." }, { status: 400 });
  }
  const website = rawSite.startsWith("http") ? rawSite : `https://${rawSite}`;

  try {
    const live = await analyzeUrlLive(website);
    if (live.issues.some((issue) => issue.id === "crawl-failed")) {
      return NextResponse.json(
        {
          error:
            live.issues.find((issue) => issue.id === "crawl-failed")?.detail ||
            "The website could not be fetched.",
        },
        { status: 422 },
      );
    }
    const report = await saveCustomerReport({
      email,
      website: live.url || website,
      score: live.score,
      mode: live.mode,
      source: "admin-scan",
      summary: live.summary,
      issues: live.issues.map((issue) => ({
        id: issue.id,
        severity: issue.severity,
        title: issue.title,
        detail: issue.detail,
        status: issue.severity === "pass" ? "verified" : "open",
      })),
      details: {
        scannedAt: new Date().toISOString(),
        fixStatus: "detected",
      },
    });
    return NextResponse.json({ ok: true, report });
  } catch (error) {
    console.error("[ops/reports]", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: "Could not save that customer report." },
      { status: 503 },
    );
  }
}
