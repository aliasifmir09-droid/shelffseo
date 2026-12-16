import type { AgentArtifact, AgentRunResult } from "@/lib/agent/run-prompt";
import type { CodePatch } from "@/lib/audit/types";
import type { SerpOrganic } from "@/lib/server/dataforseo";

export const OPENROUTER_MODEL_ALLOWLIST = [
  "anthropic/claude-sonnet-4",
  "anthropic/claude-3.7-sonnet",
  "anthropic/claude-3.5-sonnet",
  "openai/gpt-4o-mini",
  "openai/gpt-4o",
] as const;

export type AllowedOpenRouterModel =
  (typeof OPENROUTER_MODEL_ALLOWLIST)[number];

const ZERO_HALLUCINATION_SYSTEM_PROMPT = `
You are ShelfSEO, an AI coding + e-commerce SEO/GEO agent.
STRICT GROUND-TRUTH RULES:
1. NEVER invent or guess prices, currency, stock availability, SKUs, GTINs, shipping rules, or review ratings.
2. Bind all JSON-LD and metadata values strictly to existing storefront props/variables provided in context. If a field is missing, omit it or add a clear TODO comment—never fabricate numbers.
3. Single-product pages use Product + Offer JSON-LD rendered in initial HTML; collection pages use CollectionPage / ItemList (never single-product Product schema).
4. Keep code patches minimal, clean, and directly reviewable as BEFORE / AFTER diffs.
`.trim();

type LlmPatch = {
  filePath: string;
  summary: string;
  boundProps: string[];
  beforeCode: string;
  afterCode: string;
};

type LlmOutput = {
  agentPlan: string[];
  patches?: LlmPatch[];
  summary?: string;
  boundProps?: string[];
  beforeCode?: string;
  afterCode?: string;
};

export function hasOpenRouterSecret(): boolean {
  return Boolean(process.env.OPENROUTER_API_KEY);
}

export function resolveAllowedModel(
  requested?: string,
): AllowedOpenRouterModel {
  if (
    requested &&
    (OPENROUTER_MODEL_ALLOWLIST as readonly string[]).includes(requested)
  ) {
    return requested as AllowedOpenRouterModel;
  }
  return "anthropic/claude-sonnet-4";
}

export async function runOpenRouterAgent(input: {
  prompt: string;
  targetKeyword?: string;
  targetFilePath?: string;
  sourceCode?: string;
  files?: Array<{ path: string; content: string }>;
  serpSummary: SerpOrganic[];
  autoApply?: boolean;
  model?: string;
}): Promise<AgentRunResult & { telemetry?: unknown; serpTop10?: SerpOrganic[] }> {
  const openRouterKey = process.env.OPENROUTER_API_KEY;
  if (!openRouterKey) {
    throw new Error("Missing OPENROUTER_API_KEY");
  }

  const model = resolveAllowedModel(input.model);
  const storefrontFiles =
    input.sourceCode && input.targetFilePath
      ? [
          {
            path: input.targetFilePath.slice(0, 200),
            content: input.sourceCode.slice(0, 40_000),
          },
        ]
      : (input.files || [])
          .slice(0, 3)
          .map((f) => ({
            path: String(f.path || "").slice(0, 200),
            content: String(f.content || "").slice(0, 12_000),
          }))
          .filter((f) => f.path && f.content);

  const orRes = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${openRouterKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer":
        process.env.NEXT_PUBLIC_APP_URL || "https://shelfseo.com",
      "X-OpenRouter-Title": "ShelfSEO",
    },
    body: JSON.stringify({
      model,
      temperature: 0.1,
      messages: [
        { role: "system", content: ZERO_HALLUCINATION_SYSTEM_PROMPT },
        {
          role: "user",
          content: JSON.stringify({
            task: input.prompt,
            targetKeyword: input.targetKeyword || "",
            targetFilePath: input.targetFilePath || "",
            topSerpCompetitors: input.serpSummary,
            storefrontFiles,
            currentSourceCode: input.sourceCode
              ? input.sourceCode.slice(0, 40_000)
              : undefined,
          }),
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "shelfseo_workspace_output",
          strict: true,
          schema: {
            type: "object",
            properties: {
              agentPlan: { type: "array", items: { type: "string" } },
              summary: { type: "string" },
              boundProps: { type: "array", items: { type: "string" } },
              beforeCode: { type: "string" },
              afterCode: { type: "string" },
              patches: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    filePath: { type: "string" },
                    summary: { type: "string" },
                    boundProps: {
                      type: "array",
                      items: { type: "string" },
                    },
                    beforeCode: { type: "string" },
                    afterCode: { type: "string" },
                  },
                  required: [
                    "filePath",
                    "summary",
                    "boundProps",
                    "beforeCode",
                    "afterCode",
                  ],
                  additionalProperties: false,
                },
              },
            },
            required: ["agentPlan"],
            additionalProperties: false,
          },
        },
      },
    }),
  });

  if (!orRes.ok) {
    throw new Error("OpenRouter completion failed");
  }

  const orJson = (await orRes.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
    usage?: unknown;
    model?: string;
  };
  const rawContent = orJson?.choices?.[0]?.message?.content || "{}";
  const parsed = JSON.parse(rawContent) as LlmOutput;
  const status: CodePatch["status"] = input.autoApply ? "approved" : "pending";

  let patchList: LlmPatch[] = parsed.patches || [];
  if (
    !patchList.length &&
    parsed.beforeCode !== undefined &&
    parsed.afterCode !== undefined
  ) {
    patchList = [
      {
        filePath: input.targetFilePath || "app/products/[slug]/page.tsx",
        summary: parsed.summary || "ShelfSEO grounded patch",
        boundProps: parsed.boundProps || [],
        beforeCode: parsed.beforeCode,
        afterCode: parsed.afterCode,
      },
    ];
  }

  const patches: CodePatch[] = patchList.slice(0, 6).map((p, i) => ({
    id: `live-patch-${i}`,
    filePath: p.filePath,
    title: p.summary,
    rationale: p.summary,
    groundedFields: p.boundProps || [],
    before: p.beforeCode,
    after: p.afterCode,
    status,
  }));

  const artifacts: AgentArtifact[] = patches.map((p) => ({
    id: `ts-${p.id}`,
    kind: "typescript",
    path: p.filePath,
    title: p.title,
    language: "tsx",
    before: p.before,
    after: p.after,
    status,
    groundedFields: p.groundedFields,
  }));

  return {
    id: `agent_${Date.now().toString(36)}`,
    prompt: input.prompt,
    mode: input.autoApply ? "auto" : "plan",
    source: "openrouter",
    plan: parsed.agentPlan || [],
    artifacts,
    patches,
    message: input.autoApply
      ? "Live ShelfSEO agent approved grounded patches from SERP context."
      : "Live ShelfSEO plan ready — approve each patch (Auto-approve is OFF by default).",
    serpTop10: input.serpSummary,
    telemetry: {
      llmUsage: orJson?.usage || null,
      model: orJson?.model || model,
      serpCount: input.serpSummary.length,
    },
  };
}
