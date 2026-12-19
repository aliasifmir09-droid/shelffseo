import { updateOpsCase } from "@/lib/ops/cases";
import type { OpsIssue } from "@/lib/ops/types";
import { analyzeUrl } from "@/lib/url-test/analyze";
import { analyzeUrlLive } from "@/lib/url-test/live-onpage";

function withProtocol(raw: string) {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

/** Automatic issue detection when a customer case has a website. */
export async function autoScanOpsCase(id: string, website: string) {
  const url = withProtocol(website);
  if (!url) return null;

  let result;
  try {
    result = await analyzeUrl(url);
  } catch {
    result = await analyzeUrlLive(url);
  }

  const issues: OpsIssue[] = (result.issues || []).map((issue) => ({
    id: issue.id,
    severity: issue.severity,
    title: issue.title,
    detail: issue.detail,
    status: issue.severity === "pass" ? "verified" : "open",
  }));

  return updateOpsCase(id, {
    score: result.score,
    scanMode: result.mode || result.source || "auto",
    issues,
    lastScanAt: new Date().toISOString(),
    status: "detected",
  });
}
