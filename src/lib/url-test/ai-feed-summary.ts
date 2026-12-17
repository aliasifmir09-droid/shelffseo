import type { AgentReadinessReport } from "@/lib/agent-ready/types";
import type { AgenticFeedReport } from "@/lib/agentic/feed-validator";

export type AiFeedSummary = {
  agentScore: number;
  feedScore: number;
  combinedScore: number;
  agentCanBuy: boolean;
  protocolTargets: ("UCP" | "ACP")[];
  programs: { name: string; score: number }[];
  openFeedGaps: number;
  mode: "sample" | "live" | "demo";
};

/** Roll up agent readiness + agentic feed into one free-report summary. */
export function buildAiFeedSummary(input: {
  agentReady?: AgentReadinessReport | null;
  feed?: AgenticFeedReport | null;
}): AiFeedSummary | null {
  if (!input.agentReady && !input.feed) return null;

  const agentScore = input.agentReady?.agentReadinessScore ?? 0;
  const feedScore = input.feed?.readinessScore ?? 0;
  const combinedScore =
    input.agentReady && input.feed
      ? Math.round((agentScore + feedScore) / 2)
      : agentScore || feedScore;

  const openFeedGaps =
    input.feed?.checks.filter((c) => c.status !== "pass").length ?? 0;

  const mode: AiFeedSummary["mode"] =
    input.agentReady?.mode === "live" || input.feed?.mode === "live"
      ? "live"
      : input.feed?.mode === "sample"
        ? "sample"
        : "demo";

  return {
    agentScore,
    feedScore,
    combinedScore,
    agentCanBuy: input.agentReady?.agentCanBuy ?? false,
    protocolTargets: input.agentReady?.protocolTargets ?? ["UCP", "ACP"],
    programs: input.feed?.programs ?? [],
    openFeedGaps,
    mode,
  };
}
