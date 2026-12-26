import { NextResponse } from "next/server";
import { readCustomerSession } from "@/lib/auth/customer";
import { hasFullPackageAccess } from "@/lib/auth/package-access";
import { listAllCustomerReports, listCustomerReports } from "@/lib/auth/reports";
import { clientIp } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";
import {
  customerResearchUnlocked,
  isPaidResearchSlug,
} from "@/lib/tools/paid-lock";
import { runClientTool } from "@/lib/tools/run-client-tool";
import { normalizeWebsite } from "@/lib/tools/subscription";
import { runTool } from "@/lib/tools/run-tool";
import {
  readToolSubscription,
  saveToolResult,
} from "@/lib/tools/subscription";

function refuseCrossSiteWrite(request: Request): NextResponse | null {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") {
    return NextResponse.json(
      { error: "Cross-site writes are not allowed." },
      { status: 403 },
    );
  }
  return null;
}

type RouteContext = { params: Promise<{ slug: string }> };

async function refuseToolBurst(request: Request): Promise<NextResponse | null> {
  const ip = clientIp(request);
  if (!(await checkRateLimit(`tools:${ip}`, 40, 15 * 60 * 1000))) {
    return NextResponse.json(
      { error: "Too many tool refreshes. Try again shortly." },
      { status: 429 },
    );
  }
  return null;
}

function hostKey(raw: string) {
  const value = raw.trim();
  if (!value) return "";
  try {
    return new URL(value.startsWith("http") ? value : `https://${value}`)
      .hostname.replace(/^www\./, "")
      .toLowerCase();
  } catch {
    return value.replace(/^www\./, "").toLowerCase();
  }
}

async function refuseLockedResearch(slug: string) {
  if (!isPaidResearchSlug(slug)) return null;
  const session = await readCustomerSession().catch(() => null);
  if (await customerResearchUnlocked(session?.email)) return null;
  return NextResponse.json(
    {
      error: "The free scan shows the mistakes. Contact ShelfSEO for the solution.",
      code: "TOOLS_LOCKED",
      contactPath: "/contact",
    },
    { status: 402 },
  );
}

async function clientResult(slug: string, website = "") {
  const session = await readCustomerSession().catch(() => null);
  if (!session?.email) return null;
  const subscription = await readToolSubscription(session.email);
  const requested = hostKey(website);
  let target = "";
  if (subscription?.status === "active" && (!requested || hostKey(subscription.hostname) === requested)) {
    target = subscription.website;
  } else if (requested) {
    const reports = hasFullPackageAccess(session.email)
      ? await listAllCustomerReports(40).catch(() => [])
      : await listCustomerReports(session.email, 5).catch(() => []);
    const match = reports.find(
      (report) => hostKey(report.hostname || report.website) === requested,
    );
    target = match?.website || "";
    if (!target && hasFullPackageAccess(session.email)) {
      target = normalizeWebsite(website) || "";
    }
  } else if (hasFullPackageAccess(session.email)) {
    const reports = await listAllCustomerReports(1).catch(() => []);
    target = reports[0]?.website || "";
  }
  if (!target) return null;
  const payload = await runClientTool(slug, target);
  if (!payload) return null;
  await saveToolResult(session.email, target, payload);
  return payload;
}

export async function GET(request: Request, context: RouteContext) {
  const limited = await refuseToolBurst(request);
  if (limited) return limited;
  const { slug } = await context.params;
  const locked = await refuseLockedResearch(slug);
  if (locked) return locked;
  const live = await clientResult(slug);
  if (live) return NextResponse.json(live);
  const payload = await runTool(slug);
  if (!payload) {
    return NextResponse.json({ error: "Unknown tool" }, { status: 404 });
  }
  return NextResponse.json(payload);
}

export async function POST(request: Request, context: RouteContext) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;
  const limited = await refuseToolBurst(request);
  if (limited) return limited;

  const { slug } = await context.params;
  const locked = await refuseLockedResearch(slug);
  if (locked) return locked;
  let website = "";
  try {
    const body = (await request.json()) as { website?: string };
    website = String(body?.website || "");
  } catch {
    website = "";
  }
  const live = await clientResult(slug, website);
  if (live) {
    return NextResponse.json({
      ...live,
      refreshedAt: new Date().toISOString(),
    });
  }
  const payload = await runTool(slug);
  if (!payload) {
    return NextResponse.json({ error: "Unknown tool" }, { status: 404 });
  }
  return NextResponse.json({
    ...payload,
    refreshedAt: new Date().toISOString(),
  });
}
