import { NextResponse } from "next/server";
import { CUSTOMER_KEYWORD_FINDS_PER_DAY } from "@/lib/account/report-cap";
import { findKeywords } from "@/lib/account/seo-lookup";
import { readCustomerSession } from "@/lib/auth/customer";
import { hasFullPackageAccess } from "@/lib/auth/package-access";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const session = await readCustomerSession().catch(() => null);
  if (!session?.email) {
    return NextResponse.json(
      { error: "Log in to find keywords.", code: "UNAUTHORIZED" },
      { status: 401 },
    );
  }

  const company = hasFullPackageAccess(session.email);
  const ip = clientIp(request);
  if (
    !(await checkRateLimit(
      `keyword-find:${session.email}`,
      company ? 80 : CUSTOMER_KEYWORD_FINDS_PER_DAY,
      24 * 60 * 60 * 1000,
    )) ||
    !(await checkRateLimit(`keyword-find-ip:${ip}`, company ? 120 : 20, 24 * 60 * 60 * 1000))
  ) {
    return NextResponse.json(
      { error: "This login has used its keyword searches for today." },
      { status: 429 },
    );
  }

  let keyword = "";
  try {
    const body = (await request.json()) as { keyword?: string };
    keyword = String(body.keyword || "").trim().slice(0, 80);
  } catch {
    keyword = "";
  }
  if (keyword.length < 2) {
    return NextResponse.json({ error: "Enter a search phrase." }, { status: 400 });
  }

  try {
    const result = await findKeywords(keyword);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 503 });
    }
    return NextResponse.json(result);
  } catch (error) {
    console.error("[account/keyword-find]", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "The keyword search could not finish." }, { status: 502 });
  }
}
