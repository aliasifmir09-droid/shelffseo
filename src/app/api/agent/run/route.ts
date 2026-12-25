import { NextResponse } from "next/server";
import { runAgentPrompt } from "@/lib/agent/run-prompt";
import { productPageBefore } from "@/lib/fixtures/storefront-product";
import {
  fetchTopOrganicSerp,
  hasDataForSeoSecrets,
} from "@/lib/server/dataforseo";
import { clientIp, refuseCrossSiteWrite } from "@/lib/server/http-guard";
import {
  hasOpenRouterSecret,
  runOpenRouterAgent,
} from "@/lib/server/openrouter-agent";
import { allowPaidVendorSpend } from "@/lib/server/paid-vendor";
import { checkRateLimit } from "@/lib/server/rate-limit";

const MAX_BODY_BYTES = 120_000;

export async function POST(request: Request) {
  const blocked = refuseCrossSiteWrite(request);
  if (blocked) return blocked;

  const ip = clientIp(request);
  if (!await checkRateLimit(`agent:${ip}`, 10, 60 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Agent rate limit reached. Try again in an hour." },
      { status: 429 },
    );
  }

  const rawText = await request.text();
  if (rawText.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request body too large." }, { status: 413 });
  }

  let prompt = "";
  let autoApply = false;
  let targetKeyword = "";
  let keyword = "";
  let filePath = "app/products/[slug]/page.tsx";
  let sourceCode = "";
  let files: Array<{ path: string; content: string }> = [];
  let model: string | undefined;

  try {
    const body = JSON.parse(rawText || "{}") as {
      prompt?: string;
      autoApply?: boolean;
      targetKeyword?: string;
      keyword?: string;
      filePath?: string;
      sourceCode?: string;
      files?: Array<{ path: string; content: string }>;
      model?: string;
    };
    prompt = String(body.prompt || "").trim();
    autoApply = Boolean(body.autoApply);
    targetKeyword = String(body.targetKeyword || "").trim();
    keyword = String(body.keyword || targetKeyword || "").trim();
    filePath = String(body.filePath || filePath).trim().slice(0, 200);
    sourceCode = String(body.sourceCode || "").slice(0, 40_000);
    files = Array.isArray(body.files) ? body.files.slice(0, 3) : [];
    model = body.model;
  } catch {
    return NextResponse.json({ error: "Expected JSON body" }, { status: 400 });
  }

  if (!prompt) {
    return NextResponse.json({ error: "prompt is required" }, { status: 400 });
  }
  if (prompt.length > 4000) {
    return NextResponse.json({ error: "prompt too long" }, { status: 400 });
  }

  // Workspace UI may omit keyword/sourceCode — fill grounded Meridian defaults.
  if (!keyword) keyword = "waterproof trail running shoes";
  if (!sourceCode) sourceCode = productPageBefore;

  if (!hasOpenRouterSecret() || !allowPaidVendorSpend(request)) {
    const sample = await runAgentPrompt({ prompt, autoApply });
    return NextResponse.json({
      ...sample,
      mode: "demo",
      filePath,
      serpTop10: [],
    });
  }

  try {
    let serpSummary: Awaited<ReturnType<typeof fetchTopOrganicSerp>>["items"] =
      [];
    let serpCostUsd = 0;

    if (keyword && hasDataForSeoSecrets()) {
      const serp = await fetchTopOrganicSerp(keyword);
      serpSummary = serp.items;
      serpCostUsd = serp.costUsd;
    }

    const live = await runOpenRouterAgent({
      prompt,
      targetKeyword: keyword,
      targetFilePath: filePath,
      sourceCode,
      files,
      serpSummary,
      autoApply,
      model,
    });

    return NextResponse.json({
      ...live,
      mode: "live",
      filePath,
      serpTop10: serpSummary,
      serpCostUsd,
      patch: live.patches[0]
        ? {
            agentPlan: live.plan,
            summary: live.patches[0].title,
            boundProps: live.patches[0].groundedFields,
            beforeCode: live.patches[0].before,
            afterCode: live.patches[0].after,
          }
        : null,
      telemetry: {
        ...(typeof live.telemetry === "object" && live.telemetry
          ? live.telemetry
          : {}),
        serpCostUsd,
      },
    });
  } catch {
    const sample = await runAgentPrompt({ prompt, autoApply });
    return NextResponse.json({
      ...sample,
      mode: "demo",
      message: `${sample.message} (live agent unavailable — sample fallback)`,
    });
  }
}
