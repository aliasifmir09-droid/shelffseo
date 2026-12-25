import { NextResponse } from "next/server";
import { compileRankDiff } from "@/lib/rankdiff/compile";
import { loginRequiredResponse, readReportEmail } from "@/lib/server/free-report-access";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import { checkRateLimit } from "@/lib/server/rate-limit";

const MAX_BODY_BYTES = 8_000;

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;
  if (!(await readReportEmail())) return loginRequiredResponse();

  const ip = clientIp(request);
  if (!await checkRateLimit(`compile:${ip}`, 3)) {
    return NextResponse.json(
      { error: "Compile rate limit reached. Try again in an hour." },
      { status: 429 },
    );
  }

  const rawText = await request.text();
  if (rawText.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request body too large." }, { status: 413 });
  }

  let url = "";
  let autoApply = false;
  try {
    const body = JSON.parse(rawText || "{}") as {
      url?: string;
      autoApply?: boolean;
    };
    url = body.url?.trim() ?? "";
    autoApply = Boolean(body.autoApply);
  } catch {
    return NextResponse.json(
      { error: "Expected JSON body with url" },
      { status: 400 },
    );
  }

  if (!url) {
    return NextResponse.json({ error: "url is required" }, { status: 400 });
  }

  const result = await compileRankDiff({ url, autoApply });
  return NextResponse.json(result);
}
