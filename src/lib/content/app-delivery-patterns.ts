/**
 * Honest app/software proof — delivery patterns, not invented clients.
 * Use until named app case studies exist.
 */

export const appDeliveryPatterns = [
  {
    id: "booking-mvp",
    title: "Booking / appointments MVP",
    stack: "React Native or Flutter · Node/Supabase · Stripe",
    timeline: "10–16 weeks",
    includes: [
      "Auth + profiles",
      "Availability calendar",
      "Booking + confirmation",
      "Push reminders",
      "Admin list of appointments",
    ],
    websitePair: "Growth website with service pages + click-to-call",
    href: "/mobile-apps/booking-apps",
  },
  {
    id: "field-ops",
    title: "Field / ops internal app",
    stack: "React Native · role-based API · offline-friendly UX",
    timeline: "12–20 weeks",
    includes: [
      "Role login",
      "Job or ticket list",
      "Photo / note capture",
      "Status updates",
      "Simple admin console",
    ],
    websitePair: "Corporate or Growth site for public brand; app stays private",
    href: "/mobile-apps/internal-business-apps",
  },
  {
    id: "commerce-lite",
    title: "Customer commerce lite",
    stack: "RN/Flutter · Shopify or Stripe · push",
    timeline: "14–22 weeks",
    includes: [
      "Catalog browse",
      "Cart / checkout path",
      "Order history",
      "Push for fulfillment",
      "Store submission support",
    ],
    websitePair: "Shopify or ecommerce website + SEO foundations",
    href: "/mobile-apps/ecommerce-apps",
  },
] as const;

/**
 * Honest proof bridges — real ShelfSEO portfolio that includes admin /
 * ops software surfaces (not invented App Store case studies).
 */
export const appAdjacentPortfolioProof = [
  {
    title: "Petshiwu admin + commerce stack",
    kind: "Software / ops dashboard",
    href: "/portfolio/petshiwu",
    detail:
      "Live pet ecommerce with customer storefront plus admin for catalog, orders, and inventory — the same class of work as internal business apps.",
  },
  {
    title: "Stevdan Prints facility admin CMS",
    kind: "Custom admin / CMS",
    href: "/portfolio/stevdan-prints",
    detail:
      "Production admin for products, prices, homepage, and order proofs — owned software for a live ecommerce facility.",
  },
] as const;

export const softwareDeliveryPatterns = [
  {
    id: "client-portal",
    title: "Client portal",
    stack: "Next.js · PostgreSQL · auth",
    timeline: "6–12 weeks after discovery",
    outcome: "Clients log in to see files, status, or invoices — not email chaos.",
  },
  {
    id: "ops-dashboard",
    title: "Internal ops dashboard",
    stack: "Next.js · APIs · role permissions",
    timeline: "6–14 weeks",
    outcome: "One place for the team to track work that currently lives in spreadsheets.",
  },
  {
    id: "saas-mvp",
    title: "SaaS MVP",
    stack: "Next.js · billing · multi-tenant basics",
    timeline: "10–20 weeks",
    outcome: "Billable core workflow first — not a full platform fantasy.",
  },
] as const;
