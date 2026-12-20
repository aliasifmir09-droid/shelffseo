import { randomUUID } from "node:crypto";
import { sql } from "@/lib/db";
import { normalizeEmail } from "@/lib/auth/customer";
import { normalizeWebsite } from "@/lib/tools/subscription";
import type { GrowthFixStatus, GrowthIssue } from "@/lib/growth/fixes";

export type GrowthSite = {
  email: string;
  website: string;
  hostname: string;
  connectedAt: string;
  lastScanAt: string | null;
  lastScore: number | null;
};

export type GrowthFix = {
  issueId: string;
  title: string;
  detail: string;
  severity: string;
  fixText: string;
  status: GrowthFixStatus;
  updatedAt: string;
};

export type GrowthScan = {
  id: string;
  score: number | null;
  summary: string;
  createdAt: string;
};

function iso(value: string | Date | null | undefined) {
  if (!value) return null;
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
}

export async function readGrowthSite(email: string): Promise<GrowthSite | null> {
  const rows = await sql<{
    email: string;
    website: string;
    hostname: string;
    connected_at: string | Date;
    last_scan_at: string | Date | null;
    last_score: number | null;
  }>(
    `select email, website, hostname, connected_at, last_scan_at, last_score
     from customer_growth_sites where email = $1`,
    [normalizeEmail(email)],
  );
  const row = rows[0];
  if (!row) return null;
  return {
    email: row.email,
    website: row.website,
    hostname: row.hostname,
    connectedAt: iso(row.connected_at) || new Date().toISOString(),
    lastScanAt: iso(row.last_scan_at),
    lastScore: row.last_score,
  };
}

export async function connectGrowthSite(email: string, websiteRaw: string) {
  const website = normalizeWebsite(websiteRaw);
  if (!website) throw new Error("Enter a public website, like https://yourbrand.com");
  const hostname = new URL(website).hostname.replace(/^www\./, "");
  const owner = normalizeEmail(email);
  await sql(
    `insert into customer_growth_sites (email, website, hostname, connected_at, last_scan_at, last_score)
     values ($1, $2, $3, now(), null, null)
     on conflict (email) do update set
       website = excluded.website,
       hostname = excluded.hostname,
       connected_at = now(),
       last_scan_at = null,
       last_score = null`,
    [owner, website, hostname],
  );
  await sql(`delete from customer_growth_fixes where email = $1`, [owner]);
  return readGrowthSite(owner);
}

export async function listGrowthFixes(email: string): Promise<GrowthFix[]> {
  const rows = await sql<{
    issue_id: string;
    title: string;
    detail: string;
    severity: string;
    fix_text: string;
    status: string;
    updated_at: string | Date;
  }>(
    `select issue_id, title, detail, severity, fix_text, status, updated_at
     from customer_growth_fixes where email = $1
     order by updated_at desc`,
    [normalizeEmail(email)],
  );
  return rows.map((row) => ({
    issueId: row.issue_id,
    title: row.title,
    detail: row.detail,
    severity: row.severity,
    fixText: row.fix_text,
    status: (row.status as GrowthFixStatus) || "found",
    updatedAt: iso(row.updated_at) || new Date().toISOString(),
  }));
}

export async function listGrowthScans(email: string): Promise<GrowthScan[]> {
  const rows = await sql<{
    id: string;
    score: number | null;
    summary: string;
    created_at: string | Date;
  }>(
    `select id, score, summary, created_at
     from customer_growth_scans where email = $1
     order by created_at desc limit 8`,
    [normalizeEmail(email)],
  );
  return rows.map((row) => ({
    id: row.id,
    score: row.score,
    summary: row.summary,
    createdAt: iso(row.created_at) || new Date().toISOString(),
  }));
}

export async function markGrowthFixApplied(email: string, issueId: string) {
  const owner = normalizeEmail(email);
  const rows = await sql<{ issue_id: string }>(
    `update customer_growth_fixes
     set status = 'applied', updated_at = now()
     where email = $1 and issue_id = $2 and status in ('found', 'returned', 'applied')
     returning issue_id`,
    [owner, issueId],
  );
  return rows.length > 0;
}

export async function saveGrowthScan(input: {
  email: string;
  website: string;
  score: number | null;
  summary: string;
  issues: GrowthIssue[];
  fixes: Array<GrowthIssue & { fixText: string }>;
}) {
  const owner = normalizeEmail(input.email);
  const previous = await listGrowthFixes(owner);
  const previousById = new Map(previous.map((fix) => [fix.issueId, fix]));
  const openIds = new Set(
    input.fixes.filter((fix) => fix.severity !== "pass").map((fix) => fix.id),
  );

  for (const fix of input.fixes) {
    if (fix.severity === "pass" || fix.id === "live-ok") continue;
    const prior = previousById.get(fix.id);
    let status: GrowthFixStatus = "found";
    if (prior?.status === "verified") status = "returned";
    else if (prior?.status === "applied") status = "applied";
    else if (prior?.status === "returned") status = "returned";
    await sql(
      `insert into customer_growth_fixes
        (email, issue_id, title, detail, severity, fix_text, status, first_seen_at, updated_at)
       values ($1, $2, $3, $4, $5, $6, $7, now(), now())
       on conflict (email, issue_id) do update set
         title = excluded.title,
         detail = excluded.detail,
         severity = excluded.severity,
         fix_text = excluded.fix_text,
         status = excluded.status,
         updated_at = now()`,
      [owner, fix.id, fix.title, fix.detail, fix.severity, fix.fixText, status],
    );
  }

  const crawlFailed = input.issues.some((issue) => issue.id === "crawl-failed");
  for (const prior of previous) {
    if (crawlFailed) continue;
    if (openIds.has(prior.issueId)) continue;
    if (prior.status === "verified") continue;
    await sql(
      `update customer_growth_fixes
       set status = 'verified', updated_at = now()
       where email = $1 and issue_id = $2`,
      [owner, prior.issueId],
    );
  }

  await sql(
    `insert into customer_growth_scans (id, email, website, score, summary, issues_json)
     values ($1, $2, $3, $4, $5, $6)`,
    [
      randomUUID(),
      owner,
      input.website,
      input.score,
      input.summary,
      JSON.stringify(input.issues),
    ],
  );
  await sql(
    `update customer_growth_sites
     set last_scan_at = now(), last_score = $2
     where email = $1`,
    [owner, input.score],
  );
}
