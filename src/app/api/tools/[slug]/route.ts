import { NextResponse } from "next/server";
import { clientIp } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";
import { runTool } from "@/lib/tools/run-tool";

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

function refuseToolBurst(request: Request): NextResponse | null {
  const ip = clientIp(request);
  if (!checkRateLimit(`tools:${ip}`, 40, 15 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many tool refreshes. Try again shortly." },
      { status: 429 },
    );
  }
  return null;
}

export async function GET(request: Request, context: RouteContext) {
  const limited = refuseToolBurst(request);
  if (limited) return limited;
  const { slug } = await context.params;
  const payload = await runTool(slug);
  if (!payload) {
    return NextResponse.json({ error: "Unknown tool" }, { status: 404 });
  }
  return NextResponse.json(payload);
}

export async function POST(request: Request, context: RouteContext) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;
  const limited = refuseToolBurst(request);
  if (limited) return limited;

  const { slug } = await context.params;
  const payload = await runTool(slug);
  if (!payload) {
    return NextResponse.json({ error: "Unknown tool" }, { status: 404 });
  }
  return NextResponse.json({
    ...payload,
    refreshedAt: new Date().toISOString(),
  });
}
