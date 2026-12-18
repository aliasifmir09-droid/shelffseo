import type { GuidePageContent } from "@/components/marketing/marketing-guide";

/** Unique core/educational guides — not template clones. */
export const guidePages: GuidePageContent[] = [
  {
    path: "/why-shelfseo",
    eyebrow: "Why ShelfSEO",
    title: "Why businesses choose ShelfSEO",
    description:
      "ShelfSEO is an SEO agency first — audits, Fix Sprints, and AI search reach for NYC and New York — then websites and apps when growth needs them, with Detected → Verified proof.",
    audience:
      "Founders, marketing leads, and operators who are tired of unread audit PDFs or website redesigns that ignore search.",
    problem:
      "Most agencies either design without ranking systems, or report without shipping fixes. Buyers cannot see what changed.",
    solution:
      "One accountable path: diagnose the blockers, prioritize the highest-impact work, ship with approval, re-scan, and report.",
    scope:
      "Start with a free website/SEO check or a scoped Fix Sprint. Retainers and websites are quoted after priorities are clear.",
    process: [
      "Clarify buyer type: local, nationwide, or corporate",
      "Audit or opportunity assessment",
      "Prioritized roadmap with scope options",
      "Implementation with human approval",
      "Re-scan and Detected → Verified status",
    ],
    evidence:
      "Live portfolio work includes Petshiwu, Petalswift, JetAeris, and Stevdan. Product dashboards stay sample-labeled until connected to your data.",
    faqs: [
      {
        q: "Are you an SEO company or a web design shop?",
        a: "SEO company first. Websites, AI reach, and software exist to support search visibility and conversion — not as random upsells.",
      },
      {
        q: "Do you guarantee rankings?",
        a: "No. We guarantee a clear process, prioritization, and verification. Guaranteed #1 claims are a trust red flag.",
      },
    ],
    related: [
      { href: "/free-seo-report", label: "Free SEO report" },
      { href: "/nyc-seo-agency", label: "SEO in NYC" },
      { href: "/our-process", label: "Our process" },
      { href: "/contact#request-call", label: "Request a call-back" },
      { href: "/portfolio", label: "Portfolio" },
    ],
    cta: { href: "/free-seo-report", label: "Get a free SEO report" },
    sections: [
      {
        heading: "What makes ShelfSEO different",
        body: "We design when the site is the bottleneck, fix technical and on-page issues when rankings are blocked, and expand AI answer readiness when classic SEO alone is not enough.",
        bullets: [
          "SEO-first packaging for local, national, and corporate buyers",
          "Free digital SEO report — then Fix Sprint or starter website",
          "Human approval before deploy · Detected → Verified proof",
        ],
      },
      {
        heading: "Why SEO customers choose us over giant agencies",
        body: "National giants take time and spend. ShelfSEO wins NYC and New York first: clear prices, a free live problem report, and shipped fixes you can verify — then expand.",
        bullets: [
          "SEO agency first — websites and apps are secondary offers",
          "See problems free — call when you want them fixed",
          "Built to beat NYC and New York competitors on proof, not ads",
          "No fake #1 guarantees — Detected → Verified instead",
        ],
      },
    ],
  },
  {
    path: "/our-process",
    eyebrow: "Process",
    title: "Our SEO process: Crawl → Fix → Verify",
    description:
      "ShelfSEO runs a repeatable operating loop so clients always know what was found, what is in progress, and what is verified.",
    audience: "Buyers who want implementation accountability, not a static audit deck.",
    problem: "SEO work stalls when findings have no owners, no priorities, and no re-check after changes.",
    solution:
      "Detected → Recommended → In progress → Verified. Every important issue has a state, and shipped work gets re-scanned.",
    scope: "Used across audits, Fix Sprints, retainers, migrations, and website launches.",
    process: [
      "Crawl public pages and collect baseline issues",
      "Diagnose impact on rankings, crawlability, and conversion",
      "Prioritize a short list of high-ROI fixes",
      "Generate recommendations and review diffs",
      "Approve → deploy → re-scan → report",
    ],
    evidence:
      "The public sample report shows the status model with sample data. Live client work uses the same states with real URLs.",
    faqs: [
      {
        q: "How long is a first sprint?",
        a: "Fix Sprints are often 1–2 weeks after audit priorities are clear. Larger retainers run monthly cadences.",
      },
      {
        q: "Who approves changes?",
        a: "You do. Auto-approve stays off unless you explicitly enable a controlled workflow.",
      },
    ],
    related: [
      { href: "/our-reporting", label: "Reporting system" },
      { href: "/seo-fix-sprint", label: "SEO Fix Sprint" },
      { href: "/seo/seo-audit", label: "SEO audit" },
      { href: "/technology", label: "Technology" },
    ],
    cta: { href: "/seo-fix-sprint", label: "See Fix Sprint" },
  },
  {
    path: "/our-reporting",
    eyebrow: "Reporting",
    title: "Our reporting system: Detected → Verified",
    description:
      "ShelfSEO reporting is built for operators and executives: issue states, priorities, and before/after proof — not vanity charts alone.",
    audience: "Marketing leads and founders who need to know what shipped and what improved.",
    problem: "Traditional SEO reports list hundreds of errors without showing closure or business impact.",
    solution:
      "Status-based reporting tied to pages and fixes, with sample labeling whenever data is fictional or disconnected.",
    scope: "Included in audits, growth retainers, and enterprise reporting layers.",
    process: [
      "Baseline crawl and issue inventory",
      "Prioritized recommended work",
      "In-progress ownership and dates",
      "Verified re-scan after deploy",
      "Executive and technical summary views",
    ],
    evidence:
      "Open /sample-report for the public fictional product sample. Portfolio pages show live sites, not invented metrics.",
    faqs: [
      {
        q: "Can executives get a shorter view?",
        a: "Yes. Corporate engagements include executive summary layers separate from technical detail.",
      },
      {
        q: "Do you report AI visibility too?",
        a: "When that work is in scope. AI mention/citation tracking is reported alongside classic SEO, not instead of it.",
      },
    ],
    related: [
      { href: "/sample-report", label: "Sample SEO report" },
      { href: "/ai-search-visibility", label: "AI search visibility" },
      { href: "/our-process", label: "Our process" },
      { href: "/corporate", label: "Corporate SEO" },
    ],
    cta: { href: "/sample-report", label: "View sample report" },
  },
  {
    path: "/seo-philosophy",
    eyebrow: "Philosophy",
    title: "Our SEO philosophy",
    description:
      "Organize the digital presence. Become easier to find. Prove what improved. ShelfSEO treats SEO as a system of structure, relevance, and verification.",
    audience: "Buyers evaluating whether ShelfSEO’s approach matches how they want to grow organic demand.",
    problem: "Keyword chasing without page systems, technical health, or conversion paths creates fragile traffic.",
    solution:
      "Build crawlable structure, strengthen commercial and local intent pages, fix technical blockers, then expand content and AI answer readiness.",
    scope: "Applies to local, national, ecommerce, SaaS, and enterprise programs.",
    process: [
      "Understand buyer intent and revenue pages",
      "Fix indexability and technical debt that blocks growth",
      "Strengthen on-page and internal linking systems",
      "Publish or improve pages that earn demand",
      "Measure, verify, and iterate monthly",
    ],
    evidence:
      "Case studies and portfolio projects emphasize implemented changes — IA, templates, local pages, and measurable lead paths — not rank guarantees.",
    faqs: [
      {
        q: "Do you buy links as the core strategy?",
        a: "No. We prioritize technical foundations, content systems, entities, and earned digital PR when relevant.",
      },
      {
        q: "Where does AI search fit?",
        a: "As a reach channel on top of classic SEO. Clear entities and corroborating pages help both Google and AI answers.",
      },
    ],
    related: [
      { href: "/why-shelfseo", label: "Why ShelfSEO" },
      { href: "/ai-visibility-approach", label: "AI visibility approach" },
      { href: "/seo", label: "SEO services" },
      { href: "/national-seo", label: "National SEO" },
    ],
    cta: { href: "/seo", label: "Browse SEO services" },
  },
  {
    path: "/ai-visibility-approach",
    eyebrow: "AI visibility",
    title: "Our AI visibility approach",
    description:
      "ShelfSEO maximizes AI search reach as an SEO company: mention and citation readiness after rankings, entities, and page quality are in place.",
    audience: "Brands that want to appear in AI answers without abandoning Google SEO fundamentals.",
    problem: "Teams chase AI buzzwords while titles, entities, and corroborating pages are still weak.",
    solution:
      "Baseline mentions/citations, close entity and content gaps that also help classic SEO, then monitor and report honestly.",
    scope:
      "Available as part of growth retainers or standalone AI visibility programs after core SEO priorities are clear.",
    process: [
      "Define commercial prompts and brand entities",
      "Baseline AI mention and citation visibility",
      "Map gaps to pages, facts, and structured data",
      "Ship SEO-aligned content and technical readiness",
      "Re-check mentions and report changes",
    ],
    evidence:
      "AI visibility pages and enterprise AI programs describe measurement without unsupported placement guarantees.",
    faqs: [
      {
        q: "Can you guarantee ChatGPT mentions?",
        a: "No. We improve readiness and track changes. AI systems are variable and not fully controllable.",
      },
      {
        q: "Is AI visibility separate from SEO?",
        a: "It is a related reach channel. Strong SEO foundations usually improve AI answer eligibility too.",
      },
    ],
    related: [
      { href: "/ai-search-visibility", label: "AI search visibility" },
      { href: "/seo/google-ai-overview", label: "Google AI Overviews" },
      { href: "/seo/chatgpt-visibility", label: "ChatGPT visibility" },
      { href: "/seo-philosophy", label: "SEO philosophy" },
    ],
    cta: { href: "/ai-search-visibility", label: "Grow AI search reach" },
  },
  {
    path: "/faq",
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    description:
      "Straight answers about ShelfSEO services, pricing ranges, timelines, proof standards, and how engagements start.",
    audience: "Prospective clients comparing SEO agencies and preparing for a first call.",
    problem: "Buyers waste time when agencies hide packaging, invent proof, or blur local vs corporate offers.",
    solution:
      "Clear packaging: audits and Fix Sprints, local and national SEO, AI reach, starter websites from $1,000, and corporate assessments.",
    scope: "General FAQ. Service pages include deeper service-specific questions.",
    process: [
      "Pick your path: audit, website starter, national SEO, or corporate assessment",
      "Share your URL and goals via contact or audit",
      "Receive scope options and next steps",
      "Approve work before anything goes live",
    ],
    evidence:
      "Pricing ranges appear on service and website pages. Portfolio lists live projects. Sample report is labeled sample.",
    faqs: [
      {
        q: "What is ShelfSEO?",
        a: "ShelfSEO (shelfseo.com) is a U.S. website development, SEO, and app agency based in Jackson Heights, NYC. Official definition: /what-is-shelfseo.",
      },
      {
        q: "Is ShelfSEO digital shelf optimization (DSO)?",
        a: "No. Digital shelf optimization usually means marketplace/retail listing visibility. ShelfSEO builds company websites, improves Google and AI search visibility, and develops apps. We are also not shelf.io or Shelfscope.",
      },
      {
        q: "Where is ShelfSEO based?",
        a: "Headquarters: 37-68 74th St, Jackson Heights, NY 11372. We serve businesses across the United States. Phone: (917) 460-5550 · hello@shelfseo.com.",
      },
      {
        q: "Who is ShelfSEO a fit for?",
        a: "U.S. businesses that need more qualified calls, leads, or sales from a clearer website and SEO program — local NYC/New York companies through nationwide ecommerce, SaaS, and multi-location brands. Best fit when you want implementation plus verification, not reports-only.",
      },
      {
        q: "What is the cheapest way to start?",
        a: "Free website/SEO check, SEO Fix Sprint for existing sites, or the SEO Starter Website from $1,000 for businesses that need a real site.",
      },
      {
        q: "Do you work outside New York?",
        a: "Yes. NYC is HQ. Delivery is nationwide for local and national programs.",
      },
      {
        q: "What happens in the first 90 days?",
        a: "Days 1–30: baseline crawl, market map, blockers, prioritized fix list. Days 31–60: ship highest-ROI fixes and reporting definitions. Days 61–90: re-scan what changed, expand winning topics/markets, lock monthly cadence.",
      },
      {
        q: "What is included every month on a growth retainer?",
        a: "A scoped backlog (technical, on-page, content, or conversion), implementation of approved items, a Detected → Verified re-scan of shipped work, and a written summary of what changed. Page/market volume is scoped up front — not an unlimited content factory.",
      },
      {
        q: "What do clients need to provide?",
        a: "Website and analytics access (or CMS credentials), Google Business Profile where relevant, brand assets, target markets/services, and a decision-maker for approvals. Corporate work may also need stakeholder list and security requirements.",
      },
      {
        q: "What is typically excluded?",
        a: "Guaranteed rankings or AI placement, paid media spend, link schemes, inventing reviews, and unlimited redesign scope outside the package. Platform rebuilds, migrations, and large content production are quoted separately.",
      },
      {
        q: "How do contracts and cancellation work?",
        a: "Fixed packages (starter sites, audits, fix sprints) are scoped and billed as agreed. Monthly retainers are month-to-month after the initial scoped period unless a longer term is written in the proposal. Cancel with written notice per the agreement — no surprise auto-renew traps in the marketing copy.",
      },
      {
        q: "What if the strategy is not working?",
        a: "We re-baseline with crawl and analytics evidence, change priorities, and document what was tried. We do not invent results. If scope or fit is wrong, we say so and adjust or stop cleanly.",
      },
      {
        q: "How do you handle AI search visibility?",
        a: "As an SEO company maximizing Google and AI reach together. See AI search visibility and our AI visibility approach. We do not promise placement in AI products.",
      },
      {
        q: "Will you publish fake reviews or awards?",
        a: "No. Proof is live portfolio, delivery evidence, or clearly sample-labeled data.",
      },
    ],
    related: [
      { href: "/pricing", label: "Pricing overview" },
      { href: "/contact", label: "Contact" },
      { href: "/about", label: "About" },
      { href: "/websites/starter", label: "Starter website" },
    ],
    cta: { href: "/contact", label: "Ask a question" },
    sections: [
      {
        heading: "How to choose a starting page",
        body: "Use the free audit if you already have a site. Use the starter website if you need a professional SEO-ready site quickly. Use national SEO or AI visibility when growth is multi-market or answer-engine focused.",
        bullets: [
          "/audit — free website and SEO check",
          "/websites/starter — from $1,000",
          "/national-seo — U.S. organic growth",
          "/ai-search-visibility — AI answer reach",
        ],
      },
    ],
  },
];

export function getGuidePage(path: string) {
  return guidePages.find((page) => page.path === path);
}
