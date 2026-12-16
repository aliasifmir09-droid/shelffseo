import { NextResponse } from "next/server";
import { runAudit } from "@/lib/audit/run-audit";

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

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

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
