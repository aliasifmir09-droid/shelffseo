import { NextResponse } from "next/server";
import {
  isValidEmail,
  normalizeEmail,
  readCustomerSession,
} from "@/lib/auth/customer";
import { saveCustomerReport } from "@/lib/auth/reports";
import type { OpsIssue } from "@/lib/ops/types";
import {
  isFreeCheckLocked,
  lockFreeCheck,
} from "@/lib/server/free-check-lock";
import { freeLimitPayload } from "@/lib/server/free-report-quota";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";
import { analyzeUrl, analyzeUrlDemo } from "@/lib/url-test/analyze";

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const ip = clientIp(request);
  if (!checkRateLimit(`save-report:${ip}`, 12)) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  let body: {
    email?: string;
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

  const session = await readCustomerSession().catch(() => null);
  const email = normalizeEmail(
    String(body.email || session?.email || ""),
  );
  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Valid email required to save history." },
      { status: 400 },
    );
  }
  if (session && session.email !== email) {
    return NextResponse.json(
      { error: "Email must match your logged-in account." },
      { status: 403 },
    );
  }

  const website = String(body.website || "").trim();
  if (!website) {
    return NextResponse.json({ error: "Website required" }, { status: 400 });
  }

  try {
    let score = body.score ?? null;
    let mode = body.mode || "";
    let issues = Array.isArray(body.issues) ? body.issues : [];
    let summary = body.summary || "";

    if (body.rescan || (!issues.length && score == null)) {
      const locked = await isFreeCheckLocked({ email, ip });
      if (locked.locked) {
        return NextResponse.json(freeLimitPayload(locked.until), {
          status: 429,
        });
      }

      let result;
      try {
        result = await analyzeUrl(
          website.startsWith("http") ? website : `https://${website}`,
        );
      } catch {
        result = analyzeUrlDemo(
          website.startsWith("http") ? website : `https://${website}`,
        );
      }
      score = result.score;
      mode = result.mode || result.source || "scan";
      summary = result.summary || "";
      issues = result.issues.map((issue) => ({
        id: issue.id,
        severity: issue.severity,
        title: issue.title,
        detail: issue.detail,
        status: issue.severity === "pass" ? "verified" : "open",
      }));
      await lockFreeCheck({ email, ip, hostname: result.hostname || "" });
    }

    const report = await saveCustomerReport({
      email,
      website,
      score,
      mode,
      source: session ? "account-save" : "email-save",
      summary,
      issues,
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
