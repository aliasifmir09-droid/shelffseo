import { randomUUID } from "node:crypto";
import { sql } from "@/lib/db";
import type { LeadIngestInput, OpsCase, OpsIssue, OpsStatus } from "@/lib/ops/types";

type CaseRow = {
  id: string;
  created_at: string | Date;
  updated_at: string | Date;
  status: string;
  priority: string;
  source: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  website: string;
  city_state: string;
  service: string;
  business_type: string;
  budget: string;
  timeline: string;
  intent: string;
  path: string;
  message: string;
  score: number | null;
  scan_mode: string;
  issues_json: string;
  notes: string;
  last_scan_at: string | Date | null;
};

function iso(value: string | Date | null | undefined) {
  if (!value) return null;
  if (value instanceof Date) return value.toISOString();
  return new Date(value).toISOString();
}

function mapRow(row: CaseRow): OpsCase {
  let issues: OpsIssue[] = [];
  try {
    issues = JSON.parse(row.issues_json || "[]") as OpsIssue[];
  } catch {
    issues = [];
  }
  return {
    id: row.id,
    createdAt: iso(row.created_at) || new Date().toISOString(),
    updatedAt: iso(row.updated_at) || new Date().toISOString(),
    status: row.status as OpsStatus,
    priority: (row.priority as OpsCase["priority"]) || "normal",
    source: row.source,
    name: row.name,
    company: row.company,
    email: row.email,
    phone: row.phone,
    website: row.website,
    cityState: row.city_state,
    service: row.service,
    businessType: row.business_type,
    budget: row.budget,
    timeline: row.timeline,
    intent: row.intent,
    path: row.path,
    message: row.message,
    score: row.score,
    scanMode: row.scan_mode,
    issues,
    notes: row.notes,
    lastScanAt: iso(row.last_scan_at),
  };
}

export async function listOpsCases(limit = 80): Promise<OpsCase[]> {
  const rows = await sql<CaseRow>(
    `select * from ops_cases order by updated_at desc limit $1`,
    [limit],
  );
  return rows.map(mapRow);
}

export function customerVisibleCase(opsCase: OpsCase): OpsCase {
  return { ...opsCase, notes: "" };
}

export async function listOpsCasesByEmail(
  email: string,
  limit = 40,
): Promise<OpsCase[]> {
  const rows = await sql<CaseRow>(
    `select * from ops_cases
     where lower(email) = lower($1)
     order by updated_at desc
     limit $2`,
    [email.trim(), limit],
  );
  return rows.map(mapRow);
}

export async function getOpsCase(id: string): Promise<OpsCase | null> {
  const rows = await sql<CaseRow>(`select * from ops_cases where id = $1`, [id]);
  return rows[0] ? mapRow(rows[0]) : null;
}

export async function createOpsCaseFromLead(
  lead: LeadIngestInput,
): Promise<OpsCase> {
  const id = `ops_${randomUUID().replace(/-/g, "").slice(0, 16)}`;
  const source = lead.path || lead.intent || "contact";
  const priority =
    source === "callback" || source === "compare-unlock" ? "high" : "normal";

  await sql(
    `insert into ops_cases (
      id, status, priority, source, name, company, email, phone, website,
      city_state, service, business_type, budget, timeline, intent, path, message
    ) values (
      $1,'detected',$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16
    )`,
    [
      id,
      priority,
      source,
      lead.name || "",
      lead.company || "",
      lead.email || "",
      lead.phone || "",
      lead.website || "",
      lead.cityState || "",
      lead.service || "",
      lead.businessType || "",
      lead.budget || "",
      lead.timeline || "",
      lead.intent || "",
      lead.path || "",
      lead.message || "",
    ],
  );

  return (await getOpsCase(id))!;
}

export async function updateOpsCase(
  id: string,
  patch: {
    status?: OpsStatus;
    priority?: OpsCase["priority"];
    notes?: string;
    score?: number | null;
    scanMode?: string;
    issues?: OpsIssue[];
    lastScanAt?: string | null;
    name?: string;
    company?: string;
    email?: string;
    phone?: string;
    website?: string;
    cityState?: string;
    service?: string;
    businessType?: string;
    budget?: string;
    timeline?: string;
    message?: string;
  },
): Promise<OpsCase | null> {
  const current = await getOpsCase(id);
  if (!current) return null;

  const next = {
    status: patch.status ?? current.status,
    priority: patch.priority ?? current.priority,
    notes: patch.notes ?? current.notes,
    score: patch.score === undefined ? current.score : patch.score,
    scanMode: patch.scanMode ?? current.scanMode,
    issues: patch.issues ?? current.issues,
    lastScanAt:
      patch.lastScanAt === undefined ? current.lastScanAt : patch.lastScanAt,
    name: patch.name ?? current.name,
    company: patch.company ?? current.company,
    email: patch.email ?? current.email,
    phone: patch.phone ?? current.phone,
    website: patch.website ?? current.website,
    cityState: patch.cityState ?? current.cityState,
    service: patch.service ?? current.service,
    businessType: patch.businessType ?? current.businessType,
    budget: patch.budget ?? current.budget,
    timeline: patch.timeline ?? current.timeline,
    message: patch.message ?? current.message,
  };

  await sql(
    `update ops_cases set
      status = $2,
      priority = $3,
      notes = $4,
      score = $5,
      scan_mode = $6,
      issues_json = $7,
      last_scan_at = $8,
      name = $9,
      company = $10,
      email = $11,
      phone = $12,
      website = $13,
      city_state = $14,
      service = $15,
      business_type = $16,
      budget = $17,
      timeline = $18,
      message = $19,
      updated_at = now()
    where id = $1`,
    [
      id,
      next.status,
      next.priority,
      next.notes,
      next.score,
      next.scanMode,
      JSON.stringify(next.issues),
      next.lastScanAt,
      next.name,
      next.company,
      next.email,
      next.phone,
      next.website,
      next.cityState,
      next.service,
      next.businessType,
      next.budget,
      next.timeline,
      next.message,
    ],
  );

  return getOpsCase(id);
}

export async function ensureSeedCases() {
  const existing = await sql<{ count: string }>(
    `select count(*)::text as count from ops_cases`,
  );
  if (Number(existing[0]?.count || 0) > 0) return;

  const samples: LeadIngestInput[] = [
    {
      path: "callback",
      intent: "call-request",
      name: "Jordan Lee",
      company: "Harbor Dental",
      email: "jordan@harbordental.example",
      phone: "9175550101",
      website: "https://www.petalswift.com/",
      cityState: "New York, NY",
      service: "Local SEO",
      message: "Need Maps + borough pages fixed this month.",
    },
    {
      path: "compare-unlock",
      intent: "competitor-compare",
      name: "Sam Rivera",
      company: "Rivera Law",
      email: "sam@riveralaw.example",
      website: "https://www.stevdanprints.com/",
      cityState: "Manhattan, NY",
      service: "Competitor compare unlock",
      message: "https://example-competitor.com",
    },
  ];

  for (const sample of samples) {
    await createOpsCaseFromLead(sample);
  }
}
