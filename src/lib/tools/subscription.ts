import { sql } from "@/lib/db";
import { normalizeEmail } from "@/lib/auth/customer";
import type { ToolPayload } from "@/lib/tools/sample-data";

export type ToolSubscription = {
  email: string;
  website: string;
  hostname: string;
  status: "requested" | "active";
  requestedAt: string;
  activatedAt: string | null;
};

function hostnameOf(website: string) {
  try {
    return new URL(website.startsWith("http") ? website : `https://${website}`).hostname.replace(
      /^www\./,
      "",
    );
  } catch {
    return website.replace(/^www\./, "");
  }
}

export function normalizeWebsite(raw: string): string | null {
  const value = raw.trim();
  if (!value) return null;
  try {
    const url = new URL(value.startsWith("http") ? value : `https://${value}`);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (!url.hostname.includes(".")) return null;
    url.hash = "";
    return url.toString();
  } catch {
    return null;
  }
}

function mapSubscription(row: {
  email: string;
  website: string;
  hostname: string;
  status: string;
  requested_at: string | Date;
  activated_at: string | Date | null;
}): ToolSubscription {
  return {
    email: row.email,
    website: row.website,
    hostname: row.hostname,
    status: row.status === "active" ? "active" : "requested",
    requestedAt: new Date(row.requested_at).toISOString(),
    activatedAt: row.activated_at ? new Date(row.activated_at).toISOString() : null,
  };
}

export async function readToolSubscription(email: string): Promise<ToolSubscription | null> {
  const rows = await sql<{
    email: string;
    website: string;
    hostname: string;
    status: string;
    requested_at: string | Date;
    activated_at: string | Date | null;
  }>(
    `select email, website, hostname, status, requested_at, activated_at
     from customer_tool_subscriptions
     where email = $1
     limit 1`,
    [normalizeEmail(email)],
  );
  return rows[0] ? mapSubscription(rows[0]) : null;
}

export async function requestToolSubscription(email: string, website: string) {
  const normalized = normalizeWebsite(website);
  if (!normalized) throw new Error("Enter a public website, such as https://example.com.");
  const cleanEmail = normalizeEmail(email);
  await sql(
    `insert into customer_tool_subscriptions (email, website, hostname, status, requested_at, activated_at)
     values ($1, $2, $3, 'requested', now(), null)
     on conflict (email) do update set
       website = excluded.website,
       hostname = excluded.hostname,
       status = case
         when customer_tool_subscriptions.status = 'active' then 'active'
         else 'requested'
       end,
       requested_at = now()`,
    [cleanEmail, normalized, hostnameOf(normalized)],
  );
  return readToolSubscription(cleanEmail);
}

export async function activateToolSubscription(email: string) {
  const cleanEmail = normalizeEmail(email);
  const rows = await sql<{ email: string }>(
    `update customer_tool_subscriptions
     set status = 'active', activated_at = now()
     where email = $1
     returning email`,
    [cleanEmail],
  );
  if (!rows[0]) return null;
  return readToolSubscription(cleanEmail);
}

export async function listToolSubscriptions() {
  const rows = await sql<{
    email: string;
    website: string;
    hostname: string;
    status: string;
    requested_at: string | Date;
    activated_at: string | Date | null;
  }>(
    `select email, website, hostname, status, requested_at, activated_at
     from customer_tool_subscriptions
     order by requested_at desc
     limit 100`,
  );
  return rows.map(mapSubscription);
}

export async function saveToolResult(email: string, website: string, payload: ToolPayload) {
  await sql(
    `insert into customer_tool_results (email, slug, website, source, payload_json, updated_at)
     values ($1, $2, $3, $4, $5, now())
     on conflict (email, slug) do update set
       website = excluded.website,
       source = excluded.source,
       payload_json = excluded.payload_json,
       updated_at = now()`,
    [normalizeEmail(email), payload.slug, website, payload.source, JSON.stringify(payload)],
  );
}

export async function readToolResult(email: string, slug: string): Promise<ToolPayload | null> {
  const rows = await sql<{ payload_json: string }>(
    `select payload_json from customer_tool_results where email = $1 and slug = $2 limit 1`,
    [normalizeEmail(email), slug],
  );
  if (!rows[0]) return null;
  try {
    return JSON.parse(rows[0].payload_json) as ToolPayload;
  } catch {
    return null;
  }
}

export async function listToolResults(email: string) {
  const rows = await sql<{
    slug: string;
    website: string;
    source: string;
    payload_json: string;
    updated_at: string | Date;
  }>(
    `select slug, website, source, payload_json, updated_at
     from customer_tool_results
     where email = $1
     order by updated_at desc`,
    [normalizeEmail(email)],
  );
  return rows.map((row) => {
    let title = row.slug;
    try {
      title = (JSON.parse(row.payload_json) as ToolPayload).title || row.slug;
    } catch {
      title = row.slug;
    }
    return {
      slug: row.slug,
      title,
      website: row.website,
      source: row.source,
      updatedAt: new Date(row.updated_at).toISOString(),
    };
  });
}
