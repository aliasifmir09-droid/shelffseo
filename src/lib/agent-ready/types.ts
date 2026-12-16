/** Agent Readiness JSON v1.1 — canonical ShelfSEO scanner output. */

export type AgentCheckStatus = "pass" | "fail" | "warn";
export type AgentCheckSeverity = "critical" | "high" | "medium" | "low";
export type AgentCheckPillar =
  | "protocol_discovery"
  | "bot_access"
  | "payments"
  | "policies"
  | "catalog_schema"
  | "checkout";

export type AgentProtocolTarget = "UCP" | "ACP";

export type AgentReadinessCheck = {
  id: string;
  pillar: AgentCheckPillar;
  status: AgentCheckStatus;
  severity: AgentCheckSeverity;
  summary: string;
  evidence: string;
  recommendedFix: string;
};

export type AgentReadyPatch = {
  filePath: string;
  action: "create" | "modify";
  boundProps: string[];
  missingDataTodos: string[];
  beforeCode: string;
  afterCode: string;
};

export type AgentReadinessReport = {
  url: string;
  mode: "demo" | "live";
  agentReadinessScore: number;
  protocolTargets: AgentProtocolTarget[];
  /** True only when no critical/high fails remain */
  agentCanBuy: boolean;
  checks: AgentReadinessCheck[];
  patches: AgentReadyPatch[];
};
