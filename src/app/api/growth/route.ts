import { NextResponse } from "next/server";
import { readCustomerSession } from "@/lib/auth/customer";
import { googleAuthConfigured } from "@/lib/auth/google";
import { fixTextForIssue } from "@/lib/growth/fixes";
import {
  connectGrowthSite,
  listGrowthFixes,
  listGrowthScans,
  markGrowthFixApplied,
  readGrowthSite,
  saveGrowthScan,
} from "@/lib/growth/store";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";
import { analyzeUrlLive } from "@/lib/url-test/live-onpage";
import { fetchPagespeedEvidence } from "@/lib/url-test/pagespeed";
import type { OpsIssue } from "@/lib/ops/types";

function analystTools() {
  return {
    siteAnalyzer: true,
    pagespeed: Boolean(
      process.env.PAGESPEED_API_KEY?.trim() || process.env.GOOGLE_PSI_API_KEY?.trim(),
    ),
    searchConsole: false,
    analytics: false,
    googleReady: googleAuthConfigured(),
  };
}

async function growthState(email: string) {
  const site = await readGrowthSite(email);
  const [fixes, scans] = site
    ? await Promise.all([listGrowthFixes(email), listGrowthScans(email)])
    : [[], []];
  return {
    authenticated: true,
    site,
    fixes,
    scans,
    analystTools: analystTools(),
  };
}

function cwvIssues(
  performance: Awaited<ReturnType<typeof fetchPagespeedEvidence>>,
): OpsIssue[] {
  if (performance.source !== "pagespeed" || performance.mode !== "live") return [];
  const issues: OpsIssue[] = [];
  if (performance.lcpRating === "poor" || performance.lcpRating === "needs-improvement") {
    issues.push({
      id: "cwv-lcp",
      severity: performance.lcpRating === "poor" ? "high" : "medium",
      title: "Largest Contentful Paint needs work",
      detail: `Mobile LCP is ${performance.lcpMs ?? "—"} ms. Aim for 2.5 seconds or faster.`,
    });
  }
  if (performance.inpRating === "poor" || performance.inpRating === "needs-improvement") {
    issues.push({
      id: "cwv-inp",
      severity: performance.inpRating === "poor" ? "high" : "medium",
      title: "Interaction to Next Paint is slow",
      detail: `Mobile INP is ${performance.inpMs ?? "—"} ms. Aim for 200 ms or faster.`,
    });
  }
  if (performance.clsRating === "poor" || performance.clsRating === "needs-improvement") {
    issues.push({
      id: "cwv-cls",
      severity: performance.clsRating === "poor" ? "high" : "medium",
      title: "Layout shift is visible on mobile",
      detail: `CLS is ${performance.cls ?? "—"}. Aim for 0.1 or lower.`,
    });
  }
  return issues;
}

async function runGrowthScan(email: string) {
  const site = await readGrowthSite(email);
  if (!site) throw new Error("Connect a website first.");

  const crawl = await analyzeUrlLive(site.website);
  let performance = null;
  try {
    performance = await fetchPagespeedEvidence(site.website);
  } catch {
    performance = null;
  }

  const issues = [
    ...crawl.issues.map((issue) => ({
      id: issue.id,
      severity: issue.severity,
      title: issue.title,
      detail: issue.detail,
    })),
    ...(performance ? cwvIssues(performance) : []),
  ];
  const fixes = issues.map((issue) => ({
    ...issue,
    fixText: fixTextForIssue(issue, crawl.pagePreview, site.hostname),
  }));

  await saveGrowthScan({
    email,
    website: site.website,
    score: crawl.score,
    summary: crawl.summary,
    issues,
    fixes,
  });
}

export async function GET() {
  const session = await readCustomerSession().catch(() => null);
  if (!session?.email) {
    return NextResponse.json({
      authenticated: false,
      site: null,
      fixes: [],
      scans: [],
      analystTools: analystTools(),
    });
  }
  return NextResponse.json(await growthState(session.email));
}

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const session = await readCustomerSession().catch(() => null);
  if (!session?.email) {
    return NextResponse.json({ error: "Log in to connect a website." }, { status: 401 });
  }

  const ip = clientIp(request);
  if (!await checkRateLimit(`growth:${ip}`, 12)) {
    return NextResponse.json({ error: "Too many growth scans. Try again later." }, { status: 429 });
  }

  let body: { action?: string; website?: string; issueId?: string };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Expected a growth action." }, { status: 400 });
  }

  try {
    if (body.action === "connect") {
      await connectGrowthSite(session.email, String(body.website || ""));
      await runGrowthScan(session.email);
      return NextResponse.json(await growthState(session.email));
    }
    if (body.action === "scan") {
      await runGrowthScan(session.email);
      return NextResponse.json(await growthState(session.email));
    }
    if (body.action === "applied") {
      const ok = await markGrowthFixApplied(session.email, String(body.issueId || ""));
      if (!ok) {
        return NextResponse.json({ error: "That fix is not open." }, { status: 404 });
      }
      return NextResponse.json(await growthState(session.email));
    }
    return NextResponse.json({ error: "Unknown growth action." }, { status: 400 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not update growth." },
      { status: 400 },
    );
  }
}
