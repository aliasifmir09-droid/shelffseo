import { runAgentPrompt } from "@/lib/agent/run-prompt";
import type { AgentRunResult } from "@/lib/agent/run-prompt";
import { analyzeUrl } from "@/lib/url-test/analyze";
import type { UrlTestResult } from "@/lib/url-test/analyze";

export type RankDiffResult = {
  id: string;
  tagline: string;
  urlTest: UrlTestResult;
  agent: AgentRunResult;
  revolution: string[];
};

/**
 * ShelfSEO compile — free URL score → grounded TS + Python artifacts.
 * Competitors stop at reports; ShelfSEO ships reviewable code.
 */
export async function compileRankDiff(input: {
  url: string;
  autoApply?: boolean;
}): Promise<RankDiffResult> {
  const urlTest = await analyzeUrl(input.url);
  const prompt = [
    "ShelfSEO compile from free URL test.",
    `URL: ${urlTest.url || input.url}`,
    `Score: ${urlTest.score}.`,
    "Generate Product JSON-LD, metadata, internal links, and Python validators.",
    "Zero hallucination — bind price/SKU/availability to storefront props only.",
    "Full auto schema meta links python.",
  ].join(" ");

  const agent = await runAgentPrompt({
    prompt,
    autoApply: Boolean(input.autoApply),
  });

  return {
    id: `shelfseo_${Date.now().toString(36)}`,
    tagline: "URL → SEO/GEO score → grounded ShelfSEO code. No dashboard copy-paste.",
    urlTest,
    agent,
    revolution: [
      "First SEO product that ships reviewable storefront code, not a PDF.",
      "Commercial fields stay bound to live props — competitors invent copy; we refuse.",
      "TypeScript patches + Python validators in the same ShelfSEO run.",
      "Free URL test is the top of funnel; ShelfSEO compile is the close.",
    ],
  };
}
