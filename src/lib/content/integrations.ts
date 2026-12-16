export type IntegrationStatus =
  | "Priority · not connected"
  | "Sample · push ready"
  | "Sample · roadmap"
  | "Optional · secret required";

export const priorityIntegrations: {
  name: string;
  priority: number;
  status: IntegrationStatus;
  detail: string;
}[] = [
  {
    name: "Google Search Console",
    priority: 1,
    status: "Priority · not connected",
    detail: "Measured organic clicks, impressions, and queries once the customer authorizes access.",
  },
  {
    name: "Google Analytics 4",
    priority: 2,
    status: "Priority · not connected",
    detail: "Sessions, conversions, and attribution when connected — labeled Measured.",
  },
  {
    name: "Google Business Profile",
    priority: 3,
    status: "Sample · roadmap",
    detail: "Local pack and GBP hygiene signals for local SEO engagements.",
  },
  {
    name: "Shopify",
    priority: 4,
    status: "Sample · push ready",
    detail: "Theme/metafield patterns and Product/Offer schema remediation with approval before push.",
  },
  {
    name: "WordPress",
    priority: 5,
    status: "Sample · roadmap",
    detail: "Metadata, schema, and content fixes through approved change workflows.",
  },
  {
    name: "GitHub",
    priority: 6,
    status: "Sample · push ready",
    detail: "Pull-request deployment with human approval. Auto-approve remains off.",
  },
  {
    name: "Google Merchant Center",
    priority: 7,
    status: "Sample · roadmap",
    detail: "Feed and shopping readiness checks for ecommerce brands.",
  },
  {
    name: "Slack",
    priority: 8,
    status: "Sample · roadmap",
    detail: "Approval and deployment notifications for client and internal channels.",
  },
  {
    name: "HubSpot",
    priority: 9,
    status: "Sample · roadmap",
    detail: "Lead sync and CRM status for sales follow-up after audits and proposals.",
  },
  {
    name: "Microsoft Clarity",
    priority: 10,
    status: "Sample · roadmap",
    detail: "Behavior analytics to connect SEO fixes with on-page conversion evidence.",
  },
];

export const supportingIntegrations = [
  {
    name: "DataForSEO",
    status: "Optional · secret required" as const,
    detail: "Live SERP and on-page enrichment when secrets are bound — not claimed as a proprietary ShelfSEO index.",
  },
  {
    name: "OpenRouter",
    status: "Optional · secret required" as const,
    detail: "Assisted patch drafting for approved Autopilot workflows.",
  },
];
