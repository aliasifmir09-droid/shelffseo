import type { AgenticFeedReport } from "@/lib/agentic/feed-validator";

/** Minimal live-evidence shape needed on the client (no Node fetch graph). */
export type LiveEvidenceFeedOverlay = {
  mode: "live" | "demo";
  llmsTxt: {
    found: boolean;
    status: number | null;
    bytes: number;
  };
  robots: {
    found: boolean;
    aiBotNotes: string[];
  };
  issues: Array<{
    id: string;
    detail: string;
    status: "fail" | "warn" | "pass";
    fix: string;
  }>;
};

/** Overlay live robots/llms findings onto the sample feed report. */
export function applyLiveEvidenceToFeed(
  feed: AgenticFeedReport,
  evidence: LiveEvidenceFeedOverlay,
): AgenticFeedReport {
  const checks = feed.checks.map((check) => {
    if (check.id === "llms_txt") {
      if (evidence.llmsTxt.found) {
        return {
          ...check,
          status: "pass" as const,
          evidence: `/llms.txt reachable (${evidence.llmsTxt.bytes} bytes, HTTP ${evidence.llmsTxt.status}).`,
          fix: "Keep /llms.txt fresh from catalog props.",
        };
      }
      return {
        ...check,
        status: "fail" as const,
        evidence:
          evidence.issues.find((i) => i.id === "live_llms_txt")?.detail ||
          check.evidence,
      };
    }
    if (check.id === "robots_ai_bots") {
      const blocked = evidence.issues.find((i) => i.id === "live_robots_ai_bots");
      if (evidence.robots.found && !blocked) {
        return {
          ...check,
          status: "pass" as const,
          evidence:
            evidence.robots.aiBotNotes.join(" · ") ||
            "robots.txt reachable; no hard AI-bot root blocks detected.",
          fix: "Keep AI crawler allow rules reviewed when CDN rules change.",
        };
      }
      if (blocked) {
        return {
          ...check,
          status: blocked.status === "fail" ? ("fail" as const) : ("warn" as const),
          evidence: blocked.detail,
          fix: blocked.fix,
        };
      }
    }
    return check;
  });

  const fails = checks.filter((c) => c.status === "fail").length;
  const warns = checks.filter(
    (c) => c.status === "warn" || c.status === "todo",
  ).length;
  const readinessScore = Math.max(28, 100 - fails * 12 - warns * 5);

  return {
    ...feed,
    mode: evidence.mode === "live" ? "live" : feed.mode,
    readinessScore,
    checks,
    programs: feed.programs.map((p) => ({
      ...p,
      score: Math.max(28, Math.min(96, readinessScore - (100 - p.score) / 4)),
    })),
  };
}
