import { NextResponse } from "next/server";
import { runAudit } from "@/lib/audit/run-audit";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { VENDOR_RATE, checkRateLimit } from "@/lib/server/rate-limit";

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const ip = clientIp(request);
  if (!await checkRateLimit(`audit:${ip}`, VENDOR_RATE.audit.max, VENDOR_RATE.audit.windowMs)) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Try again in an hour." },
      { status: 429 },
    );
  }

  let productSlug: string | undefined;
  try {
    const body = (await request.json()) as { productSlug?: string };
    productSlug = body.productSlug;
  } catch {
    // empty body is fine — sample product is the default
  }

  const audit = await runAudit({ productSlug });
  return NextResponse.json(audit);
}

export async function GET() {
  const audit = await runAudit();
  return NextResponse.json(audit);
}
