import type { AgentReadinessReport } from "@/lib/agent-ready/types";
import type { AuditResult, CodePatch } from "@/lib/audit/types";

export type BuilderPillarId =
  | "modern_web"
  | "seo_geo"
  | "agent_ready"
  | "fixes_shipped";

export type BuilderPillar = {
  id: BuilderPillarId;
  label: string;
  score: number;
  detail: string;
};

export type SiteBuilderSnapshot = {
  score: number;
  sampleMode: boolean;
  pillars: BuilderPillar[];
  nextAction: string;
};

function clamp(n: number) {
  return Math.max(0, Math.min(100, Math.round(n)));
}

function patchProgress(patches: CodePatch[]): number {
  if (!patches.length) return 18;
  const approved = patches.filter((p) => p.status === "approved").length;
  const pending = patches.filter((p) => p.status === "pending").length;
  // Pending diffs show progress; approved diffs ship the score higher.
  return clamp(28 + pending * 8 + approved * 18);
}

/**
 * 0–100 Site & Code Builder score from audit + optional agent readiness.
 * Sample mode stays honest — never invents commercial values.
 */
export function computeSiteBuilderScore(input: {
  audit: AuditResult | null;
  agentReady?: AgentReadinessReport | null;
}): SiteBuilderSnapshot {
  const audit = input.audit;
  const agent = input.agentReady ?? null;
  const sampleMode =
    !audit ||
    audit.source === "sample" ||
    agent?.mode === "demo" ||
    !agent;

  const modernWeb = audit
    ? clamp(
        42 +
          (audit.patches.some((p) => p.filePath.includes("page"))
            ? 18
            : 0) +
          (audit.patches.filter((p) => p.status === "approved").length > 0
            ? 20
            : 8),
      )
    : 22;

  const issuePenalty = audit
    ? audit.issues.filter((i) => i.severity === "critical").length * 12 +
      audit.issues.filter((i) => i.severity === "high").length * 6
    : 30;
  const seoGeo = audit
    ? clamp(
        55 +
          Math.min(25, audit.keywords.length * 3) +
          (audit.geo.some((g) => g.cited) ? 12 : 0) -
          issuePenalty,
      )
    : 20;

  const agentReady = agent
    ? clamp(agent.agentReadinessScore)
    : audit?.targetKeyword.includes("agent")
      ? 28
      : 24;

  const fixesShipped = patchProgress(audit?.patches ?? []);

  const pillars: BuilderPillar[] = [
    {
      id: "modern_web",
      label: "Modern web structure",
      score: modernWeb,
      detail:
        "Semantic pages, metadata, and grounded templates ready for today’s crawl patterns.",
    },
    {
      id: "seo_geo",
      label: "Search + AI discovery",
      score: seoGeo,
      detail:
        "Keywords, SERP/GEO signals, and structured product facts search + assistants can cite.",
    },
    {
      id: "agent_ready",
      label: "Agentic checkout (UCP)",
      score: agentReady,
      detail:
        "/.well-known/ucp, policies, and bot access—patches keep TODOs instead of inventing keys.",
    },
    {
      id: "fixes_shipped",
      label: "Fixes approved",
      score: fixesShipped,
      detail:
        "Reviewable ShelfSEO patches with Auto-approve OFF until you approve each file.",
    },
  ];

  const score = clamp(
    pillars.reduce((sum, p) => sum + p.score, 0) / pillars.length,
  );

  let nextAction =
    "Run a free URL scan or Meridian audit to baseline your 0–100 Site & Code score.";
  if (!audit) {
    nextAction = "Run audit to load sample storefront diffs, then approve patches.";
  } else if (agentReady < 50) {
    nextAction =
      "Run Agent-Ready Diffs to raise UCP/checkout readiness—subscribe unlocks AI fix copy on the free funnel.";
  } else if (fixesShipped < 70) {
    nextAction =
      "Approve pending diffs in the center pane (Auto-approve OFF) to lift Fixes approved.";
  } else {
    nextAction =
      "Re-scan after shipping to track growth—sample scans stay labeled until live APIs are on.";
  }

  return { score, sampleMode, pillars, nextAction };
}
