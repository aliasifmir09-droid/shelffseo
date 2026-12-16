export const technologyStack = {
  positioning:
    "ShelfSEO is built as an implementation and verification platform — not a claim of Semrush/Ahrefs-scale proprietary indexes.",
  workflow: [
    "Website crawler",
    "Page analysis system",
    "Issue and recommendation engine",
    "Task and approval workflow",
    "Diff review",
    "Deployment connector",
    "Re-scan",
    "Customer report builder",
  ],
  systems: [
    {
      name: "Website crawler",
      status: "Sample / roadmap",
      detail: "Public-page crawl for inventory, titles, links, status codes, and indexation cues.",
    },
    {
      name: "Page analysis system",
      status: "Sample / roadmap",
      detail: "Page-level technical, on-page, schema, and performance checks stored per URL.",
    },
    {
      name: "Google Search Console connection",
      status: "Not connected until customer authorizes",
      detail: "Measured clicks, impressions, and queries when connected — never invented.",
    },
    {
      name: "Analytics connection (GA4)",
      status: "Not connected until customer authorizes",
      detail: "Sessions and conversion events when connected.",
    },
    {
      name: "Shopify connection",
      status: "Sample · push-ready patterns",
      detail: "Template and schema remediation paths for Shopify stores.",
    },
    {
      name: "GitHub deployment",
      status: "Sample · PR queue",
      detail: "Human approval before pull requests or production deploys.",
    },
    {
      name: "Data storage",
      status: "Project workspace model",
      detail: "Page inventory, issues, approvals, and reports scoped per customer project.",
    },
    {
      name: "User permissions",
      status: "Role-based (sample)",
      detail: "Client viewers, approvers, and ShelfSEO operators with least-privilege access.",
    },
    {
      name: "Approval workflow",
      status: "Live product concept",
      detail: "Detected → Recommended → In progress → Completed and verified.",
    },
    {
      name: "Audit logs",
      status: "Roadmap",
      detail: "Who approved what, when it deployed, and what the re-scan showed.",
    },
    {
      name: "Backup and rollback",
      status: "Roadmap / deployment-dependent",
      detail: "Rollback depends on the connected deployment channel (GitHub, CMS, Shopify).",
    },
    {
      name: "API roadmap",
      status: "Later phase",
      detail: "Public API and webhooks after core crawl → fix → verify loop is production-ready.",
    },
    {
      name: "Report exports",
      status: "Sample PDF / dashboard export",
      detail: "Client-ready before/after reports with clear Sample vs Measured labels.",
    },
  ],
  honesty:
    "We do not claim proprietary data scale comparable to Semrush, Ahrefs, or Similarweb. Our advantage is turning findings into approved, deployed, and verified work.",
  phases: [
    {
      name: "Phase 1 · Real agency delivery",
      items: [
        "Real website crawler",
        "Page inventory",
        "Technical SEO checks",
        "Page-level issue database",
        "Client dashboard",
        "PDF report",
        "Search Console + Analytics connections",
        "Lead management",
        "Project status",
        "Manual fix tracking",
      ],
    },
    {
      name: "Phase 2 · Implementation advantage",
      items: [
        "Shopify fixes",
        "GitHub pull requests",
        "WordPress fixes",
        "Schema and metadata generation",
        "Internal-link recommendations",
        "Approval history",
        "Deployment logs",
        "Rollback",
      ],
    },
    {
      name: "Phase 3 · AI visibility",
      items: [
        "Prompt and model tracking",
        "Mention and citation tracking",
        "Competitor comparison",
        "Sentiment and source analysis",
        "AI visibility trends and recommendation reports",
      ],
    },
    {
      name: "Phase 4 · Enterprise",
      items: [
        "Multi-site workspaces",
        "Multi-location reporting",
        "SSO and role-based permissions",
        "API and webhooks",
        "White-label agency portals",
        "Security questionnaires and audit logs",
      ],
    },
  ],
} as const;
