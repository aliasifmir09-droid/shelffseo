export const OPS_STATUSES = [
  "detected",
  "in_progress",
  "fixed",
  "verified",
  "closed",
] as const;

export type OpsStatus = (typeof OPS_STATUSES)[number];

export type OpsIssue = {
  id: string;
  severity: string;
  title: string;
  detail: string;
  status?: "open" | "in_progress" | "fixed" | "verified";
};

export type OpsCase = {
  id: string;
  createdAt: string;
  updatedAt: string;
  status: OpsStatus;
  priority: "low" | "normal" | "high" | "urgent";
  source: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  website: string;
  cityState: string;
  service: string;
  businessType: string;
  budget: string;
  timeline: string;
  intent: string;
  path: string;
  message: string;
  score: number | null;
  scanMode: string;
  issues: OpsIssue[];
  notes: string;
  lastScanAt: string | null;
};

export type LeadIngestInput = {
  intent?: string;
  path?: string;
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  website?: string;
  cityState?: string;
  service?: string;
  businessType?: string;
  budget?: string;
  timeline?: string;
  message?: string;
};
