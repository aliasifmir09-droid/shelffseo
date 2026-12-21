/** Competitor-style IA — research suites and AI trackers page & option map. */

export type NavLink = {
  href: string;
  label: string;
  blurb?: string;
};

export const platformLinks: NavLink[] = [
  {
    href: "/features",
    label: "Platform overview",
    blurb: "Google + AI shopping visibility in one engine",
  },
  {
    href: "/methodology",
    label: "Find → Fix → Prove",
    blurb: "Named method: diagnose, ship diffs, re-scan",
  },
  {
    href: "/free-url-test",
    label: "Free URL test",
    blurb: "Log in, paste one website, get one free report",
  },
  {
    href: "/projects",
    label: "Trial dashboard",
    blurb: "Labeled sample workspace (noindex)",
  },
];

export const toolkitLinks: NavLink[] = [
  { href: "/tools#competitive", label: "Competitive research" },
  { href: "/tools#keywords", label: "Keyword research" },
  { href: "/tools#tracking", label: "Rank tracking" },
  { href: "/tools#links", label: "Backlinks" },
  { href: "/tools#onpage", label: "Site audit & on-page" },
  { href: "/tools#content", label: "Content toolkit" },
  { href: "/tools#geo", label: "AI Visibility / GEO" },
  { href: "/tools#agentic", label: "Agentic commerce" },
  { href: "/tools#ads", label: "Advertising research" },
  { href: "/tools#local", label: "Local SEO" },
  { href: "/tools#social", label: "Social insights" },
  { href: "/tools#traffic", label: "Traffic & market" },
];

export const solutionLinks: NavLink[] = [
  {
    href: "/solutions/ecommerce",
    label: "Ecommerce & Shopify",
    blurb: "PDPs, Merchant feeds, UCP/ACP, Shopping",
  },
  {
    href: "/solutions/agencies",
    label: "Agencies & freelancers",
    blurb: "White-label digests, prospect pitch, client portals",
  },
  {
    href: "/solutions/brands",
    label: "DTC brands",
    blurb: "AI shopping readiness + US Google presence",
  },
];

export const resourceLinks: NavLink[] = [
  { href: "/learn", label: "High-intent guides" },
  { href: "/learn/ai-shopping-agent-readiness", label: "AI shopping readiness" },
  { href: "/learn/product-schema-rich-results", label: "Product schema fixes" },
  { href: "/compare/shelfseo-vs-research-suites", label: "ShelfSEO vs research suites" },
  { href: "/methodology", label: "Methodology" },
  { href: "/integrations", label: "Integrations" },
  { href: "/security", label: "Security" },
  { href: "/pricing", label: "Pricing" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/tools", label: "All tools" },
      { href: "/methodology", label: "Methodology" },
      { href: "/free-seo-checker", label: "Free SEO report" },
      { href: "/free-seo-checker", label: "Free SEO checker" },
      { href: "/queens-seo", label: "Queens SEO" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Solutions",
    links: [
      ...solutionLinks,
      {
        href: "/solutions/shopify",
        label: "Shopify",
        blurb: "PDP schema, feeds, reviewable theme diffs",
      },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/learn", label: "Guides" },
      { href: "/learn/ai-shopping-agent-readiness", label: "AI shopping readiness" },
      { href: "/compare/shelfseo-vs-research-suites", label: "vs research suites" },
      { href: "/integrations", label: "Integrations" },
      { href: "/security", label: "Security" },
      { href: "/privacy", label: "Privacy" },
    ],
  },
];

/** Left-rail options like research-suite Projects sidebar. */
export const appSidebar: { title: string; links: NavLink[] }[] = [
  {
    title: "Workspace",
    links: [
      { href: "/projects", label: "Projects" },
      { href: "/workspace", label: "Site & code studio" },
      { href: "/workspace?tab=autopilot", label: "Autopilot" },
      { href: "/reports", label: "Reports" },
      { href: "/settings", label: "Project settings" },
    ],
  },
  {
    title: "SEO toolkit",
    links: [
      { href: "/tools#competitive", label: "Competitive" },
      { href: "/tools#keywords", label: "Keywords" },
      { href: "/tools#tracking", label: "Tracking" },
      { href: "/tools#links", label: "Backlinks" },
      { href: "/tools#onpage", label: "On-page" },
      { href: "/tools#content", label: "Content" },
    ],
  },
  {
    title: "AI & shopping",
    links: [
      { href: "/tools#geo", label: "AI Visibility" },
      { href: "/tools#agentic", label: "Agentic commerce" },
      { href: "/tools/agent-readiness", label: "Agent Readiness" },
      { href: "/tools/ai-engine-matrix", label: "Engine matrix" },
      { href: "/tools/diff-pusher", label: "Shopify / GitHub push" },
    ],
  },
  {
    title: "Growth",
    links: [
      { href: "/tools#ads", label: "Ads research" },
      { href: "/tools#local", label: "Local" },
      { href: "/tools#traffic", label: "Traffic" },
      { href: "/prospect-pitch", label: "Prospect pitch" },
      { href: "/free-url-test", label: "Free URL test" },
    ],
  },
];

export const pricingTiers = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "forever",
    blurb: "URL test + sample toolkit — no card required.",
    cta: { href: "/free-url-test?scan=1", label: "Start free URL test" },
    features: [
      "Free URL + Agent Readiness scan",
      "Sample data on all tools",
      "Prospect pitch preview",
      "Auto-approve OFF always",
    ],
    highlighted: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "$99",
    period: "/mo",
    blurb: "Store owners who need fixes that ship — not charts.",
    cta: { href: "/workspace", label: "Open workspace" },
    features: [
      "Full SEO + AI Visibility toolkit",
      "No-code fixes + code studio",
      "UCP/ACP feed validator",
      "One-click Shopify / GitHub diffs",
      "Hallucination guard",
    ],
    highlighted: true,
  },
  {
    id: "agency",
    name: "Agency",
    price: "$249",
    period: "/mo",
    blurb: "White-label digests and multi-project hubs for client work.",
    cta: { href: "/solutions/agencies", label: "See agency solution" },
    features: [
      "Everything in Pro",
      "White-label weekly win digests",
      "Multi-project / client workspaces",
      "Prospect pitch share links",
      "Bot → revenue attribution",
    ],
    highlighted: false,
  },
] as const;
