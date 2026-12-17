import type { AgentReadinessReport } from "@/lib/agent-ready/types";
import type { AgenticFeedReport } from "@/lib/agentic/feed-validator";
import type { AiSiteProfile } from "@/lib/url-test/ai-site-profile";
import type { MerchantFeedReport } from "@/lib/url-test/merchant-feed";

export type AiFeedSummary = {
  agentScore: number;
  feedScore: number;
  siteScore: number;
  merchantScore: number;
  combinedScore: number;
  agentCanBuy: boolean;
  protocolTargets: ("UCP" | "ACP")[];
  programs: { name: string; score: number }[];
  openFeedGaps: number;
  siteKind: AiSiteProfile["kind"] | "unknown";
  schemaTypes: string[];
  merchantFormat: MerchantFeedReport["format"] | "none";
  parityNotes: string[];
  mode: "sample" | "live" | "demo";
};

/** Roll up agent readiness + agentic feed + site/app AI + merchant feed. */
export function buildAiFeedSummary(input: {
  agentReady?: AgentReadinessReport | null;
  feed?: AgenticFeedReport | null;
  aiProfile?: AiSiteProfile | null;
  merchantFeed?: MerchantFeedReport | null;
}): AiFeedSummary | null {
  if (
    !input.agentReady &&
    !input.feed &&
    !input.aiProfile &&
    !input.merchantFeed
  ) {
    return null;
  }

  const agentScore = input.agentReady?.agentReadinessScore ?? 0;
  const feedScore = input.feed?.readinessScore ?? 0;
  const siteScore = input.aiProfile?.score ?? 0;
  const merchantScore = input.merchantFeed?.score ?? 0;
  const parts = [agentScore, feedScore, siteScore, merchantScore].filter(
    (n) => n > 0,
  );
  const combinedScore = parts.length
    ? Math.round(parts.reduce((a, b) => a + b, 0) / parts.length)
    : 0;

  const openFeedGaps =
    (input.feed?.checks.filter((c) => c.status !== "pass").length ?? 0) +
    (input.aiProfile?.issues.filter((i) => i.status !== "pass").length ?? 0) +
    (input.merchantFeed?.issues.filter((i) => i.status !== "pass").length ?? 0);

  const mode: AiFeedSummary["mode"] =
    input.agentReady?.mode === "live" ||
    input.feed?.mode === "live" ||
    input.aiProfile?.mode === "live" ||
    input.merchantFeed?.mode === "live"
      ? "live"
      : input.feed?.mode === "sample"
        ? "sample"
        : "demo";

  const programs = [...(input.feed?.programs ?? [])];
  if (input.aiProfile) {
    const label =
      input.aiProfile.kind === "app"
        ? "App / SoftwareApplication"
        : input.aiProfile.kind === "website"
          ? "Website / Local+Service"
          : input.aiProfile.kind === "mixed"
            ? "Mixed web + app"
            : "Commerce schema";
    programs.push({ name: label, score: input.aiProfile.score });
  }
  if (input.merchantFeed) {
    programs.push({
      name: "Merchant / ACP file",
      score: input.merchantFeed.score,
    });
  }

  return {
    agentScore,
    feedScore,
    siteScore,
    merchantScore,
    combinedScore,
    agentCanBuy: input.agentReady?.agentCanBuy ?? false,
    protocolTargets: input.agentReady?.protocolTargets ?? ["UCP", "ACP"],
    programs,
    openFeedGaps,
    siteKind: input.aiProfile?.kind ?? "unknown",
    schemaTypes: input.aiProfile?.schemaTypes ?? [],
    merchantFormat: input.merchantFeed?.format ?? "none",
    parityNotes: input.merchantFeed?.parity.notes ?? [],
    mode,
  };
}
