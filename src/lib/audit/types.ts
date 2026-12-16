export type InsightSource = "sample" | "dataforseo";

export type KeywordInsight = {
  keyword: string;
  volume: number;
  difficulty: number;
  intent: "informational" | "commercial" | "transactional";
  cpc: number;
};

export type SerpResult = {
  position: number;
  title: string;
  url: string;
  description: string;
  type: "organic" | "shopping" | "ai_overview" | "people_also_ask";
};

export type GeoCitation = {
  engine: string;
  cited: boolean;
  snippet: string;
  competitorCited?: string;
};

export type OnPageIssue = {
  id: string;
  severity: "critical" | "high" | "medium";
  title: string;
  detail: string;
  fileHint: string;
};

export type CodePatch = {
  id: string;
  filePath: string;
  title: string;
  rationale: string;
  groundedFields: string[];
  before: string;
  after: string;
  status: "pending" | "approved" | "rejected";
};

export type AuditPlanStep = {
  id: string;
  label: string;
  status: "queued" | "running" | "done";
};

export type AuditResult = {
  id: string;
  createdAt: string;
  productSlug: string;
  productName: string;
  targetKeyword: string;
  source: InsightSource;
  estimatedCostCents: number;
  keywords: KeywordInsight[];
  serp: SerpResult[];
  geo: GeoCitation[];
  issues: OnPageIssue[];
  patches: CodePatch[];
  plan: AuditPlanStep[];
};

export type StorefrontProduct = {
  slug: string;
  name: string;
  brand: string;
  sku: string;
  price: number;
  currency: string;
  availability: "InStock" | "OutOfStock" | "PreOrder";
  inventory: number;
  ratingValue: number;
  reviewCount: number;
  description: string;
  images: string[];
  categoryPath: string[];
  shippingEstimate: string;
  relatedSlugs: string[];
};
