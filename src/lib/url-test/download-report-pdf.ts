import { jsPDF } from "jspdf";
import type { ScanIssueItem } from "@/components/url-test/scan-results-panel";
import { companyContact } from "@/lib/content/company-contact";
import type { AiFeedSummary } from "@/lib/url-test/ai-feed-summary";
import type { LiveEvidenceReport } from "@/lib/url-test/live-evidence";
import type { PagePreview } from "@/lib/url-test/page-preview";
import {
  buildCategoryScores,
  rankFixFirst,
  type PassedCheck,
} from "@/lib/url-test/report-categories";
import type { ReportSeverity } from "@/lib/url-test/map-scan-issues";

function severityLabel(severity?: ReportSeverity): string {
  if (severity === "error") return "ERROR";
  if (severity === "warning") return "WARNING";
  return "NOTICE";
}

function wrapLines(doc: jsPDF, text: string, maxWidth: number): string[] {
  return doc.splitTextToSize(text, maxWidth) as string[];
}

function ensureSpace(doc: jsPDF, y: number, need: number): number {
  const pageHeight = doc.internal.pageSize.getHeight();
  if (y + need < pageHeight - 18) return y;
  doc.addPage();
  return 20;
}

export function downloadFreeReportPdf(input: {
  url: string;
  score: number;
  isSampleMode?: boolean;
  issues: ScanIssueItem[];
  passedChecks?: PassedCheck[];
  aiFeed?: AiFeedSummary | null;
  liveEvidence?: LiveEvidenceReport | null;
  pagePreview?: PagePreview | null;
}) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 16;
  const maxWidth = pageWidth - margin * 2;
  let y = 18;

  const categories = buildCategoryScores(input.issues);
  const fixFirst = rankFixFirst(input.issues).slice(0, 5);
  const passed = input.passedChecks || [];
  const errors = input.issues.filter((i) => i.severity === "error").length;
  const warnings = input.issues.filter((i) => i.severity === "warning").length;
  const notices = input.issues.filter(
    (i) => !i.severity || i.severity === "notice",
  ).length;
  const hostname = (() => {
    try {
      return new URL(input.url).hostname;
    } catch {
      return "website";
    }
  })();
  const date = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("ShelfSEO — Free Full SEO Report", margin, y);
  y += 8;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(80);
  doc.text(`Generated ${date}`, margin, y);
  y += 5;
  doc.text(
    input.isSampleMode ? "Mode: Sample / demo" : "Mode: Live SEO API",
    margin,
    y,
  );
  y += 7;

  doc.setTextColor(0);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text(`SEO score: ${input.score}/100`, margin, y);
  y += 6;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  for (const line of wrapLines(doc, `URL: ${input.url}`, maxWidth)) {
    y = ensureSpace(doc, y, 5);
    doc.text(line, margin, y);
    y += 4.5;
  }
  y += 3;
  doc.text(
    `Problems: ${input.issues.length}  ·  Errors: ${errors}  ·  Warnings: ${warnings}  ·  Notices: ${notices}`,
    margin,
    y,
  );
  y += 10;

  if (input.pagePreview) {
    y = ensureSpace(doc, y, 28);
    const p = input.pagePreview;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("SERP & social preview", margin, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    for (const line of wrapLines(
      doc,
      `Title (${p.titleChars} chars): ${p.title}`,
      maxWidth,
    )) {
      y = ensureSpace(doc, y, 5);
      doc.text(line, margin, y);
      y += 4.5;
    }
    for (const line of wrapLines(
      doc,
      `Description (${p.descriptionChars} chars): ${p.description}`,
      maxWidth,
    )) {
      y = ensureSpace(doc, y, 5);
      doc.text(line, margin, y);
      y += 4.5;
    }
    doc.text(
      `Open Graph: ${p.ogComplete ? "complete" : "incomplete"} · twitter:card: ${p.twitterCard || "missing"} · source: ${p.source}`,
      margin,
      y,
    );
    y += 8;
  }

  if (input.liveEvidence) {
    y = ensureSpace(doc, y, 28);
    const perf = input.liveEvidence.performance;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("Live evidence · Core Web Vitals", margin, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(
      `Mode: ${input.liveEvidence.mode} · Perf ${perf.performanceScore ?? "—"}/100 · LCP ${perf.lcpMs ?? "—"}ms · INP ${perf.inpMs ?? "—"}ms · CLS ${perf.cls ?? "—"}`,
      margin,
      y,
    );
    y += 5;
    doc.text(
      `robots.txt: ${input.liveEvidence.robots.found ? "found" : "missing"} · sitemap: ${input.liveEvidence.sitemap.found ? "found" : "missing"} · /llms.txt: ${input.liveEvidence.llmsTxt.found ? "found" : "missing"}`,
      margin,
      y,
    );
    y += 5;
    if (input.liveEvidence.pageAssets) {
      const assets = input.liveEvidence.pageAssets;
      doc.text(
        `Links: ${assets.brokenInternal.length} broken / ${assets.linksChecked} checked · Images: ${assets.missingAltCount} missing alt · ${assets.lazyLcpRiskCount} lazy-LCP risk`,
        margin,
        y,
      );
      y += 5;
    }
    if (input.liveEvidence.pageSignals) {
      const s = input.liveEvidence.pageSignals;
      doc.text(
        `Security headers ${s.securityScore}/100 · Words ${s.content.wordCount} · Canonical: ${s.indexability.canonical ? "yes" : "missing"} · noindex: ${s.indexability.noindex ? "yes" : "no"}`,
        margin,
        y,
      );
      y += 5;
    }
    if (input.liveEvidence.miniCrawl) {
      const c = input.liveEvidence.miniCrawl;
      doc.text(
        `Mini-crawl: ${c.pagesBroken} broken / ${c.pagesOk} OK / ${c.pagesChecked} checked (${c.source})`,
        margin,
        y,
      );
      y += 5;
    }
    if (input.liveEvidence.pageSnapshot?.title) {
      for (const line of wrapLines(
        doc,
        `Snapshot title: ${input.liveEvidence.pageSnapshot.title}`,
        maxWidth,
      )) {
        y = ensureSpace(doc, y, 5);
        doc.text(line, margin, y);
        y += 4.5;
      }
    }
    y += 3;
  }

  if (input.aiFeed) {
    y = ensureSpace(doc, y, 28);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("AI feed readiness", margin, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(
      `AI readiness ${input.aiFeed.agentScore}/100 · Feed ${input.aiFeed.feedScore}/100 · Site/app ${input.aiFeed.siteScore}/100 · Merchant ${input.aiFeed.merchantScore}/100 · Combined ${input.aiFeed.combinedScore}/100`,
      margin,
      y,
    );
    y += 5;
    doc.text(
      `Profile: ${input.aiFeed.siteKind} · Merchant format: ${input.aiFeed.merchantFormat} · Schema: ${input.aiFeed.schemaTypes.slice(0, 6).join(", ") || "none"}`,
      margin,
      y,
    );
    for (const note of input.aiFeed.parityNotes.slice(0, 3)) {
      y = ensureSpace(doc, y, 5);
      y += 4.5;
      doc.text(`Parity: ${note}`, margin, y);
    }
    y += 5;
    doc.text(
      `Agents can buy: ${input.aiFeed.agentCanBuy ? "Ready" : "Blocked"} · Protocols: ${input.aiFeed.protocolTargets.join(", ")} · Gaps: ${input.aiFeed.openFeedGaps}`,
      margin,
      y,
    );
    y += 5;
    for (const program of input.aiFeed.programs) {
      y = ensureSpace(doc, y, 5);
      doc.text(`${program.name}: ${program.score}/100`, margin, y);
      y += 4.5;
    }
    y += 4;
  }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("Category scores", margin, y);
  y += 6;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  for (const cat of categories) {
    y = ensureSpace(doc, y, 6);
    doc.text(
      `${cat.label}: ${cat.score}/100 (${cat.issueCount} open)`,
      margin,
      y,
    );
    y += 5;
  }
  y += 4;

  if (fixFirst.length) {
    y = ensureSpace(doc, y, 12);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("Fix these first", margin, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    fixFirst.forEach((issue, index) => {
      const block = [
        `${index + 1}. [${severityLabel(issue.severity)}] ${issue.title}`,
        issue.freeSummary,
      ].join("\n");
      const lines = wrapLines(doc, block, maxWidth);
      y = ensureSpace(doc, y, lines.length * 4.5 + 4);
      for (const line of lines) {
        doc.text(line, margin, y);
        y += 4.5;
      }
      y += 2;
    });
    y += 2;
  }

  if (passed.length) {
    y = ensureSpace(doc, y, 12);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("What you're already doing well", margin, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    for (const item of passed) {
      const lines = wrapLines(doc, `• ${item.title} — ${item.detail}`, maxWidth);
      y = ensureSpace(doc, y, lines.length * 4.5 + 2);
      for (const line of lines) {
        doc.text(line, margin, y);
        y += 4.5;
      }
      y += 1;
    }
    y += 3;
  }

  y = ensureSpace(doc, y, 12);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("Full problem list", margin, y);
  y += 6;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);

  for (const issue of rankFixFirst(input.issues)) {
    const block = [
      `[${severityLabel(issue.severity)}] ${issue.title}`,
      issue.freeSummary,
      `Why it matters: ${issue.rankingImpact}`,
      `What to fix: ${issue.unlockedFixText}`,
    ].join("\n");
    const lines = wrapLines(doc, block, maxWidth);
    y = ensureSpace(doc, y, lines.length * 4.5 + 6);
    for (const line of lines) {
      doc.text(line, margin, y);
      y += 4.5;
    }
    y += 4;
  }

  y = ensureSpace(doc, y, 28);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("Call ShelfSEO for the solution", margin, y);
  y += 6;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  const cta = [
    `Phone: ${companyContact.phone}`,
    `Email: ${companyContact.email}`,
    `Address: ${companyContact.addressLine}`,
    "Free full report of the problems. Call us for website development and SEO fixes.",
    "https://www.shelfseo.com/free-seo-report",
  ];
  for (const line of cta) {
    y = ensureSpace(doc, y, 5);
    doc.text(line, margin, y);
    y += 5;
  }

  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i += 1) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(120);
    doc.text(
      `ShelfSEO free SEO report · Page ${i} of ${pageCount}`,
      margin,
      doc.internal.pageSize.getHeight() - 8,
    );
  }

  const safeHost = hostname.replace(/[^a-z0-9.-]+/gi, "-");
  doc.save(`shelfseo-free-seo-report-${safeHost}.pdf`);
}
