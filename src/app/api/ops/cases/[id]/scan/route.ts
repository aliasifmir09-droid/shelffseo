import { NextResponse } from "next/server";
import { getOpsCase } from "@/lib/ops/cases";
import { autoScanOpsCase } from "@/lib/ops/auto-scan";
import { readOpsSessionOk, refuseOpsUnauthorized } from "@/lib/ops/auth";
import { refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { clientIp } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";

type Ctx = { params: Promise<{ id: string }> };

export async function POST(request: Request, ctx: Ctx) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;
  if (!(await readOpsSessionOk())) return refuseOpsUnauthorized();

  const ip = clientIp(request);
  if (!await checkRateLimit(`ops-scan:${ip}`, 20)) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  const { id } = await ctx.params;
  const current = await getOpsCase(id);
  if (!current) {
    return NextResponse.json({ error: "Case not found" }, { status: 404 });
  }
  if (!current.website.trim()) {
    return NextResponse.json(
      { error: "Case has no website to scan" },
      { status: 400 },
    );
  }

  const updated = await autoScanOpsCase(id, current.website);
  return NextResponse.json({ ok: true, case: updated });
}
