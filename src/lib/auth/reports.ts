import { randomUUID } from "node:crypto";
import { sql } from "@/lib/db";
import { normalizeEmail } from "@/lib/auth/customer";
import type { OpsIssue } from "@/lib/ops/types";
import type { PerformanceEvidence } from "@/lib/url-test/pagespeed";
import { DOMAIN_SNAPSHOT_VERSION } from "@/lib/account/snapshot-version";

export { DOMAIN_SNAPSHOT_VERSION };

export type CustomerCompareScan = {
  website: string;
  hostname: string;
  score: number;
  summary: string;
  openIssues: number;
  issues: { id?: string; title: string; severity: string; detail: string }[];
  scannedAt: string;
  phoneSpeed?: number | null;
  pageCheckVersion?: number;
};

export type CustomerDomainSnapshot = {
  hostname: string;
  fetchedAt: string;
  organicKeywords: number | null;
  estimatedTraffic: number | null;
  top3: number | null;
  top10: number | null;
  page2: number | null;
  afterPage2: number | null;
  paidKeywords: number | null;
  paidTraffic: number | null;
  referringDomains: number | null;
  referringPages: number | null;
  backlinks: number | null;
  keywords: {
    keyword: string;
    position: number | null;
    volume: number | null;
    cpc?: number | null;
    url: string;
    liveUrl?: string;
    noindex?: boolean;
    pageMentionsQuery?: boolean | null;
  }[];
  closestKeywords?: {
    keyword: string;
    position: number | null;
    volume: number | null;
    cpc?: number | null;
    url: string;
    liveUrl?: string;
    noindex?: boolean;
    pageMentionsQuery?: boolean | null;
  }[];
  history?: {
    month: string;
    organicKeywords: number | null;
    estimatedTraffic: number | null;
  }[];
  trafficChange?: number | null;
  keywordsChange?: number | null;
  referringDomainRows?: {
    domain: string;
    backlinks: number | null;
    country?: string;
  }[];
  anchors?: {
    anchor: string;
    domains: number | null;
    backlinks: number | null;
  }[];
  note: string;
  order?: "volume";
  version?: number;
};

export type CustomerReportDetails = {
  performance?: PerformanceEvidence | null;
  nextSteps?: string[];
  scannedAt?: string;
  fixNotes?: string;
  fixStatus?: "detected" | "in_progress" | "fixed" | "verified";
  compareScan?: CustomerCompareScan;
  domainSnapshot?: CustomerDomainSnapshot;
  pageCheckedAt?: string;
  pageScore?: number | null;
  pageCheckVersion?: number;
  pagesChecked?: number;
  linksChecked?: number;
  sitemapPages?: number;
  checkedPages?: {
    url: string;
    status: number | null;
    title: string | null;
    h1Count: number;
    missingAlt: number;
  }[];
  pagePreview?: {
    title: string;
    description: string;
    displayUrl: string;
  };
};

export type CustomerReport = {
  id: string;
  email: string;
  website: string;
  hostname: string;
  score: number | null;
  mode: string;
  source: string;
  summary: string;
  issues: OpsIssue[];
  details: CustomerReportDetails;
  opsCaseId: string | null;
  createdAt: string;
};

type ReportRow = {
  id: string;
  email: string;
  website: string;
  hostname: string;
  score: number | null;
  mode: string;
  source: string;
  summary: string;
  issues_json: string;
  details_json?: string | null;
  ops_case_id: string | null;
  created_at: string | Date;
};

function mapRow(row: ReportRow): CustomerReport {
  let issues: OpsIssue[] = [];
  try {
    issues = JSON.parse(row.issues_json || "[]") as OpsIssue[];
  } catch {
    issues = [];
  }
  let details: CustomerReportDetails = {};
  try {
    details = JSON.parse(row.details_json || "{}") as CustomerReportDetails;
  } catch {
    details = {};
  }
  return {
    id: row.id,
    email: row.email,
    website: row.website,
    hostname: row.hostname,
    score: row.score,
    mode: row.mode,
    source: row.source,
    summary: row.summary,
    issues,
    details,
    opsCaseId: row.ops_case_id,
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : new Date(row.created_at).toISOString(),
  };
}

function hostnameOf(website: string) {
  try {
    return new URL(
      website.startsWith("http") ? website : `https://${website}`,
    ).hostname;
  } catch {
    return website;
  }
}

export async function saveCustomerReport(input: {
  email: string;
  website: string;
  score?: number | null;
  mode?: string;
  source?: string;
  summary?: string;
  issues?: OpsIssue[];
  details?: CustomerReportDetails;
  opsCaseId?: string | null;
}): Promise<CustomerReport> {
  const id = `rpt_${randomUUID().replace(/-/g, "").slice(0, 16)}`;
  const email = normalizeEmail(input.email);
  const website = input.website.trim();
  const hostname = hostnameOf(website);
  await sql(
    `insert into customer_reports (
      id, email, website, hostname, score, mode, source, summary, issues_json, details_json, ops_case_id
    ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
    [
      id,
      email,
      website,
      hostname,
      input.score ?? null,
      input.mode || "",
      input.source || "scan",
      input.summary || "",
      JSON.stringify(input.issues || []),
      JSON.stringify(input.details || {}),
      input.opsCaseId || null,
    ],
  );
  const rows = await sql<ReportRow>(
    `select * from customer_reports where id = $1`,
    [id],
  );
  return mapRow(rows[0]!);
}

export async function listCustomerReports(
  email: string,
  limit = 40,
): Promise<CustomerReport[]> {
  const rows = await sql<ReportRow>(
    `select * from customer_reports
     where lower(email) = lower($1)
     order by created_at desc
     limit $2`,
    [normalizeEmail(email), limit],
  );
  return rows.map(mapRow);
}

export async function listAllCustomerReports(
  limit = 80,
): Promise<CustomerReport[]> {
  const rows = await sql<ReportRow>(
    `select * from customer_reports
     order by created_at desc
     limit $1`,
    [limit],
  );
  return rows.map(mapRow);
}

export async function getCustomerReport(
  id: string,
): Promise<CustomerReport | null> {
  const rows = await sql<ReportRow>(
    `select * from customer_reports where id = $1 limit 1`,
    [id],
  );
  return rows[0] ? mapRow(rows[0]) : null;
}

export async function updateCustomerReportFix(
  id: string,
  patch: {
    score?: number | null;
    summary?: string;
    issues?: OpsIssue[];
    details?: CustomerReportDetails;
    email?: string;
    website?: string;
  },
): Promise<CustomerReport | null> {
  const current = await getCustomerReport(id);
  if (!current) return null;
  const issues = patch.issues ?? current.issues;
  const details = { ...current.details, ...(patch.details || {}) };
  const email = patch.email?.trim()
    ? normalizeEmail(patch.email)
    : current.email;
  const website = patch.website?.trim() || current.website;
  await sql(
    `update customer_reports
     set score = $2,
         summary = $3,
         issues_json = $4,
         details_json = $5,
         email = $6,
         website = $7,
         hostname = $8
     where id = $1`,
    [
      id,
      patch.score === undefined ? current.score : patch.score,
      patch.summary ?? current.summary,
      JSON.stringify(issues),
      JSON.stringify(details),
      email,
      website,
      hostnameOf(website),
    ],
  );
  return getCustomerReport(id);
}
