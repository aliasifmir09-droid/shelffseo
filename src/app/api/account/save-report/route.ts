import { NextResponse } from "next/server";
import { readCustomerSession } from "@/lib/auth/customer";
import { hasFullPackageAccess } from "@/lib/auth/package-access";
import { saveCustomerReport } from "@/lib/auth/reports";
import type { OpsIssue } from "@/lib/ops/types";
import {
  customerScanGate,
  lockFreeCheck,
} from "@/lib/server/free-check-lock";
import { freeLimitPayload } from "@/lib/server/free-report-quota";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { sendInboxNotice } from "@/lib/server/resend-mail";
import { checkRateLimit } from "@/lib/server/rate-limit";
import { analyzeUrl } from "@/lib/url-test/analyze";
import { analyzeUrlLive, PAGE_CHECK_VERSION } from "@/lib/url-test/live-onpage";
import {
  fetchPagespeedEvidence,
  unavailablePerformanceEvidence,
} from "@/lib/url-test/pagespeed";

function parsePublicUrl(raw: string): URL | null {
  try {
    const url = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (!url.hostname.includes(".")) return null;
    return url;
  } catch {
    return null;
  }
}

function cwvIssues(performance: Awaited<ReturnType<typeof fetchPagespeedEvidence>>): OpsIssue[] {
  const issues: OpsIssue[] = [];
  if (performance.lcpRating === "poor" || performance.lcpRating === "needs-improvement") {
    issues.push({
      id: "cwv-lcp",
      severity: performance.lcpRating === "poor" ? "high" : "medium",
      title: "Largest Contentful Paint needs work",
      detail: `Mobile LCP is ${performance.lcpMs ?? "—"} ms. Aim for 2.5s or faster.`,
      status: "open",
    });
  }
  if (performance.inpRating === "poor" || performance.inpRating === "needs-improvement") {
    issues.push({
      id: "cwv-inp",
      severity: performance.inpRating === "poor" ? "high" : "medium",
      title: "Interaction to Next Paint is slow",
      detail: `Mobile INP is ${performance.inpMs ?? "—"} ms. Aim for 200 ms or faster.`,
      status: "open",
    });
  }
  if (performance.clsRating === "poor" || performance.clsRating === "needs-improvement") {
    issues.push({
      id: "cwv-cls",
      severity: performance.clsRating === "poor" ? "high" : "medium",
      title: "Layout shift is visible on mobile",
      detail: `CLS is ${performance.cls ?? "—"}. Aim for 0.1 or lower.`,
      status: "open",
    });
  }
  return issues;
}

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const ip = clientIp(request);
  const session = await readCustomerSession().catch(() => null);
  if (!session?.email) {
    return NextResponse.json(
      { error: "Login required.", code: "UNAUTHORIZED" },
      { status: 401 },
    );
  }
  const company = hasFullPackageAccess(session.email);
  if (
    !await checkRateLimit(
      company ? `save-report-company:${session.email}` : `save-report:${ip}`,
      company ? 60 : 12,
    )
  ) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  let body: {
    website?: string;
    score?: number | null;
    mode?: string;
    summary?: string;
    issues?: OpsIssue[];
    rescan?: boolean;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = session.email;
  const parsed = parsePublicUrl(String(body.website || "").trim());
  if (!parsed) {
    return NextResponse.json(
      { error: "Enter a public website, like https://yourbrand.com" },
      { status: 400 },
    );
  }
  const website = parsed.toString();

  try {
    if (!company) {
      const gate = await customerScanGate(email, parsed.hostname);
      if (!gate.allowed) {
        const payload = freeLimitPayload(gate.lock.until, gate.lock.hostname);
        if (gate.reason === "other-site" && gate.lock.hostname) {
          payload.error = `This email already has a free report for ${gate.lock.hostname}. One email covers one website.`;
        }
        return NextResponse.json(payload, { status: 429 });
      }
    }

    let result;
    try {
      result = await analyzeUrl(website);
    } catch {
      result = await analyzeUrlLive(website);
    }

    let performance;
    try {
      performance = await fetchPagespeedEvidence(website);
    } catch {
      performance = unavailablePerformanceEvidence(
        parsed.hostname,
        "The PageSpeed request failed.",
      );
    }

    const mappedIssues: OpsIssue[] = result.issues.map((issue) => ({
      id: issue.id,
      severity: issue.severity,
      title: issue.title,
      detail: issue.detail,
      status: issue.severity === "pass" ? "verified" : "open",
    }));
    const extra =
      performance.mode === "live"
        ? cwvIssues(performance).filter(
            (issue) => !mappedIssues.some((row) => row.id === issue.id),
          )
        : [];
    const issues = [...mappedIssues, ...extra];
    const score = result.score;
    const mode = result.mode || result.source || "scan";
    const summary =
      result.summary ||
      performance.summary ||
      `SEO scan for ${parsed.hostname}`;
    const details = {
      performance,
      nextSteps: result.nextSteps,
      scannedAt: new Date().toISOString(),
      pageScore: result.score,
      pageCheckVersion: PAGE_CHECK_VERSION,
      pageCheckedAt: new Date().toISOString(),
      pagesChecked: result.pagesChecked,
      linksChecked: result.linksChecked,
      sitemapPages: result.sitemapPages,
      checkedPages: result.checkedPages,
      pagePreview: result.pagePreview
        ? {
            title: result.pagePreview.title,
            description: result.pagePreview.description,
            displayUrl: result.pagePreview.displayUrl,
          }
        : undefined,
    };
    await lockFreeCheck({
      email,
      ip,
      hostname: result.hostname || parsed.hostname,
    });

    const report = await saveCustomerReport({
      email,
      website,
      score,
      mode,
      source: "account-scan",
      summary,
      issues,
      details,
    });

    await sendInboxNotice({
      subject: `SEO report · ${email} · ${parsed.hostname}`,
      lines: [
        "Someone used an email and received an SEO report.",
        `Email: ${email}`,
        `Website: ${website}`,
        `Score: ${typeof score === "number" ? score : "—"}`,
        `Summary: ${summary || "—"}`,
      ],
    });

    return NextResponse.json({ ok: true, report });
  } catch (error) {
    console.error(
      "[account/save-report]",
      error instanceof Error ? error.message : error,
    );
    return NextResponse.json(
      { error: "Could not save report history." },
      { status: 503 },
    );
  }
}
