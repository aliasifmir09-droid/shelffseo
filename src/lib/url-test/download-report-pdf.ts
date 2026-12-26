import { jsPDF } from "jspdf";
import type { ScanIssueItem } from "@/components/url-test/scan-results-panel";
import { companyContact } from "@/lib/content/company-contact";
import type { AiFeedSummary } from "@/lib/url-test/ai-feed-summary";
import type { LiveEvidenceReport } from "@/lib/url-test/live-evidence";
import type { PagePreview } from "@/lib/url-test/page-preview";
import type { CustomerDomainSnapshot } from "@/lib/auth/reports";
import {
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
  snapshot?: CustomerDomainSnapshot | null;
}) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 16;
  const maxWidth = pageWidth - margin * 2;
  let y = 18;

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
  doc.text("ShelfSEO — Domain overview", margin, y);
  y += 8;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(80);
  doc.text(`Generated ${date}`, margin, y);
  y += 5;
  doc.text(
    input.isSampleMode ? "Mode: Sample / demo" : "Mode: Live crawl",
    margin,
    y,
  );
  y += 7;

  doc.setTextColor(0);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text(`Site score: ${input.score}/100`, margin, y);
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

  if (input.snapshot) {
    y = ensureSpace(doc, y, 24);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("Google overview", margin, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(
      `Organic keywords: ${input.snapshot.organicKeywords ?? "—"}  ·  Organic traffic: ${input.snapshot.estimatedTraffic ?? "—"}  ·  Top 3: ${input.snapshot.top3 ?? "—"}  ·  First page: ${input.snapshot.top10 ?? "—"}`,
      margin,
      y,
    );
    y += 5;
    doc.text(
      `Page 2: ${input.snapshot.page2 ?? "—"}  ·  Paid traffic: ${input.snapshot.paidTraffic ?? "—"}  ·  Paid keywords: ${input.snapshot.paidKeywords ?? "—"}  ·  Referring domains: ${input.snapshot.referringDomains ?? "—"}  ·  Backlinks: ${input.snapshot.backlinks ?? "—"}`,
      margin,
      y,
    );
    y += 5;
    doc.text("These Google figures are estimates, not Search Console clicks.", margin, y);
    y += 8;
    if (input.snapshot.keywords.length) {
      doc.setFont("helvetica", "bold");
      doc.text("Top searches", margin, y);
      y += 6;
      doc.setFont("helvetica", "normal");
      for (const row of input.snapshot.keywords) {
        y = ensureSpace(doc, y, 6);
        for (const line of wrapLines(
          doc,
          `${row.keyword}  ·  place ${row.position ?? "—"}  ·  ${row.volume ?? "—"} monthly searches${row.url ? `  ·  ${row.liveUrl || row.url}` : ""}`,
          maxWidth,
        )) {
          y = ensureSpace(doc, y, 5);
          doc.text(line, margin, y);
          y += 4.5;
        }
        y -= 4.5;
        y += 5;
      }
      y += 3;
    }
  }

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

  if (input.liveEvidence?.performance.mode === "live" && input.liveEvidence.performance.performanceScore != null) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(
      `Phone speed: ${input.liveEvidence.performance.performanceScore}/100`,
      margin,
      y,
    );
    y += 8;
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
    "https://www.shelfseo.com/free-seo-checker",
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
