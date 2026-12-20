import { NextResponse } from "next/server";
import { loginRequiredResponse, readReportEmail } from "@/lib/server/free-report-access";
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

export async function GET(_request: Request, context: RouteContext) {
  if (!(await readReportEmail())) return loginRequiredResponse();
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
  if (!(await readReportEmail())) return loginRequiredResponse();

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
