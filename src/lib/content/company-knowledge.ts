export type CompanyKnowledgeCategory =
  | "who-we-are"
  | "what-we-do"
  | "goals"
  | "how-we-work"
  | "buyers"
  | "trust"
  | "capabilities";

export type CompanyKnowledgePage = {
  slug: string;
  category: CompanyKnowledgeCategory;
  title: string;
  headline: string;
  description: string;
  sections: { heading: string; body: string }[];
  related: string[];
};

export const companyKnowledgeCategories: {
  id: CompanyKnowledgeCategory;
  label: string;
  summary: string;
}[] = [
  { id: "who-we-are", label: "Who we are", summary: "Identity, HQ, values, and SEO company positioning." },
  { id: "what-we-do", label: "What we do", summary: "Audits, SEO programs, AI reach, websites, and reporting." },
  { id: "goals", label: "Goals", summary: "Mission, reach goals, and how we define success." },
  { id: "how-we-work", label: "How we work", summary: "Process, approvals, packaging, and Detected → Verified." },
  { id: "buyers", label: "Who we help", summary: "Local, national, corporate, and industry buyer guides." },
  { id: "trust", label: "Trust", summary: "Honesty rules, proof standards, and what we will not do." },
  { id: "capabilities", label: "Search philosophy", summary: "How we think about visibility, intent, and improvement." },
];

export const companyKnowledgePages: CompanyKnowledgePage[] = [
  {
    slug: "who-we-are",
    category: "who-we-are",
    title: "Who ShelfSEO is",
    headline: "ShelfSEO is a nationwide U.S. SEO company headquartered in New York City.",
    description: "ShelfSEO is an SEO agency that helps businesses get found on Google and in AI answers \u2014 then prove what improved.",
    sections: [
      {
        heading: "Who this is for",
        body: "Buyers evaluating ShelfSEO should understand who shelfseo is. ShelfSEO is an SEO agency that helps businesses get found on Google and in AI answers \u2014 then prove what improved.",
      },
      {
        heading: "What this means in practice",
        body: "ShelfSEO is a nationwide U.S. SEO company headquartered in New York City. We keep packaging clear for local, nationwide, and corporate buyers so search work stays accountable.",
      },
      {
        heading: "How it connects to our goal",
        body: "Our goal is maximum qualified search reach \u2014 Google rankings and AI answer visibility \u2014 with Detected \u2192 Verified reporting so clients see what changed.",
      },
      {
        heading: "Next step",
        body: "Start with a free website and SEO check, request a national SEO assessment, or book a consultation from the contact page.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "our-story",
    category: "who-we-are",
    title: "Our story",
    headline: "How ShelfSEO became an SEO company focused on audits, fixes, websites, and verified results.",
    description: "We started by fixing broken search visibility for businesses that had websites but no clear ranking path.",
    sections: [
      {
        heading: "Who this is for",
        body: "Buyers evaluating ShelfSEO should understand our story. We started by fixing broken search visibility for businesses that had websites but no clear ranking path.",
      },
      {
        heading: "What this means in practice",
        body: "How ShelfSEO became an SEO company focused on audits, fixes, websites, and verified results. We keep packaging clear for local, nationwide, and corporate buyers so search work stays accountable.",
      },
      {
        heading: "How it connects to our goal",
        body: "Our goal is maximum qualified search reach \u2014 Google rankings and AI answer visibility \u2014 with Detected \u2192 Verified reporting so clients see what changed.",
      },
      {
        heading: "Next step",
        body: "Start with a free website and SEO check, request a national SEO assessment, or book a consultation from the contact page.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "nyc-headquarters",
    category: "who-we-are",
    title: "NYC headquarters",
    headline: "ShelfSEO is based in New York City and serves businesses across the United States.",
    description: "Our headquarters is in New York, NY. Delivery is nationwide \u2014 local starters and national programs.",
    sections: [
      {
        heading: "Who this is for",
        body: "Buyers evaluating ShelfSEO should understand nyc headquarters. Our headquarters is in New York, NY. Delivery is nationwide \u2014 local starters and national programs.",
      },
      {
        heading: "What this means in practice",
        body: "ShelfSEO is based in New York City and serves businesses across the United States. We keep packaging clear for local, nationwide, and corporate buyers so search work stays accountable.",
      },
      {
        heading: "How it connects to our goal",
        body: "Our goal is maximum qualified search reach \u2014 Google rankings and AI answer visibility \u2014 with Detected \u2192 Verified reporting so clients see what changed.",
      },
      {
        heading: "Next step",
        body: "Start with a free website and SEO check, request a national SEO assessment, or book a consultation from the contact page.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "nationwide-seo-agency",
    category: "who-we-are",
    title: "Nationwide SEO agency",
    headline: "We are a U.S. SEO company, not a single-city brochure agency.",
    description: "ShelfSEO packages local, nationwide, and corporate SEO separately so buyers get the right scope.",
    sections: [
      {
        heading: "Who this is for",
        body: "Buyers evaluating ShelfSEO should understand nationwide seo agency. ShelfSEO packages local, nationwide, and corporate SEO separately so buyers get the right scope.",
      },
      {
        heading: "What this means in practice",
        body: "We are a U.S. SEO company, not a single-city brochure agency. We keep packaging clear for local, nationwide, and corporate buyers so search work stays accountable.",
      },
      {
        heading: "How it connects to our goal",
        body: "Our goal is maximum qualified search reach \u2014 Google rankings and AI answer visibility \u2014 with Detected \u2192 Verified reporting so clients see what changed.",
      },
      {
        heading: "Next step",
        body: "Start with a free website and SEO check, request a national SEO assessment, or book a consultation from the contact page.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "seo-company-identity",
    category: "who-we-are",
    title: "We are an SEO company first",
    headline: "ShelfSEO\u2019s core identity is SEO \u2014 rankings, technical fixes, content systems, and reporting.",
    description: "Websites, AI search reach, and software support SEO outcomes. SEO remains the center of the brand.",
    sections: [
      {
        heading: "Who this is for",
        body: "Buyers evaluating ShelfSEO should understand we are an seo company first. Websites, AI search reach, and software support SEO outcomes. SEO remains the center of the brand.",
      },
      {
        heading: "What this means in practice",
        body: "ShelfSEO\u2019s core identity is SEO \u2014 rankings, technical fixes, content systems, and reporting. We keep packaging clear for local, nationwide, and corporate buyers so search work stays accountable.",
      },
      {
        heading: "How it connects to our goal",
        body: "Our goal is maximum qualified search reach \u2014 Google rankings and AI answer visibility \u2014 with Detected \u2192 Verified reporting so clients see what changed.",
      },
      {
        heading: "Next step",
        body: "Start with a free website and SEO check, request a national SEO assessment, or book a consultation from the contact page.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "what-shelfseo-stands-for",
    category: "who-we-are",
    title: "What ShelfSEO stands for",
    headline: "Organize digital presence. Become easier to find. Prove what improved.",
    description: "Our brand idea is simple: structure your site, grow search visibility, and show verified results.",
    sections: [
      {
        heading: "Who this is for",
        body: "Buyers evaluating ShelfSEO should understand what shelfseo stands for. Our brand idea is simple: structure your site, grow search visibility, and show verified results.",
      },
      {
        heading: "What this means in practice",
        body: "Organize digital presence. Become easier to find. Prove what improved. We keep packaging clear for local, nationwide, and corporate buyers so search work stays accountable.",
      },
      {
        heading: "How it connects to our goal",
        body: "Our goal is maximum qualified search reach \u2014 Google rankings and AI answer visibility \u2014 with Detected \u2192 Verified reporting so clients see what changed.",
      },
      {
        heading: "Next step",
        body: "Start with a free website and SEO check, request a national SEO assessment, or book a consultation from the contact page.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "our-team-approach",
    category: "who-we-are",
    title: "Our team approach",
    headline: "Specialists for SEO, websites, and delivery \u2014 with human approval before anything goes live.",
    description: "We combine audit discipline, implementation, and clear reporting so clients are never guessing.",
    sections: [
      {
        heading: "Who this is for",
        body: "Buyers evaluating ShelfSEO should understand our team approach. We combine audit discipline, implementation, and clear reporting so clients are never guessing.",
      },
      {
        heading: "What this means in practice",
        body: "Specialists for SEO, websites, and delivery \u2014 with human approval before anything goes live. We keep packaging clear for local, nationwide, and corporate buyers so search work stays accountable.",
      },
      {
        heading: "How it connects to our goal",
        body: "Our goal is maximum qualified search reach \u2014 Google rankings and AI answer visibility \u2014 with Detected \u2192 Verified reporting so clients see what changed.",
      },
      {
        heading: "Next step",
        body: "Start with a free website and SEO check, request a national SEO assessment, or book a consultation from the contact page.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "who-we-serve",
    category: "who-we-are",
    title: "Who we serve",
    headline: "Local businesses, nationwide brands, and corporate teams across the United States.",
    description: "Different buyers get different packaging \u2014 starter websites, national SEO, or enterprise programs.",
    sections: [
      {
        heading: "Who this is for",
        body: "Buyers evaluating ShelfSEO should understand who we serve. Different buyers get different packaging \u2014 starter websites, national SEO, or enterprise programs.",
      },
      {
        heading: "What this means in practice",
        body: "Local businesses, nationwide brands, and corporate teams across the United States. We keep packaging clear for local, nationwide, and corporate buyers so search work stays accountable.",
      },
      {
        heading: "How it connects to our goal",
        body: "Our goal is maximum qualified search reach \u2014 Google rankings and AI answer visibility \u2014 with Detected \u2192 Verified reporting so clients see what changed.",
      },
      {
        heading: "Next step",
        body: "Start with a free website and SEO check, request a national SEO assessment, or book a consultation from the contact page.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "where-we-work",
    category: "who-we-are",
    title: "Where we work",
    headline: "NYC HQ with nationwide delivery for U.S. businesses in every major market.",
    description: "We run local and national SEO programs from New York without pretending every market is Manhattan-only.",
    sections: [
      {
        heading: "Who this is for",
        body: "Buyers evaluating ShelfSEO should understand where we work. We run local and national SEO programs from New York without pretending every market is Manhattan-only.",
      },
      {
        heading: "What this means in practice",
        body: "NYC HQ with nationwide delivery for U.S. businesses in every major market. We keep packaging clear for local, nationwide, and corporate buyers so search work stays accountable.",
      },
      {
        heading: "How it connects to our goal",
        body: "Our goal is maximum qualified search reach \u2014 Google rankings and AI answer visibility \u2014 with Detected \u2192 Verified reporting so clients see what changed.",
      },
      {
        heading: "Next step",
        body: "Start with a free website and SEO check, request a national SEO assessment, or book a consultation from the contact page.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "company-values",
    category: "who-we-are",
    title: "Company values",
    headline: "Clarity, honesty, fixed scope when possible, and Detected \u2192 Verified accountability.",
    description: "We do not invent phones, fake awards, or guaranteed rankings. Proof is labeled until it is real.",
    sections: [
      {
        heading: "Who this is for",
        body: "Buyers evaluating ShelfSEO should understand company values. We do not invent phones, fake awards, or guaranteed rankings. Proof is labeled until it is real.",
      },
      {
        heading: "What this means in practice",
        body: "Clarity, honesty, fixed scope when possible, and Detected \u2192 Verified accountability. We keep packaging clear for local, nationwide, and corporate buyers so search work stays accountable.",
      },
      {
        heading: "How it connects to our goal",
        body: "Our goal is maximum qualified search reach \u2014 Google rankings and AI answer visibility \u2014 with Detected \u2192 Verified reporting so clients see what changed.",
      },
      {
        heading: "Next step",
        body: "Start with a free website and SEO check, request a national SEO assessment, or book a consultation from the contact page.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "how-we-talk-about-results",
    category: "who-we-are",
    title: "How we talk about results",
    headline: "Sample-labeled until real clients approve publication \u2014 then real portfolio proof.",
    description: "Trust is part of SEO. We publish live portfolio work and keep fictional dashboards clearly marked.",
    sections: [
      {
        heading: "Who this is for",
        body: "Buyers evaluating ShelfSEO should understand how we talk about results. Trust is part of SEO. We publish live portfolio work and keep fictional dashboards clearly marked.",
      },
      {
        heading: "What this means in practice",
        body: "Sample-labeled until real clients approve publication \u2014 then real portfolio proof. We keep packaging clear for local, nationwide, and corporate buyers so search work stays accountable.",
      },
      {
        heading: "How it connects to our goal",
        body: "Our goal is maximum qualified search reach \u2014 Google rankings and AI answer visibility \u2014 with Detected \u2192 Verified reporting so clients see what changed.",
      },
      {
        heading: "Next step",
        body: "Start with a free website and SEO check, request a national SEO assessment, or book a consultation from the contact page.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "why-shelfseo-exists",
    category: "who-we-are",
    title: "Why ShelfSEO exists",
    headline: "Too many agencies design sites without fixing search. Too many tools report without shipping fixes.",
    description: "ShelfSEO connects audit \u2192 fix \u2192 website support \u2192 verified re-scan in one accountable path.",
    sections: [
      {
        heading: "Who this is for",
        body: "Buyers evaluating ShelfSEO should understand why shelfseo exists. ShelfSEO connects audit \u2192 fix \u2192 website support \u2192 verified re-scan in one accountable path.",
      },
      {
        heading: "What this means in practice",
        body: "Too many agencies design sites without fixing search. Too many tools report without shipping fixes. We keep packaging clear for local, nationwide, and corporate buyers so search work stays accountable.",
      },
      {
        heading: "How it connects to our goal",
        body: "Our goal is maximum qualified search reach \u2014 Google rankings and AI answer visibility \u2014 with Detected \u2192 Verified reporting so clients see what changed.",
      },
      {
        heading: "Next step",
        body: "Start with a free website and SEO check, request a national SEO assessment, or book a consultation from the contact page.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "seo-plus-websites",
    category: "who-we-are",
    title: "SEO plus websites",
    headline: "We build SEO-ready websites when the site itself is the ranking bottleneck.",
    description: "Starter from $1,000 for local acquisition; growth and corporate scopes when the business is ready.",
    sections: [
      {
        heading: "Who this is for",
        body: "Buyers evaluating ShelfSEO should understand seo plus websites. Starter from $1,000 for local acquisition; growth and corporate scopes when the business is ready.",
      },
      {
        heading: "What this means in practice",
        body: "We build SEO-ready websites when the site itself is the ranking bottleneck. We keep packaging clear for local, nationwide, and corporate buyers so search work stays accountable.",
      },
      {
        heading: "How it connects to our goal",
        body: "Our goal is maximum qualified search reach \u2014 Google rankings and AI answer visibility \u2014 with Detected \u2192 Verified reporting so clients see what changed.",
      },
      {
        heading: "Next step",
        body: "Start with a free website and SEO check, request a national SEO assessment, or book a consultation from the contact page.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "seo-plus-ai-reach",
    category: "who-we-are",
    title: "SEO plus AI search reach",
    headline: "As an SEO company, we maximize Google rankings and AI answer visibility together.",
    description: "AI search visibility is a reach channel \u2014 not a replacement for classic SEO foundations.",
    sections: [
      {
        heading: "Who this is for",
        body: "Buyers evaluating ShelfSEO should understand seo plus ai search reach. AI search visibility is a reach channel \u2014 not a replacement for classic SEO foundations.",
      },
      {
        heading: "What this means in practice",
        body: "As an SEO company, we maximize Google rankings and AI answer visibility together. We keep packaging clear for local, nationwide, and corporate buyers so search work stays accountable.",
      },
      {
        heading: "How it connects to our goal",
        body: "Our goal is maximum qualified search reach \u2014 Google rankings and AI answer visibility \u2014 with Detected \u2192 Verified reporting so clients see what changed.",
      },
      {
        heading: "Next step",
        body: "Start with a free website and SEO check, request a national SEO assessment, or book a consultation from the contact page.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "long-term-company-vision",
    category: "who-we-are",
    title: "Long-term company vision",
    headline: "Grow from SEO agency into a trusted search, reporting, and digital platform company.",
    description: "The brand and logo are built to stay credible as ShelfSEO scales software and enterprise delivery.",
    sections: [
      {
        heading: "Who this is for",
        body: "Buyers evaluating ShelfSEO should understand long-term company vision. The brand and logo are built to stay credible as ShelfSEO scales software and enterprise delivery.",
      },
      {
        heading: "What this means in practice",
        body: "Grow from SEO agency into a trusted search, reporting, and digital platform company. We keep packaging clear for local, nationwide, and corporate buyers so search work stays accountable.",
      },
      {
        heading: "How it connects to our goal",
        body: "Our goal is maximum qualified search reach \u2014 Google rankings and AI answer visibility \u2014 with Detected \u2192 Verified reporting so clients see what changed.",
      },
      {
        heading: "Next step",
        body: "Start with a free website and SEO check, request a national SEO assessment, or book a consultation from the contact page.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "what-we-do",
    category: "what-we-do",
    title: "What ShelfSEO does",
    headline: "ShelfSEO helps businesses get found, get chosen, and prove search improvements.",
    description: "Audits, ranking fixes, local and national SEO, AI search reach, SEO-first websites, and verified reporting.",
    sections: [
      {
        heading: "What this service covers",
        body: "Audits, ranking fixes, local and national SEO, AI search reach, SEO-first websites, and verified reporting. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "seo-audits",
    category: "what-we-do",
    title: "SEO audits",
    headline: "ShelfSEO sEO audits as part of maximum search reach.",
    description: "Page-by-page public crawls that find what is blocking rankings, leads, and conversions.",
    sections: [
      {
        heading: "What this service covers",
        body: "Page-by-page public crawls that find what is blocking rankings, leads, and conversions. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "seo-fix-sprints",
    category: "what-we-do",
    title: "SEO Fix Sprints",
    headline: "ShelfSEO sEO Fix Sprints as part of maximum search reach.",
    description: "Fixed-scope remediation for the highest-impact SEO problems after an audit.",
    sections: [
      {
        heading: "What this service covers",
        body: "Fixed-scope remediation for the highest-impact SEO problems after an audit. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "local-seo-programs",
    category: "what-we-do",
    title: "Local SEO programs",
    headline: "ShelfSEO local SEO programs as part of maximum search reach.",
    description: "Maps, service-area pages, and local demand systems for U.S. service businesses.",
    sections: [
      {
        heading: "What this service covers",
        body: "Maps, service-area pages, and local demand systems for U.S. service businesses. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "national-seo-programs",
    category: "what-we-do",
    title: "National SEO programs",
    headline: "ShelfSEO national SEO programs as part of maximum search reach.",
    description: "Category and commercial demand capture for brands competing across U.S. markets.",
    sections: [
      {
        heading: "What this service covers",
        body: "Category and commercial demand capture for brands competing across U.S. markets. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "technical-seo-work",
    category: "what-we-do",
    title: "Technical SEO work",
    headline: "ShelfSEO technical SEO work as part of maximum search reach.",
    description: "Indexability, crawl health, canonicals, redirects, schema, and Core Web Vitals remediation.",
    sections: [
      {
        heading: "What this service covers",
        body: "Indexability, crawl health, canonicals, redirects, schema, and Core Web Vitals remediation. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "on-page-seo",
    category: "what-we-do",
    title: "On-page SEO",
    headline: "ShelfSEO on-page SEO as part of maximum search reach.",
    description: "Titles, headings, internal links, content structure, and conversion-minded page clarity.",
    sections: [
      {
        heading: "What this service covers",
        body: "Titles, headings, internal links, content structure, and conversion-minded page clarity. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "ecommerce-seo-work",
    category: "what-we-do",
    title: "Ecommerce SEO",
    headline: "ShelfSEO ecommerce SEO as part of maximum search reach.",
    description: "Product and collection templates, schema, feeds, and revenue-minded SEO for online stores.",
    sections: [
      {
        heading: "What this service covers",
        body: "Product and collection templates, schema, feeds, and revenue-minded SEO for online stores. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "saas-seo-work",
    category: "what-we-do",
    title: "SaaS SEO",
    headline: "ShelfSEO saaS SEO as part of maximum search reach.",
    description: "Product, comparison, and docs architecture for commercial and evaluation intent.",
    sections: [
      {
        heading: "What this service covers",
        body: "Product, comparison, and docs architecture for commercial and evaluation intent. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "b2b-seo-work",
    category: "what-we-do",
    title: "B2B SEO",
    headline: "ShelfSEO b2B SEO as part of maximum search reach.",
    description: "Service-line architecture and content that supports longer sales cycles.",
    sections: [
      {
        heading: "What this service covers",
        body: "Service-line architecture and content that supports longer sales cycles. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "multi-location-seo-work",
    category: "what-we-do",
    title: "Multi-location SEO",
    headline: "ShelfSEO multi-location SEO as part of maximum search reach.",
    description: "Location architecture and governance for brands with many markets or offices.",
    sections: [
      {
        heading: "What this service covers",
        body: "Location architecture and governance for brands with many markets or offices. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "ai-search-visibility-work",
    category: "what-we-do",
    title: "AI search visibility work",
    headline: "ShelfSEO aI search visibility work as part of maximum search reach.",
    description: "Mention and citation readiness so brands get found in AI answers alongside Google.",
    sections: [
      {
        heading: "What this service covers",
        body: "Mention and citation readiness so brands get found in AI answers alongside Google. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "seo-first-websites",
    category: "what-we-do",
    title: "SEO-first websites",
    headline: "ShelfSEO sEO-first websites as part of maximum search reach.",
    description: "Sites built to be crawled, trusted, and converted \u2014 from $1,000 starters to corporate builds.",
    sections: [
      {
        heading: "What this service covers",
        body: "Sites built to be crawled, trusted, and converted \u2014 from $1,000 starters to corporate builds. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "website-redesign-seo",
    category: "what-we-do",
    title: "Website redesign with SEO continuity",
    headline: "ShelfSEO website redesign with SEO continuity as part of maximum search reach.",
    description: "Migrations, redirects, and IA that protect rankings during redesigns.",
    sections: [
      {
        heading: "What this service covers",
        body: "Migrations, redirects, and IA that protect rankings during redesigns. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "content-systems-for-seo",
    category: "what-we-do",
    title: "Content systems for SEO",
    headline: "ShelfSEO content systems for SEO as part of maximum search reach.",
    description: "Topic architecture and page systems that support sustained organic growth.",
    sections: [
      {
        heading: "What this service covers",
        body: "Topic architecture and page systems that support sustained organic growth. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "conversion-minded-seo",
    category: "what-we-do",
    title: "Conversion-minded SEO",
    headline: "ShelfSEO conversion-minded SEO as part of maximum search reach.",
    description: "Rankings matter when pages turn searchers into calls, forms, and demos.",
    sections: [
      {
        heading: "What this service covers",
        body: "Rankings matter when pages turn searchers into calls, forms, and demos. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "ecommerce-development-support",
    category: "what-we-do",
    title: "Ecommerce development support",
    headline: "ShelfSEO ecommerce development support as part of maximum search reach.",
    description: "Storefront and platform work when SEO growth depends on better templates and UX.",
    sections: [
      {
        heading: "What this service covers",
        body: "Storefront and platform work when SEO growth depends on better templates and UX. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "corporate-seo-programs",
    category: "what-we-do",
    title: "Corporate SEO programs",
    headline: "ShelfSEO corporate SEO programs as part of maximum search reach.",
    description: "Enterprise SEO with stakeholder process, governance, and executive reporting.",
    sections: [
      {
        heading: "What this service covers",
        body: "Enterprise SEO with stakeholder process, governance, and executive reporting. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "custom-software-when-needed",
    category: "what-we-do",
    title: "Custom software when needed",
    headline: "ShelfSEO custom software when needed as part of maximum search reach.",
    description: "Dashboards, portals, and apps when growth needs more than a marketing site.",
    sections: [
      {
        heading: "What this service covers",
        body: "Dashboards, portals, and apps when growth needs more than a marketing site. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "digital-transformation-support",
    category: "what-we-do",
    title: "Digital transformation support",
    headline: "ShelfSEO digital transformation support as part of maximum search reach.",
    description: "Practical roadmaps across search, websites, and business systems.",
    sections: [
      {
        heading: "What this service covers",
        body: "Practical roadmaps across search, websites, and business systems. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "monthly-seo-growth",
    category: "what-we-do",
    title: "Monthly SEO growth",
    headline: "ShelfSEO monthly SEO growth as part of maximum search reach.",
    description: "Ongoing rankings, technical health, content, and reporting retainers.",
    sections: [
      {
        heading: "What this service covers",
        body: "Ongoing rankings, technical health, content, and reporting retainers. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "reporting-and-dashboards",
    category: "what-we-do",
    title: "Reporting and dashboards",
    headline: "ShelfSEO reporting and dashboards as part of maximum search reach.",
    description: "Detected \u2192 Recommended \u2192 In progress \u2192 Verified status for every important issue.",
    sections: [
      {
        heading: "What this service covers",
        body: "Detected \u2192 Recommended \u2192 In progress \u2192 Verified status for every important issue. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "competitor-gap-analysis",
    category: "what-we-do",
    title: "Competitor gap analysis",
    headline: "ShelfSEO competitor gap analysis as part of maximum search reach.",
    description: "See where competitors win search demand and where you can close the gap.",
    sections: [
      {
        heading: "What this service covers",
        body: "See where competitors win search demand and where you can close the gap. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "schema-and-structured-data",
    category: "what-we-do",
    title: "Schema and structured data",
    headline: "ShelfSEO schema and structured data as part of maximum search reach.",
    description: "Help search systems understand products, services, locations, and entities.",
    sections: [
      {
        heading: "What this service covers",
        body: "Help search systems understand products, services, locations, and entities. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "core-web-vitals-work",
    category: "what-we-do",
    title: "Core Web Vitals work",
    headline: "ShelfSEO core Web Vitals work as part of maximum search reach.",
    description: "Performance fixes that support rankings and conversion on mobile.",
    sections: [
      {
        heading: "What this service covers",
        body: "Performance fixes that support rankings and conversion on mobile. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "internal-linking-systems",
    category: "what-we-do",
    title: "Internal linking systems",
    headline: "ShelfSEO internal linking systems as part of maximum search reach.",
    description: "Connect money pages to supporting content so crawl and relevance reinforce each other.",
    sections: [
      {
        heading: "What this service covers",
        body: "Connect money pages to supporting content so crawl and relevance reinforce each other. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "google-business-profile-support",
    category: "what-we-do",
    title: "Google Business Profile support",
    headline: "ShelfSEO google Business Profile support as part of maximum search reach.",
    description: "Local pack foundations for businesses that need Maps demand.",
    sections: [
      {
        heading: "What this service covers",
        body: "Local pack foundations for businesses that need Maps demand. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "migration-seo",
    category: "what-we-do",
    title: "Migration SEO",
    headline: "ShelfSEO migration SEO as part of maximum search reach.",
    description: "Protect organic equity when changing domains, platforms, or URL structures.",
    sections: [
      {
        heading: "What this service covers",
        body: "Protect organic equity when changing domains, platforms, or URL structures. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "executive-seo-reporting",
    category: "what-we-do",
    title: "Executive SEO reporting",
    headline: "ShelfSEO executive SEO reporting as part of maximum search reach.",
    description: "Clear layers for executives, marketing, and technical owners.",
    sections: [
      {
        heading: "What this service covers",
        body: "Clear layers for executives, marketing, and technical owners. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "implementation-not-just-advice",
    category: "what-we-do",
    title: "Implementation, not just advice",
    headline: "ShelfSEO implementation, not just advice as part of maximum search reach.",
    description: "We prioritize work that can ship \u2014 with human approval before deploy.",
    sections: [
      {
        heading: "What this service covers",
        body: "We prioritize work that can ship \u2014 with human approval before deploy. This work sits inside our SEO company model: diagnose, prioritize, fix, re-scan, and report.",
      },
      {
        heading: "Why it matters for reach",
        body: "Maximum reach means more qualified visibility on Google and in AI answers. Each capability above removes a specific blocker between your business and demand.",
      },
      {
        heading: "How ShelfSEO delivers it",
        body: "We start with discovery or audit findings, define scope, execute with approvals, then verify with a re-scan. Dashboard states stay transparent.",
      },
      {
        heading: "Typical buyers",
        body: "Local operators, ecommerce and SaaS brands, multi-location companies, and corporate marketing teams who need accountable SEO outcomes.",
      },
      {
        heading: "Related paths",
        body: "See our goals, how we work, and service hubs for SEO, AI search visibility, websites, and corporate programs.",
      },
    ],
    related: ["our-goals", "how-we-work", "who-we-are"],
  },
  {
    slug: "our-goals",
    category: "goals",
    title: "Our goals as an SEO company",
    headline: "Maximize qualified Google and AI search reach for clients \u2014 and prove what improved.",
    description: "Maximize qualified Google and AI search reach for clients \u2014 and prove what improved.",
    sections: [
      {
        heading: "The goal",
        body: "Maximize qualified Google and AI search reach for clients \u2014 and prove what improved.",
      },
      {
        heading: "Why this goal exists",
        body: "ShelfSEO is an SEO company. Clients hire us to be found by the right people and to understand what changed after the work.",
      },
      {
        heading: "How we pursue it",
        body: "Audits surface blockers. Fix Sprints and retainers remove them. Websites and AI reach expand capacity. Reporting closes the loop.",
      },
      {
        heading: "What we refuse",
        body: "Guaranteed #1 rankings, fake testimonials, invented phone numbers, and unpublished \u2018proof\u2019 presented as live results.",
      },
      {
        heading: "Measure it",
        body: "We track rankings, traffic quality, technical health, AI mention readiness when relevant, and Detected \u2192 Verified issue closure.",
      },
    ],
    related: ["what-we-do", "how-we-work", "who-we-are"],
  },
  {
    slug: "mission",
    category: "goals",
    title: "ShelfSEO mission",
    headline: "Organize digital presence, make brands easier to find, and show verified search outcomes.",
    description: "Organize digital presence, make brands easier to find, and show verified search outcomes.",
    sections: [
      {
        heading: "The goal",
        body: "Organize digital presence, make brands easier to find, and show verified search outcomes.",
      },
      {
        heading: "Why this goal exists",
        body: "ShelfSEO is an SEO company. Clients hire us to be found by the right people and to understand what changed after the work.",
      },
      {
        heading: "How we pursue it",
        body: "Audits surface blockers. Fix Sprints and retainers remove them. Websites and AI reach expand capacity. Reporting closes the loop.",
      },
      {
        heading: "What we refuse",
        body: "Guaranteed #1 rankings, fake testimonials, invented phone numbers, and unpublished \u2018proof\u2019 presented as live results.",
      },
      {
        heading: "Measure it",
        body: "We track rankings, traffic quality, technical health, AI mention readiness when relevant, and Detected \u2192 Verified issue closure.",
      },
    ],
    related: ["what-we-do", "how-we-work", "who-we-are"],
  },
  {
    slug: "vision-for-clients",
    category: "goals",
    title: "Vision for clients",
    headline: "Every client should know what was detected, what is being fixed, and what is verified.",
    description: "Every client should know what was detected, what is being fixed, and what is verified.",
    sections: [
      {
        heading: "The goal",
        body: "Every client should know what was detected, what is being fixed, and what is verified.",
      },
      {
        heading: "Why this goal exists",
        body: "ShelfSEO is an SEO company. Clients hire us to be found by the right people and to understand what changed after the work.",
      },
      {
        heading: "How we pursue it",
        body: "Audits surface blockers. Fix Sprints and retainers remove them. Websites and AI reach expand capacity. Reporting closes the loop.",
      },
      {
        heading: "What we refuse",
        body: "Guaranteed #1 rankings, fake testimonials, invented phone numbers, and unpublished \u2018proof\u2019 presented as live results.",
      },
      {
        heading: "Measure it",
        body: "We track rankings, traffic quality, technical health, AI mention readiness when relevant, and Detected \u2192 Verified issue closure.",
      },
    ],
    related: ["what-we-do", "how-we-work", "who-we-are"],
  },
  {
    slug: "goal-google-rankings",
    category: "goals",
    title: "Goal: stronger Google rankings",
    headline: "Win more organic rankings for commercial, local, and category intent that drives leads.",
    description: "Win more organic rankings for commercial, local, and category intent that drives leads.",
    sections: [
      {
        heading: "The goal",
        body: "Win more organic rankings for commercial, local, and category intent that drives leads.",
      },
      {
        heading: "Why this goal exists",
        body: "ShelfSEO is an SEO company. Clients hire us to be found by the right people and to understand what changed after the work.",
      },
      {
        heading: "How we pursue it",
        body: "Audits surface blockers. Fix Sprints and retainers remove them. Websites and AI reach expand capacity. Reporting closes the loop.",
      },
      {
        heading: "What we refuse",
        body: "Guaranteed #1 rankings, fake testimonials, invented phone numbers, and unpublished \u2018proof\u2019 presented as live results.",
      },
      {
        heading: "Measure it",
        body: "We track rankings, traffic quality, technical health, AI mention readiness when relevant, and Detected \u2192 Verified issue closure.",
      },
    ],
    related: ["what-we-do", "how-we-work", "who-we-are"],
  },
  {
    slug: "goal-ai-search-reach",
    category: "goals",
    title: "Goal: AI search reach",
    headline: "Increase accurate mentions and citations in AI answers without unsupported placement promises.",
    description: "Increase accurate mentions and citations in AI answers without unsupported placement promises.",
    sections: [
      {
        heading: "The goal",
        body: "Increase accurate mentions and citations in AI answers without unsupported placement promises.",
      },
      {
        heading: "Why this goal exists",
        body: "ShelfSEO is an SEO company. Clients hire us to be found by the right people and to understand what changed after the work.",
      },
      {
        heading: "How we pursue it",
        body: "Audits surface blockers. Fix Sprints and retainers remove them. Websites and AI reach expand capacity. Reporting closes the loop.",
      },
      {
        heading: "What we refuse",
        body: "Guaranteed #1 rankings, fake testimonials, invented phone numbers, and unpublished \u2018proof\u2019 presented as live results.",
      },
      {
        heading: "Measure it",
        body: "We track rankings, traffic quality, technical health, AI mention readiness when relevant, and Detected \u2192 Verified issue closure.",
      },
    ],
    related: ["what-we-do", "how-we-work", "who-we-are"],
  },
  {
    slug: "goal-more-leads",
    category: "goals",
    title: "Goal: more qualified leads",
    headline: "Turn search visibility into calls, forms, demos, and revenue opportunities.",
    description: "Turn search visibility into calls, forms, demos, and revenue opportunities.",
    sections: [
      {
        heading: "The goal",
        body: "Turn search visibility into calls, forms, demos, and revenue opportunities.",
      },
      {
        heading: "Why this goal exists",
        body: "ShelfSEO is an SEO company. Clients hire us to be found by the right people and to understand what changed after the work.",
      },
      {
        heading: "How we pursue it",
        body: "Audits surface blockers. Fix Sprints and retainers remove them. Websites and AI reach expand capacity. Reporting closes the loop.",
      },
      {
        heading: "What we refuse",
        body: "Guaranteed #1 rankings, fake testimonials, invented phone numbers, and unpublished \u2018proof\u2019 presented as live results.",
      },
      {
        heading: "Measure it",
        body: "We track rankings, traffic quality, technical health, AI mention readiness when relevant, and Detected \u2192 Verified issue closure.",
      },
    ],
    related: ["what-we-do", "how-we-work", "who-we-are"],
  },
  {
    slug: "goal-seo-ready-websites",
    category: "goals",
    title: "Goal: SEO-ready websites",
    headline: "Ship sites that can rank and convert \u2014 not brochure pages that block growth.",
    description: "Ship sites that can rank and convert \u2014 not brochure pages that block growth.",
    sections: [
      {
        heading: "The goal",
        body: "Ship sites that can rank and convert \u2014 not brochure pages that block growth.",
      },
      {
        heading: "Why this goal exists",
        body: "ShelfSEO is an SEO company. Clients hire us to be found by the right people and to understand what changed after the work.",
      },
      {
        heading: "How we pursue it",
        body: "Audits surface blockers. Fix Sprints and retainers remove them. Websites and AI reach expand capacity. Reporting closes the loop.",
      },
      {
        heading: "What we refuse",
        body: "Guaranteed #1 rankings, fake testimonials, invented phone numbers, and unpublished \u2018proof\u2019 presented as live results.",
      },
      {
        heading: "Measure it",
        body: "We track rankings, traffic quality, technical health, AI mention readiness when relevant, and Detected \u2192 Verified issue closure.",
      },
    ],
    related: ["what-we-do", "how-we-work", "who-we-are"],
  },
  {
    slug: "goal-honest-proof",
    category: "goals",
    title: "Goal: honest proof",
    headline: "Use sample labels until real results are approved. Never invent reviews or awards.",
    description: "Use sample labels until real results are approved. Never invent reviews or awards.",
    sections: [
      {
        heading: "The goal",
        body: "Use sample labels until real results are approved. Never invent reviews or awards.",
      },
      {
        heading: "Why this goal exists",
        body: "ShelfSEO is an SEO company. Clients hire us to be found by the right people and to understand what changed after the work.",
      },
      {
        heading: "How we pursue it",
        body: "Audits surface blockers. Fix Sprints and retainers remove them. Websites and AI reach expand capacity. Reporting closes the loop.",
      },
      {
        heading: "What we refuse",
        body: "Guaranteed #1 rankings, fake testimonials, invented phone numbers, and unpublished \u2018proof\u2019 presented as live results.",
      },
      {
        heading: "Measure it",
        body: "We track rankings, traffic quality, technical health, AI mention readiness when relevant, and Detected \u2192 Verified issue closure.",
      },
    ],
    related: ["what-we-do", "how-we-work", "who-we-are"],
  },
  {
    slug: "goal-nationwide-coverage",
    category: "goals",
    title: "Goal: nationwide coverage",
    headline: "Serve U.S. businesses from NYC HQ with market-aware local and national programs.",
    description: "Serve U.S. businesses from NYC HQ with market-aware local and national programs.",
    sections: [
      {
        heading: "The goal",
        body: "Serve U.S. businesses from NYC HQ with market-aware local and national programs.",
      },
      {
        heading: "Why this goal exists",
        body: "ShelfSEO is an SEO company. Clients hire us to be found by the right people and to understand what changed after the work.",
      },
      {
        heading: "How we pursue it",
        body: "Audits surface blockers. Fix Sprints and retainers remove them. Websites and AI reach expand capacity. Reporting closes the loop.",
      },
      {
        heading: "What we refuse",
        body: "Guaranteed #1 rankings, fake testimonials, invented phone numbers, and unpublished \u2018proof\u2019 presented as live results.",
      },
      {
        heading: "Measure it",
        body: "We track rankings, traffic quality, technical health, AI mention readiness when relevant, and Detected \u2192 Verified issue closure.",
      },
    ],
    related: ["what-we-do", "how-we-work", "who-we-are"],
  },
  {
    slug: "goal-enterprise-readiness",
    category: "goals",
    title: "Goal: enterprise readiness",
    headline: "Support stakeholders, documentation, security questions, and executive reporting.",
    description: "Support stakeholders, documentation, security questions, and executive reporting.",
    sections: [
      {
        heading: "The goal",
        body: "Support stakeholders, documentation, security questions, and executive reporting.",
      },
      {
        heading: "Why this goal exists",
        body: "ShelfSEO is an SEO company. Clients hire us to be found by the right people and to understand what changed after the work.",
      },
      {
        heading: "How we pursue it",
        body: "Audits surface blockers. Fix Sprints and retainers remove them. Websites and AI reach expand capacity. Reporting closes the loop.",
      },
      {
        heading: "What we refuse",
        body: "Guaranteed #1 rankings, fake testimonials, invented phone numbers, and unpublished \u2018proof\u2019 presented as live results.",
      },
      {
        heading: "Measure it",
        body: "We track rankings, traffic quality, technical health, AI mention readiness when relevant, and Detected \u2192 Verified issue closure.",
      },
    ],
    related: ["what-we-do", "how-we-work", "who-we-are"],
  },
  {
    slug: "goal-fixed-scope-clarity",
    category: "goals",
    title: "Goal: fixed-scope clarity",
    headline: "Make audits, Fix Sprints, and starters understandable before work begins.",
    description: "Make audits, Fix Sprints, and starters understandable before work begins.",
    sections: [
      {
        heading: "The goal",
        body: "Make audits, Fix Sprints, and starters understandable before work begins.",
      },
      {
        heading: "Why this goal exists",
        body: "ShelfSEO is an SEO company. Clients hire us to be found by the right people and to understand what changed after the work.",
      },
      {
        heading: "How we pursue it",
        body: "Audits surface blockers. Fix Sprints and retainers remove them. Websites and AI reach expand capacity. Reporting closes the loop.",
      },
      {
        heading: "What we refuse",
        body: "Guaranteed #1 rankings, fake testimonials, invented phone numbers, and unpublished \u2018proof\u2019 presented as live results.",
      },
      {
        heading: "Measure it",
        body: "We track rankings, traffic quality, technical health, AI mention readiness when relevant, and Detected \u2192 Verified issue closure.",
      },
    ],
    related: ["what-we-do", "how-we-work", "who-we-are"],
  },
  {
    slug: "goal-human-approval",
    category: "goals",
    title: "Goal: human approval before deploy",
    headline: "Clients stay in control. Auto-approve stays off unless they choose otherwise.",
    description: "Clients stay in control. Auto-approve stays off unless they choose otherwise.",
    sections: [
      {
        heading: "The goal",
        body: "Clients stay in control. Auto-approve stays off unless they choose otherwise.",
      },
      {
        heading: "Why this goal exists",
        body: "ShelfSEO is an SEO company. Clients hire us to be found by the right people and to understand what changed after the work.",
      },
      {
        heading: "How we pursue it",
        body: "Audits surface blockers. Fix Sprints and retainers remove them. Websites and AI reach expand capacity. Reporting closes the loop.",
      },
      {
        heading: "What we refuse",
        body: "Guaranteed #1 rankings, fake testimonials, invented phone numbers, and unpublished \u2018proof\u2019 presented as live results.",
      },
      {
        heading: "Measure it",
        body: "We track rankings, traffic quality, technical health, AI mention readiness when relevant, and Detected \u2192 Verified issue closure.",
      },
    ],
    related: ["what-we-do", "how-we-work", "who-we-are"],
  },
  {
    slug: "goal-long-term-growth",
    category: "goals",
    title: "Goal: long-term growth systems",
    headline: "Build foundations that support monthly SEO, content, and platform expansion.",
    description: "Build foundations that support monthly SEO, content, and platform expansion.",
    sections: [
      {
        heading: "The goal",
        body: "Build foundations that support monthly SEO, content, and platform expansion.",
      },
      {
        heading: "Why this goal exists",
        body: "ShelfSEO is an SEO company. Clients hire us to be found by the right people and to understand what changed after the work.",
      },
      {
        heading: "How we pursue it",
        body: "Audits surface blockers. Fix Sprints and retainers remove them. Websites and AI reach expand capacity. Reporting closes the loop.",
      },
      {
        heading: "What we refuse",
        body: "Guaranteed #1 rankings, fake testimonials, invented phone numbers, and unpublished \u2018proof\u2019 presented as live results.",
      },
      {
        heading: "Measure it",
        body: "We track rankings, traffic quality, technical health, AI mention readiness when relevant, and Detected \u2192 Verified issue closure.",
      },
    ],
    related: ["what-we-do", "how-we-work", "who-we-are"],
  },
  {
    slug: "goal-brand-trust",
    category: "goals",
    title: "Goal: brand trust",
    headline: "Look and operate like a serious technology and analytics company \u2014 not a freelance gimmick.",
    description: "Look and operate like a serious technology and analytics company \u2014 not a freelance gimmick.",
    sections: [
      {
        heading: "The goal",
        body: "Look and operate like a serious technology and analytics company \u2014 not a freelance gimmick.",
      },
      {
        heading: "Why this goal exists",
        body: "ShelfSEO is an SEO company. Clients hire us to be found by the right people and to understand what changed after the work.",
      },
      {
        heading: "How we pursue it",
        body: "Audits surface blockers. Fix Sprints and retainers remove them. Websites and AI reach expand capacity. Reporting closes the loop.",
      },
      {
        heading: "What we refuse",
        body: "Guaranteed #1 rankings, fake testimonials, invented phone numbers, and unpublished \u2018proof\u2019 presented as live results.",
      },
      {
        heading: "Measure it",
        body: "We track rankings, traffic quality, technical health, AI mention readiness when relevant, and Detected \u2192 Verified issue closure.",
      },
    ],
    related: ["what-we-do", "how-we-work", "who-we-are"],
  },
  {
    slug: "success-definition",
    category: "goals",
    title: "How we define success",
    headline: "Success is verified improvement in search visibility, lead quality, and page health \u2014 not vanity metrics alone.",
    description: "Success is verified improvement in search visibility, lead quality, and page health \u2014 not vanity metrics alone.",
    sections: [
      {
        heading: "The goal",
        body: "Success is verified improvement in search visibility, lead quality, and page health \u2014 not vanity metrics alone.",
      },
      {
        heading: "Why this goal exists",
        body: "ShelfSEO is an SEO company. Clients hire us to be found by the right people and to understand what changed after the work.",
      },
      {
        heading: "How we pursue it",
        body: "Audits surface blockers. Fix Sprints and retainers remove them. Websites and AI reach expand capacity. Reporting closes the loop.",
      },
      {
        heading: "What we refuse",
        body: "Guaranteed #1 rankings, fake testimonials, invented phone numbers, and unpublished \u2018proof\u2019 presented as live results.",
      },
      {
        heading: "Measure it",
        body: "We track rankings, traffic quality, technical health, AI mention readiness when relevant, and Detected \u2192 Verified issue closure.",
      },
    ],
    related: ["what-we-do", "how-we-work", "who-we-are"],
  },
  {
    slug: "how-we-work",
    category: "how-we-work",
    title: "How ShelfSEO works",
    headline: "Crawl \u2192 Diagnose \u2192 Prioritize \u2192 Fix \u2192 Approve \u2192 Deploy \u2192 Re-scan \u2192 Report.",
    description: "Crawl \u2192 Diagnose \u2192 Prioritize \u2192 Fix \u2192 Approve \u2192 Deploy \u2192 Re-scan \u2192 Report.",
    sections: [
      {
        heading: "Operating model",
        body: "Crawl \u2192 Diagnose \u2192 Prioritize \u2192 Fix \u2192 Approve \u2192 Deploy \u2192 Re-scan \u2192 Report.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "detected-to-verified",
    category: "how-we-work",
    title: "Detected \u2192 Verified reporting",
    headline: "Every important issue moves through Detected, Recommended, In progress, and Verified.",
    description: "Every important issue moves through Detected, Recommended, In progress, and Verified.",
    sections: [
      {
        heading: "Operating model",
        body: "Every important issue moves through Detected, Recommended, In progress, and Verified.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "audit-first-approach",
    category: "how-we-work",
    title: "Audit-first approach",
    headline: "We diagnose before we sell a large retainer whenever the problem set is unclear.",
    description: "We diagnose before we sell a large retainer whenever the problem set is unclear.",
    sections: [
      {
        heading: "Operating model",
        body: "We diagnose before we sell a large retainer whenever the problem set is unclear.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "prioritization-method",
    category: "how-we-work",
    title: "Prioritization method",
    headline: "Highest-impact ranking and conversion issues first \u2014 not a dump of 200 unresolved errors.",
    description: "Highest-impact ranking and conversion issues first \u2014 not a dump of 200 unresolved errors.",
    sections: [
      {
        heading: "Operating model",
        body: "Highest-impact ranking and conversion issues first \u2014 not a dump of 200 unresolved errors.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "human-in-the-loop",
    category: "how-we-work",
    title: "Human-in-the-loop delivery",
    headline: "Recommendations can be generated quickly; shipping still requires review and approval.",
    description: "Recommendations can be generated quickly; shipping still requires review and approval.",
    sections: [
      {
        heading: "Operating model",
        body: "Recommendations can be generated quickly; shipping still requires review and approval.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "re-scan-proof",
    category: "how-we-work",
    title: "Re-scan proof",
    headline: "After fixes deploy, we re-scan to confirm the issue state changed.",
    description: "After fixes deploy, we re-scan to confirm the issue state changed.",
    sections: [
      {
        heading: "Operating model",
        body: "After fixes deploy, we re-scan to confirm the issue state changed.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "client-communication",
    category: "how-we-work",
    title: "Client communication",
    headline: "Clear owners, due dates, and status so marketing and founders are never guessing.",
    description: "Clear owners, due dates, and status so marketing and founders are never guessing.",
    sections: [
      {
        heading: "Operating model",
        body: "Clear owners, due dates, and status so marketing and founders are never guessing.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "local-vs-national-packaging",
    category: "how-we-work",
    title: "Local vs national packaging",
    headline: "Starter and local SEO packages stay separate from national and corporate engagements.",
    description: "Starter and local SEO packages stay separate from national and corporate engagements.",
    sections: [
      {
        heading: "Operating model",
        body: "Starter and local SEO packages stay separate from national and corporate engagements.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "corporate-delivery-model",
    category: "how-we-work",
    title: "Corporate delivery model",
    headline: "Assessments, RACI, milestones, and executive reporting for multi-stakeholder teams.",
    description: "Assessments, RACI, milestones, and executive reporting for multi-stakeholder teams.",
    sections: [
      {
        heading: "Operating model",
        body: "Assessments, RACI, milestones, and executive reporting for multi-stakeholder teams.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "website-delivery-model",
    category: "how-we-work",
    title: "Website delivery model",
    headline: "Starter, Growth, and Corporate website scopes with SEO foundations built in.",
    description: "Starter, Growth, and Corporate website scopes with SEO foundations built in.",
    sections: [
      {
        heading: "Operating model",
        body: "Starter, Growth, and Corporate website scopes with SEO foundations built in.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "data-and-privacy-stance",
    category: "how-we-work",
    title: "Data and privacy stance",
    headline: "Consent on forms, clear policies, and no invented contact details on the public site.",
    description: "Consent on forms, clear policies, and no invented contact details on the public site.",
    sections: [
      {
        heading: "Operating model",
        body: "Consent on forms, clear policies, and no invented contact details on the public site.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "security-minded-delivery",
    category: "how-we-work",
    title: "Security-minded delivery",
    headline: "Sensible access, documentation, and care for enterprise questionnaires.",
    description: "Sensible access, documentation, and care for enterprise questionnaires.",
    sections: [
      {
        heading: "Operating model",
        body: "Sensible access, documentation, and care for enterprise questionnaires.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "tools-and-technology",
    category: "how-we-work",
    title: "Tools and technology",
    headline: "Crawling, reporting, and implementation workflows that support SEO operators and clients.",
    description: "Crawling, reporting, and implementation workflows that support SEO operators and clients.",
    sections: [
      {
        heading: "Operating model",
        body: "Crawling, reporting, and implementation workflows that support SEO operators and clients.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "sample-vs-live-proof",
    category: "how-we-work",
    title: "Sample vs live proof",
    headline: "Dashboards may show sample data; portfolio and case studies mark what is live.",
    description: "Dashboards may show sample data; portfolio and case studies mark what is live.",
    sections: [
      {
        heading: "Operating model",
        body: "Dashboards may show sample data; portfolio and case studies mark what is live.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "engagement-kickoff",
    category: "how-we-work",
    title: "Engagement kickoff",
    headline: "Goals, access, crawl baseline, priority list, and first sprint plan.",
    description: "Goals, access, crawl baseline, priority list, and first sprint plan.",
    sections: [
      {
        heading: "Operating model",
        body: "Goals, access, crawl baseline, priority list, and first sprint plan.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "ongoing-retainer-cadence",
    category: "how-we-work",
    title: "Ongoing retainer cadence",
    headline: "Monthly priorities, shipped fixes, content or technical work, and status reporting.",
    description: "Monthly priorities, shipped fixes, content or technical work, and status reporting.",
    sections: [
      {
        heading: "Operating model",
        body: "Monthly priorities, shipped fixes, content or technical work, and status reporting.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "escalation-and-support",
    category: "how-we-work",
    title: "Escalation and support",
    headline: "Clear paths for urgent indexing, outage, or migration issues during active work.",
    description: "Clear paths for urgent indexing, outage, or migration issues during active work.",
    sections: [
      {
        heading: "Operating model",
        body: "Clear paths for urgent indexing, outage, or migration issues during active work.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "quality-bar",
    category: "how-we-work",
    title: "Quality bar",
    headline: "We prefer fewer high-impact shipped fixes over endless unread audit PDFs.",
    description: "We prefer fewer high-impact shipped fixes over endless unread audit PDFs.",
    sections: [
      {
        heading: "Operating model",
        body: "We prefer fewer high-impact shipped fixes over endless unread audit PDFs.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "collaboration-with-internal-teams",
    category: "how-we-work",
    title: "Collaboration with internal teams",
    headline: "We work with in-house marketing and engineering when they own deploy or brand.",
    description: "We work with in-house marketing and engineering when they own deploy or brand.",
    sections: [
      {
        heading: "Operating model",
        body: "We work with in-house marketing and engineering when they own deploy or brand.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "hand-off-and-ownership",
    category: "how-we-work",
    title: "Hand-off and ownership",
    headline: "Clients keep ownership of sites, analytics, and accounts \u2014 ShelfSEO does not lock assets away.",
    description: "Clients keep ownership of sites, analytics, and accounts \u2014 ShelfSEO does not lock assets away.",
    sections: [
      {
        heading: "Operating model",
        body: "Clients keep ownership of sites, analytics, and accounts \u2014 ShelfSEO does not lock assets away.",
      },
      {
        heading: "Why clients care",
        body: "SEO fails when agencies disappear into jargon. ShelfSEO makes the work visible and verifiable.",
      },
      {
        heading: "Connection to who we are",
        body: "We are an SEO company built around accountability \u2014 audits that lead to fixes, and fixes that lead to proof.",
      },
      {
        heading: "Connection to our goals",
        body: "Process exists to maximize reach and lead quality, not to sell busywork.",
      },
      {
        heading: "Start here",
        body: "Use /audit for a free check, /contact for scoped work, or /sample-report to see the reporting model labeled as sample.",
      },
    ],
    related: ["our-goals", "what-we-do", "who-we-are"],
  },
  {
    slug: "for-local-businesses",
    category: "buyers",
    title: "For local businesses",
    headline: "Websites from $1,000, local SEO, Maps visibility, and Fix Sprints for service companies.",
    description: "Websites from $1,000, local SEO, Maps visibility, and Fix Sprints for service companies.",
    sections: [
      {
        heading: "Buyer fit",
        body: "Websites from $1,000, local SEO, Maps visibility, and Fix Sprints for service companies.",
      },
      {
        heading: "What we optimize for",
        body: "Qualified reach and leads. We align page systems, technical health, and conversion paths to how your buyers search.",
      },
      {
        heading: "What engagement looks like",
        body: "Audit or assessment \u2192 prioritized plan \u2192 Fix Sprint or retainer \u2192 website support if needed \u2192 Detected \u2192 Verified reporting.",
      },
      {
        heading: "Goals we share with you",
        body: "More findability on Google and AI surfaces, clearer site structure, and proof that shipped work mattered.",
      },
      {
        heading: "CTA",
        body: "Request a quote on /contact, start with /audit, or explore /seo and /ai-search-visibility.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "for-nationwide-brands",
    category: "buyers",
    title: "For nationwide brands",
    headline: "National SEO, ecommerce/SaaS SEO, and AI search reach across U.S. markets.",
    description: "National SEO, ecommerce/SaaS SEO, and AI search reach across U.S. markets.",
    sections: [
      {
        heading: "Buyer fit",
        body: "National SEO, ecommerce/SaaS SEO, and AI search reach across U.S. markets.",
      },
      {
        heading: "What we optimize for",
        body: "Qualified reach and leads. We align page systems, technical health, and conversion paths to how your buyers search.",
      },
      {
        heading: "What engagement looks like",
        body: "Audit or assessment \u2192 prioritized plan \u2192 Fix Sprint or retainer \u2192 website support if needed \u2192 Detected \u2192 Verified reporting.",
      },
      {
        heading: "Goals we share with you",
        body: "More findability on Google and AI surfaces, clearer site structure, and proof that shipped work mattered.",
      },
      {
        heading: "CTA",
        body: "Request a quote on /contact, start with /audit, or explore /seo and /ai-search-visibility.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "for-corporate-teams",
    category: "buyers",
    title: "For corporate teams",
    headline: "Enterprise SEO, platforms, assessments, and executive-ready reporting.",
    description: "Enterprise SEO, platforms, assessments, and executive-ready reporting.",
    sections: [
      {
        heading: "Buyer fit",
        body: "Enterprise SEO, platforms, assessments, and executive-ready reporting.",
      },
      {
        heading: "What we optimize for",
        body: "Qualified reach and leads. We align page systems, technical health, and conversion paths to how your buyers search.",
      },
      {
        heading: "What engagement looks like",
        body: "Audit or assessment \u2192 prioritized plan \u2192 Fix Sprint or retainer \u2192 website support if needed \u2192 Detected \u2192 Verified reporting.",
      },
      {
        heading: "Goals we share with you",
        body: "More findability on Google and AI surfaces, clearer site structure, and proof that shipped work mattered.",
      },
      {
        heading: "CTA",
        body: "Request a quote on /contact, start with /audit, or explore /seo and /ai-search-visibility.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "for-law-firms",
    category: "buyers",
    title: "For law firms",
    headline: "Practice-area SEO, intake clarity, and professional websites that support qualified matters.",
    description: "Practice-area SEO, intake clarity, and professional websites that support qualified matters.",
    sections: [
      {
        heading: "Buyer fit",
        body: "Practice-area SEO, intake clarity, and professional websites that support qualified matters.",
      },
      {
        heading: "What we optimize for",
        body: "Qualified reach and leads. We align page systems, technical health, and conversion paths to how your buyers search.",
      },
      {
        heading: "What engagement looks like",
        body: "Audit or assessment \u2192 prioritized plan \u2192 Fix Sprint or retainer \u2192 website support if needed \u2192 Detected \u2192 Verified reporting.",
      },
      {
        heading: "Goals we share with you",
        body: "More findability on Google and AI surfaces, clearer site structure, and proof that shipped work mattered.",
      },
      {
        heading: "CTA",
        body: "Request a quote on /contact, start with /audit, or explore /seo and /ai-search-visibility.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "for-medical-practices",
    category: "buyers",
    title: "For medical and dental practices",
    headline: "Service pages, local SEO, and mobile booking paths that win appointment demand.",
    description: "Service pages, local SEO, and mobile booking paths that win appointment demand.",
    sections: [
      {
        heading: "Buyer fit",
        body: "Service pages, local SEO, and mobile booking paths that win appointment demand.",
      },
      {
        heading: "What we optimize for",
        body: "Qualified reach and leads. We align page systems, technical health, and conversion paths to how your buyers search.",
      },
      {
        heading: "What engagement looks like",
        body: "Audit or assessment \u2192 prioritized plan \u2192 Fix Sprint or retainer \u2192 website support if needed \u2192 Detected \u2192 Verified reporting.",
      },
      {
        heading: "Goals we share with you",
        body: "More findability on Google and AI surfaces, clearer site structure, and proof that shipped work mattered.",
      },
      {
        heading: "CTA",
        body: "Request a quote on /contact, start with /audit, or explore /seo and /ai-search-visibility.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "for-contractors",
    category: "buyers",
    title: "For contractors",
    headline: "Service-area pages, call CTAs, and local SEO for trade businesses.",
    description: "Service-area pages, call CTAs, and local SEO for trade businesses.",
    sections: [
      {
        heading: "Buyer fit",
        body: "Service-area pages, call CTAs, and local SEO for trade businesses.",
      },
      {
        heading: "What we optimize for",
        body: "Qualified reach and leads. We align page systems, technical health, and conversion paths to how your buyers search.",
      },
      {
        heading: "What engagement looks like",
        body: "Audit or assessment \u2192 prioritized plan \u2192 Fix Sprint or retainer \u2192 website support if needed \u2192 Detected \u2192 Verified reporting.",
      },
      {
        heading: "Goals we share with you",
        body: "More findability on Google and AI surfaces, clearer site structure, and proof that shipped work mattered.",
      },
      {
        heading: "CTA",
        body: "Request a quote on /contact, start with /audit, or explore /seo and /ai-search-visibility.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "for-real-estate",
    category: "buyers",
    title: "For real estate",
    headline: "Market and service SEO with trustworthy page systems for agents and firms.",
    description: "Market and service SEO with trustworthy page systems for agents and firms.",
    sections: [
      {
        heading: "Buyer fit",
        body: "Market and service SEO with trustworthy page systems for agents and firms.",
      },
      {
        heading: "What we optimize for",
        body: "Qualified reach and leads. We align page systems, technical health, and conversion paths to how your buyers search.",
      },
      {
        heading: "What engagement looks like",
        body: "Audit or assessment \u2192 prioritized plan \u2192 Fix Sprint or retainer \u2192 website support if needed \u2192 Detected \u2192 Verified reporting.",
      },
      {
        heading: "Goals we share with you",
        body: "More findability on Google and AI surfaces, clearer site structure, and proof that shipped work mattered.",
      },
      {
        heading: "CTA",
        body: "Request a quote on /contact, start with /audit, or explore /seo and /ai-search-visibility.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "for-ecommerce-brands",
    category: "buyers",
    title: "For ecommerce brands",
    headline: "Template SEO, schema, and conversion paths that protect revenue pages.",
    description: "Template SEO, schema, and conversion paths that protect revenue pages.",
    sections: [
      {
        heading: "Buyer fit",
        body: "Template SEO, schema, and conversion paths that protect revenue pages.",
      },
      {
        heading: "What we optimize for",
        body: "Qualified reach and leads. We align page systems, technical health, and conversion paths to how your buyers search.",
      },
      {
        heading: "What engagement looks like",
        body: "Audit or assessment \u2192 prioritized plan \u2192 Fix Sprint or retainer \u2192 website support if needed \u2192 Detected \u2192 Verified reporting.",
      },
      {
        heading: "Goals we share with you",
        body: "More findability on Google and AI surfaces, clearer site structure, and proof that shipped work mattered.",
      },
      {
        heading: "CTA",
        body: "Request a quote on /contact, start with /audit, or explore /seo and /ai-search-visibility.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "for-saas-companies",
    category: "buyers",
    title: "For SaaS companies",
    headline: "Bottom-funnel SEO for product, comparison, and evaluation journeys.",
    description: "Bottom-funnel SEO for product, comparison, and evaluation journeys.",
    sections: [
      {
        heading: "Buyer fit",
        body: "Bottom-funnel SEO for product, comparison, and evaluation journeys.",
      },
      {
        heading: "What we optimize for",
        body: "Qualified reach and leads. We align page systems, technical health, and conversion paths to how your buyers search.",
      },
      {
        heading: "What engagement looks like",
        body: "Audit or assessment \u2192 prioritized plan \u2192 Fix Sprint or retainer \u2192 website support if needed \u2192 Detected \u2192 Verified reporting.",
      },
      {
        heading: "Goals we share with you",
        body: "More findability on Google and AI surfaces, clearer site structure, and proof that shipped work mattered.",
      },
      {
        heading: "CTA",
        body: "Request a quote on /contact, start with /audit, or explore /seo and /ai-search-visibility.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "for-multi-location-companies",
    category: "buyers",
    title: "For multi-location companies",
    headline: "Location page systems and governance that scale without thin duplicates.",
    description: "Location page systems and governance that scale without thin duplicates.",
    sections: [
      {
        heading: "Buyer fit",
        body: "Location page systems and governance that scale without thin duplicates.",
      },
      {
        heading: "What we optimize for",
        body: "Qualified reach and leads. We align page systems, technical health, and conversion paths to how your buyers search.",
      },
      {
        heading: "What engagement looks like",
        body: "Audit or assessment \u2192 prioritized plan \u2192 Fix Sprint or retainer \u2192 website support if needed \u2192 Detected \u2192 Verified reporting.",
      },
      {
        heading: "Goals we share with you",
        body: "More findability on Google and AI surfaces, clearer site structure, and proof that shipped work mattered.",
      },
      {
        heading: "CTA",
        body: "Request a quote on /contact, start with /audit, or explore /seo and /ai-search-visibility.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "for-nyc-businesses",
    category: "buyers",
    title: "For NYC businesses",
    headline: "NYC-based team with borough-aware local SEO and professional-service focus.",
    description: "NYC-based team with borough-aware local SEO and professional-service focus.",
    sections: [
      {
        heading: "Buyer fit",
        body: "NYC-based team with borough-aware local SEO and professional-service focus.",
      },
      {
        heading: "What we optimize for",
        body: "Qualified reach and leads. We align page systems, technical health, and conversion paths to how your buyers search.",
      },
      {
        heading: "What engagement looks like",
        body: "Audit or assessment \u2192 prioritized plan \u2192 Fix Sprint or retainer \u2192 website support if needed \u2192 Detected \u2192 Verified reporting.",
      },
      {
        heading: "Goals we share with you",
        body: "More findability on Google and AI surfaces, clearer site structure, and proof that shipped work mattered.",
      },
      {
        heading: "CTA",
        body: "Request a quote on /contact, start with /audit, or explore /seo and /ai-search-visibility.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "for-startups",
    category: "buyers",
    title: "For startups",
    headline: "Fast SEO-ready websites and focused audits when budget and speed both matter.",
    description: "Fast SEO-ready websites and focused audits when budget and speed both matter.",
    sections: [
      {
        heading: "Buyer fit",
        body: "Fast SEO-ready websites and focused audits when budget and speed both matter.",
      },
      {
        heading: "What we optimize for",
        body: "Qualified reach and leads. We align page systems, technical health, and conversion paths to how your buyers search.",
      },
      {
        heading: "What engagement looks like",
        body: "Audit or assessment \u2192 prioritized plan \u2192 Fix Sprint or retainer \u2192 website support if needed \u2192 Detected \u2192 Verified reporting.",
      },
      {
        heading: "Goals we share with you",
        body: "More findability on Google and AI surfaces, clearer site structure, and proof that shipped work mattered.",
      },
      {
        heading: "CTA",
        body: "Request a quote on /contact, start with /audit, or explore /seo and /ai-search-visibility.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "for-marketing-leaders",
    category: "buyers",
    title: "For marketing leaders",
    headline: "Roadmaps, priorities, and reporting layers that executives can use.",
    description: "Roadmaps, priorities, and reporting layers that executives can use.",
    sections: [
      {
        heading: "Buyer fit",
        body: "Roadmaps, priorities, and reporting layers that executives can use.",
      },
      {
        heading: "What we optimize for",
        body: "Qualified reach and leads. We align page systems, technical health, and conversion paths to how your buyers search.",
      },
      {
        heading: "What engagement looks like",
        body: "Audit or assessment \u2192 prioritized plan \u2192 Fix Sprint or retainer \u2192 website support if needed \u2192 Detected \u2192 Verified reporting.",
      },
      {
        heading: "Goals we share with you",
        body: "More findability on Google and AI surfaces, clearer site structure, and proof that shipped work mattered.",
      },
      {
        heading: "CTA",
        body: "Request a quote on /contact, start with /audit, or explore /seo and /ai-search-visibility.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "for-agencies-partners",
    category: "buyers",
    title: "For agencies and partners",
    headline: "Implementation-minded SEO support when partners need shipping capacity.",
    description: "Implementation-minded SEO support when partners need shipping capacity.",
    sections: [
      {
        heading: "Buyer fit",
        body: "Implementation-minded SEO support when partners need shipping capacity.",
      },
      {
        heading: "What we optimize for",
        body: "Qualified reach and leads. We align page systems, technical health, and conversion paths to how your buyers search.",
      },
      {
        heading: "What engagement looks like",
        body: "Audit or assessment \u2192 prioritized plan \u2192 Fix Sprint or retainer \u2192 website support if needed \u2192 Detected \u2192 Verified reporting.",
      },
      {
        heading: "Goals we share with you",
        body: "More findability on Google and AI surfaces, clearer site structure, and proof that shipped work mattered.",
      },
      {
        heading: "CTA",
        body: "Request a quote on /contact, start with /audit, or explore /seo and /ai-search-visibility.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "when-to-hire-shelfseo",
    category: "buyers",
    title: "When to hire ShelfSEO",
    headline: "Hire us when you need diagnosis, fixes, SEO-ready sites, and verified search outcomes \u2014 not vanity decks.",
    description: "Hire us when you need diagnosis, fixes, SEO-ready sites, and verified search outcomes \u2014 not vanity decks.",
    sections: [
      {
        heading: "Buyer fit",
        body: "Hire us when you need diagnosis, fixes, SEO-ready sites, and verified search outcomes \u2014 not vanity decks.",
      },
      {
        heading: "What we optimize for",
        body: "Qualified reach and leads. We align page systems, technical health, and conversion paths to how your buyers search.",
      },
      {
        heading: "What engagement looks like",
        body: "Audit or assessment \u2192 prioritized plan \u2192 Fix Sprint or retainer \u2192 website support if needed \u2192 Detected \u2192 Verified reporting.",
      },
      {
        heading: "Goals we share with you",
        body: "More findability on Google and AI surfaces, clearer site structure, and proof that shipped work mattered.",
      },
      {
        heading: "CTA",
        body: "Request a quote on /contact, start with /audit, or explore /seo and /ai-search-visibility.",
      },
    ],
    related: ["what-we-do", "our-goals", "how-we-work"],
  },
  {
    slug: "trust-principles",
    category: "trust",
    title: "Trust principles",
    headline: "No fake logos, awards, reviews, or guaranteed rankings. Real portfolio when approved.",
    description: "No fake logos, awards, reviews, or guaranteed rankings. Real portfolio when approved.",
    sections: [
      {
        heading: "Principle",
        body: "No fake logos, awards, reviews, or guaranteed rankings. Real portfolio when approved.",
      },
      {
        heading: "Why it matters for SEO companies",
        body: "Search buyers are skeptical for good reasons. Trust signals on our own site must match the advice we give clients.",
      },
      {
        heading: "How this supports our goals",
        body: "Maximum reach only works long-term if the brand stays credible with Google, clients, and partners.",
      },
      {
        heading: "Related reading",
        body: "See who we are, how we work, and our goals for the full company picture.",
      },
    ],
    related: ["who-we-are", "our-goals", "how-we-work"],
  },
  {
    slug: "no-guaranteed-rankings",
    category: "trust",
    title: "No guaranteed rankings",
    headline: "SEO has variables. We commit to process, prioritization, and verification \u2014 not impossible promises.",
    description: "SEO has variables. We commit to process, prioritization, and verification \u2014 not impossible promises.",
    sections: [
      {
        heading: "Principle",
        body: "SEO has variables. We commit to process, prioritization, and verification \u2014 not impossible promises.",
      },
      {
        heading: "Why it matters for SEO companies",
        body: "Search buyers are skeptical for good reasons. Trust signals on our own site must match the advice we give clients.",
      },
      {
        heading: "How this supports our goals",
        body: "Maximum reach only works long-term if the brand stays credible with Google, clients, and partners.",
      },
      {
        heading: "Related reading",
        body: "See who we are, how we work, and our goals for the full company picture.",
      },
    ],
    related: ["who-we-are", "our-goals", "how-we-work"],
  },
  {
    slug: "honest-contact-details",
    category: "trust",
    title: "Honest contact details",
    headline: "We publish real contact paths only. No placeholder phone numbers on the marketing site.",
    description: "We publish real contact paths only. No placeholder phone numbers on the marketing site.",
    sections: [
      {
        heading: "Principle",
        body: "We publish real contact paths only. No placeholder phone numbers on the marketing site.",
      },
      {
        heading: "Why it matters for SEO companies",
        body: "Search buyers are skeptical for good reasons. Trust signals on our own site must match the advice we give clients.",
      },
      {
        heading: "How this supports our goals",
        body: "Maximum reach only works long-term if the brand stays credible with Google, clients, and partners.",
      },
      {
        heading: "Related reading",
        body: "See who we are, how we work, and our goals for the full company picture.",
      },
    ],
    related: ["who-we-are", "our-goals", "how-we-work"],
  },
  {
    slug: "consent-and-forms",
    category: "trust",
    title: "Consent and forms",
    headline: "Lead forms require consent and protect against obvious spam before any follow-up.",
    description: "Lead forms require consent and protect against obvious spam before any follow-up.",
    sections: [
      {
        heading: "Principle",
        body: "Lead forms require consent and protect against obvious spam before any follow-up.",
      },
      {
        heading: "Why it matters for SEO companies",
        body: "Search buyers are skeptical for good reasons. Trust signals on our own site must match the advice we give clients.",
      },
      {
        heading: "How this supports our goals",
        body: "Maximum reach only works long-term if the brand stays credible with Google, clients, and partners.",
      },
      {
        heading: "Related reading",
        body: "See who we are, how we work, and our goals for the full company picture.",
      },
    ],
    related: ["who-we-are", "our-goals", "how-we-work"],
  },
  {
    slug: "sample-data-labeling",
    category: "trust",
    title: "Sample data labeling",
    headline: "Product samples and fictional metrics are labeled so buyers are never misled.",
    description: "Product samples and fictional metrics are labeled so buyers are never misled.",
    sections: [
      {
        heading: "Principle",
        body: "Product samples and fictional metrics are labeled so buyers are never misled.",
      },
      {
        heading: "Why it matters for SEO companies",
        body: "Search buyers are skeptical for good reasons. Trust signals on our own site must match the advice we give clients.",
      },
      {
        heading: "How this supports our goals",
        body: "Maximum reach only works long-term if the brand stays credible with Google, clients, and partners.",
      },
      {
        heading: "Related reading",
        body: "See who we are, how we work, and our goals for the full company picture.",
      },
    ],
    related: ["who-we-are", "our-goals", "how-we-work"],
  },
  {
    slug: "live-portfolio-standard",
    category: "trust",
    title: "Live portfolio standard",
    headline: "We prefer live sites \u2014 Petshiwu, Petalswift, JetAeris, Stevdan \u2014 over invented case studies.",
    description: "We prefer live sites \u2014 Petshiwu, Petalswift, JetAeris, Stevdan \u2014 over invented case studies.",
    sections: [
      {
        heading: "Principle",
        body: "We prefer live sites \u2014 Petshiwu, Petalswift, JetAeris, Stevdan \u2014 over invented case studies.",
      },
      {
        heading: "Why it matters for SEO companies",
        body: "Search buyers are skeptical for good reasons. Trust signals on our own site must match the advice we give clients.",
      },
      {
        heading: "How this supports our goals",
        body: "Maximum reach only works long-term if the brand stays credible with Google, clients, and partners.",
      },
      {
        heading: "Related reading",
        body: "See who we are, how we work, and our goals for the full company picture.",
      },
    ],
    related: ["who-we-are", "our-goals", "how-we-work"],
  },
  {
    slug: "accessibility-commitment",
    category: "trust",
    title: "Accessibility commitment",
    headline: "Marketing and product surfaces should remain usable and readable.",
    description: "Marketing and product surfaces should remain usable and readable.",
    sections: [
      {
        heading: "Principle",
        body: "Marketing and product surfaces should remain usable and readable.",
      },
      {
        heading: "Why it matters for SEO companies",
        body: "Search buyers are skeptical for good reasons. Trust signals on our own site must match the advice we give clients.",
      },
      {
        heading: "How this supports our goals",
        body: "Maximum reach only works long-term if the brand stays credible with Google, clients, and partners.",
      },
      {
        heading: "Related reading",
        body: "See who we are, how we work, and our goals for the full company picture.",
      },
    ],
    related: ["who-we-are", "our-goals", "how-we-work"],
  },
  {
    slug: "security-overview-public",
    category: "trust",
    title: "Public security overview",
    headline: "We document sensible security and support practices for buyers who ask.",
    description: "We document sensible security and support practices for buyers who ask.",
    sections: [
      {
        heading: "Principle",
        body: "We document sensible security and support practices for buyers who ask.",
      },
      {
        heading: "Why it matters for SEO companies",
        body: "Search buyers are skeptical for good reasons. Trust signals on our own site must match the advice we give clients.",
      },
      {
        heading: "How this supports our goals",
        body: "Maximum reach only works long-term if the brand stays credible with Google, clients, and partners.",
      },
      {
        heading: "Related reading",
        body: "See who we are, how we work, and our goals for the full company picture.",
      },
    ],
    related: ["who-we-are", "our-goals", "how-we-work"],
  },
  {
    slug: "pricing-honesty",
    category: "trust",
    title: "Pricing honesty",
    headline: "Starters and ranges are published as starting points; final quotes depend on scope.",
    description: "Starters and ranges are published as starting points; final quotes depend on scope.",
    sections: [
      {
        heading: "Principle",
        body: "Starters and ranges are published as starting points; final quotes depend on scope.",
      },
      {
        heading: "Why it matters for SEO companies",
        body: "Search buyers are skeptical for good reasons. Trust signals on our own site must match the advice we give clients.",
      },
      {
        heading: "How this supports our goals",
        body: "Maximum reach only works long-term if the brand stays credible with Google, clients, and partners.",
      },
      {
        heading: "Related reading",
        body: "See who we are, how we work, and our goals for the full company picture.",
      },
    ],
    related: ["who-we-are", "our-goals", "how-we-work"],
  },
  {
    slug: "what-we-will-not-do",
    category: "trust",
    title: "What we will not do",
    headline: "We will not stuff keywords, buy fake links as a strategy pitch, or fabricate social proof.",
    description: "We will not stuff keywords, buy fake links as a strategy pitch, or fabricate social proof.",
    sections: [
      {
        heading: "Principle",
        body: "We will not stuff keywords, buy fake links as a strategy pitch, or fabricate social proof.",
      },
      {
        heading: "Why it matters for SEO companies",
        body: "Search buyers are skeptical for good reasons. Trust signals on our own site must match the advice we give clients.",
      },
      {
        heading: "How this supports our goals",
        body: "Maximum reach only works long-term if the brand stays credible with Google, clients, and partners.",
      },
      {
        heading: "Related reading",
        body: "See who we are, how we work, and our goals for the full company picture.",
      },
    ],
    related: ["who-we-are", "our-goals", "how-we-work"],
  },
  {
    slug: "organize-digital-presence",
    category: "capabilities",
    title: "Organize your digital presence",
    headline: "Structure sites, entities, and content so search systems can understand and trust you.",
    description: "Structure sites, entities, and content so search systems can understand and trust you.",
    sections: [
      {
        heading: "Idea",
        body: "Structure sites, entities, and content so search systems can understand and trust you.",
      },
      {
        heading: "Who we are in this context",
        body: "ShelfSEO is a NYC-based SEO company helping U.S. businesses maximize Google and AI search reach.",
      },
      {
        heading: "What we do about it",
        body: "We audit, prioritize, implement, and verify. Websites and AI visibility support the same outcome: being found by the right audience.",
      },
      {
        heading: "Goal alignment",
        body: "Every principle above maps to our goal of qualified reach plus honest proof.",
      },
    ],
    related: ["who-we-are", "what-we-do", "our-goals"],
  },
  {
    slug: "become-easier-to-find",
    category: "capabilities",
    title: "Become easier to find",
    headline: "Reduce friction between search intent and the page that should win the click or citation.",
    description: "Reduce friction between search intent and the page that should win the click or citation.",
    sections: [
      {
        heading: "Idea",
        body: "Reduce friction between search intent and the page that should win the click or citation.",
      },
      {
        heading: "Who we are in this context",
        body: "ShelfSEO is a NYC-based SEO company helping U.S. businesses maximize Google and AI search reach.",
      },
      {
        heading: "What we do about it",
        body: "We audit, prioritize, implement, and verify. Websites and AI visibility support the same outcome: being found by the right audience.",
      },
      {
        heading: "Goal alignment",
        body: "Every principle above maps to our goal of qualified reach plus honest proof.",
      },
    ],
    related: ["who-we-are", "what-we-do", "our-goals"],
  },
  {
    slug: "search-visibility-definition",
    category: "capabilities",
    title: "What search visibility means to us",
    headline: "Rankings, impressions, AI mentions, local pack presence, and page eligibility to be crawled.",
    description: "Rankings, impressions, AI mentions, local pack presence, and page eligibility to be crawled.",
    sections: [
      {
        heading: "Idea",
        body: "Rankings, impressions, AI mentions, local pack presence, and page eligibility to be crawled.",
      },
      {
        heading: "Who we are in this context",
        body: "ShelfSEO is a NYC-based SEO company helping U.S. businesses maximize Google and AI search reach.",
      },
      {
        heading: "What we do about it",
        body: "We audit, prioritize, implement, and verify. Websites and AI visibility support the same outcome: being found by the right audience.",
      },
      {
        heading: "Goal alignment",
        body: "Every principle above maps to our goal of qualified reach plus honest proof.",
      },
    ],
    related: ["who-we-are", "what-we-do", "our-goals"],
  },
  {
    slug: "qualified-traffic-over-vanity",
    category: "capabilities",
    title: "Qualified traffic over vanity",
    headline: "We optimize for demand that can convert \u2014 not empty volume.",
    description: "We optimize for demand that can convert \u2014 not empty volume.",
    sections: [
      {
        heading: "Idea",
        body: "We optimize for demand that can convert \u2014 not empty volume.",
      },
      {
        heading: "Who we are in this context",
        body: "ShelfSEO is a NYC-based SEO company helping U.S. businesses maximize Google and AI search reach.",
      },
      {
        heading: "What we do about it",
        body: "We audit, prioritize, implement, and verify. Websites and AI visibility support the same outcome: being found by the right audience.",
      },
      {
        heading: "Goal alignment",
        body: "Every principle above maps to our goal of qualified reach plus honest proof.",
      },
    ],
    related: ["who-we-are", "what-we-do", "our-goals"],
  },
  {
    slug: "page-by-page-accountability",
    category: "capabilities",
    title: "Page-by-page accountability",
    headline: "Important URLs get findings, owners, and verification \u2014 not only sitewide averages.",
    description: "Important URLs get findings, owners, and verification \u2014 not only sitewide averages.",
    sections: [
      {
        heading: "Idea",
        body: "Important URLs get findings, owners, and verification \u2014 not only sitewide averages.",
      },
      {
        heading: "Who we are in this context",
        body: "ShelfSEO is a NYC-based SEO company helping U.S. businesses maximize Google and AI search reach.",
      },
      {
        heading: "What we do about it",
        body: "We audit, prioritize, implement, and verify. Websites and AI visibility support the same outcome: being found by the right audience.",
      },
      {
        heading: "Goal alignment",
        body: "Every principle above maps to our goal of qualified reach plus honest proof.",
      },
    ],
    related: ["who-we-are", "what-we-do", "our-goals"],
  },
  {
    slug: "entity-and-brand-clarity",
    category: "capabilities",
    title: "Entity and brand clarity",
    headline: "Consistent NAP, about information, and brand facts help Google and AI systems describe you accurately.",
    description: "Consistent NAP, about information, and brand facts help Google and AI systems describe you accurately.",
    sections: [
      {
        heading: "Idea",
        body: "Consistent NAP, about information, and brand facts help Google and AI systems describe you accurately.",
      },
      {
        heading: "Who we are in this context",
        body: "ShelfSEO is a NYC-based SEO company helping U.S. businesses maximize Google and AI search reach.",
      },
      {
        heading: "What we do about it",
        body: "We audit, prioritize, implement, and verify. Websites and AI visibility support the same outcome: being found by the right audience.",
      },
      {
        heading: "Goal alignment",
        body: "Every principle above maps to our goal of qualified reach plus honest proof.",
      },
    ],
    related: ["who-we-are", "what-we-do", "our-goals"],
  },
  {
    slug: "commercial-intent-focus",
    category: "capabilities",
    title: "Commercial intent focus",
    headline: "Priority goes to queries and pages tied to revenue, appointments, and pipeline.",
    description: "Priority goes to queries and pages tied to revenue, appointments, and pipeline.",
    sections: [
      {
        heading: "Idea",
        body: "Priority goes to queries and pages tied to revenue, appointments, and pipeline.",
      },
      {
        heading: "Who we are in this context",
        body: "ShelfSEO is a NYC-based SEO company helping U.S. businesses maximize Google and AI search reach.",
      },
      {
        heading: "What we do about it",
        body: "We audit, prioritize, implement, and verify. Websites and AI visibility support the same outcome: being found by the right audience.",
      },
      {
        heading: "Goal alignment",
        body: "Every principle above maps to our goal of qualified reach plus honest proof.",
      },
    ],
    related: ["who-we-are", "what-we-do", "our-goals"],
  },
  {
    slug: "local-intent-focus",
    category: "capabilities",
    title: "Local intent focus",
    headline: "Neighborhood, service-area, and Maps intent for businesses that win nearby demand.",
    description: "Neighborhood, service-area, and Maps intent for businesses that win nearby demand.",
    sections: [
      {
        heading: "Idea",
        body: "Neighborhood, service-area, and Maps intent for businesses that win nearby demand.",
      },
      {
        heading: "Who we are in this context",
        body: "ShelfSEO is a NYC-based SEO company helping U.S. businesses maximize Google and AI search reach.",
      },
      {
        heading: "What we do about it",
        body: "We audit, prioritize, implement, and verify. Websites and AI visibility support the same outcome: being found by the right audience.",
      },
      {
        heading: "Goal alignment",
        body: "Every principle above maps to our goal of qualified reach plus honest proof.",
      },
    ],
    related: ["who-we-are", "what-we-do", "our-goals"],
  },
  {
    slug: "national-intent-focus",
    category: "capabilities",
    title: "National intent focus",
    headline: "Category and comparison intent for brands selling across the United States.",
    description: "Category and comparison intent for brands selling across the United States.",
    sections: [
      {
        heading: "Idea",
        body: "Category and comparison intent for brands selling across the United States.",
      },
      {
        heading: "Who we are in this context",
        body: "ShelfSEO is a NYC-based SEO company helping U.S. businesses maximize Google and AI search reach.",
      },
      {
        heading: "What we do about it",
        body: "We audit, prioritize, implement, and verify. Websites and AI visibility support the same outcome: being found by the right audience.",
      },
      {
        heading: "Goal alignment",
        body: "Every principle above maps to our goal of qualified reach plus honest proof.",
      },
    ],
    related: ["who-we-are", "what-we-do", "our-goals"],
  },
  {
    slug: "ai-answer-readiness",
    category: "capabilities",
    title: "AI answer readiness",
    headline: "Clear facts, structure, and corroborating pages so assistants can cite you accurately.",
    description: "Clear facts, structure, and corroborating pages so assistants can cite you accurately.",
    sections: [
      {
        heading: "Idea",
        body: "Clear facts, structure, and corroborating pages so assistants can cite you accurately.",
      },
      {
        heading: "Who we are in this context",
        body: "ShelfSEO is a NYC-based SEO company helping U.S. businesses maximize Google and AI search reach.",
      },
      {
        heading: "What we do about it",
        body: "We audit, prioritize, implement, and verify. Websites and AI visibility support the same outcome: being found by the right audience.",
      },
      {
        heading: "Goal alignment",
        body: "Every principle above maps to our goal of qualified reach plus honest proof.",
      },
    ],
    related: ["who-we-are", "what-we-do", "our-goals"],
  },
  {
    slug: "continuous-improvement-loop",
    category: "capabilities",
    title: "Continuous improvement loop",
    headline: "Ship \u2192 measure \u2192 re-prioritize. SEO is a system, not a one-time project.",
    description: "Ship \u2192 measure \u2192 re-prioritize. SEO is a system, not a one-time project.",
    sections: [
      {
        heading: "Idea",
        body: "Ship \u2192 measure \u2192 re-prioritize. SEO is a system, not a one-time project.",
      },
      {
        heading: "Who we are in this context",
        body: "ShelfSEO is a NYC-based SEO company helping U.S. businesses maximize Google and AI search reach.",
      },
      {
        heading: "What we do about it",
        body: "We audit, prioritize, implement, and verify. Websites and AI visibility support the same outcome: being found by the right audience.",
      },
      {
        heading: "Goal alignment",
        body: "Every principle above maps to our goal of qualified reach plus honest proof.",
      },
    ],
    related: ["who-we-are", "what-we-do", "our-goals"],
  },
  {
    slug: "education-for-buyers",
    category: "capabilities",
    title: "Education for buyers",
    headline: "We explain findings in plain language so founders and marketing leaders can decide.",
    description: "We explain findings in plain language so founders and marketing leaders can decide.",
    sections: [
      {
        heading: "Idea",
        body: "We explain findings in plain language so founders and marketing leaders can decide.",
      },
      {
        heading: "Who we are in this context",
        body: "ShelfSEO is a NYC-based SEO company helping U.S. businesses maximize Google and AI search reach.",
      },
      {
        heading: "What we do about it",
        body: "We audit, prioritize, implement, and verify. Websites and AI visibility support the same outcome: being found by the right audience.",
      },
      {
        heading: "Goal alignment",
        body: "Every principle above maps to our goal of qualified reach plus honest proof.",
      },
    ],
    related: ["who-we-are", "what-we-do", "our-goals"],
  },
  {
    slug: "shelfseo-differentiation",
    category: "capabilities",
    title: "ShelfSEO differentiation",
    headline: "We design, fix, connect data, and show improvement \u2014 not charts without implementation.",
    description: "We design, fix, connect data, and show improvement \u2014 not charts without implementation.",
    sections: [
      {
        heading: "Idea",
        body: "We design, fix, connect data, and show improvement \u2014 not charts without implementation.",
      },
      {
        heading: "Who we are in this context",
        body: "ShelfSEO is a NYC-based SEO company helping U.S. businesses maximize Google and AI search reach.",
      },
      {
        heading: "What we do about it",
        body: "We audit, prioritize, implement, and verify. Websites and AI visibility support the same outcome: being found by the right audience.",
      },
      {
        heading: "Goal alignment",
        body: "Every principle above maps to our goal of qualified reach plus honest proof.",
      },
    ],
    related: ["who-we-are", "what-we-do", "our-goals"],
  },
  {
    slug: "from-agency-to-platform",
    category: "capabilities",
    title: "From agency to platform",
    headline: "Agency delivery today; reporting and digital systems that can scale with the company.",
    description: "Agency delivery today; reporting and digital systems that can scale with the company.",
    sections: [
      {
        heading: "Idea",
        body: "Agency delivery today; reporting and digital systems that can scale with the company.",
      },
      {
        heading: "Who we are in this context",
        body: "ShelfSEO is a NYC-based SEO company helping U.S. businesses maximize Google and AI search reach.",
      },
      {
        heading: "What we do about it",
        body: "We audit, prioritize, implement, and verify. Websites and AI visibility support the same outcome: being found by the right audience.",
      },
      {
        heading: "Goal alignment",
        body: "Every principle above maps to our goal of qualified reach plus honest proof.",
      },
    ],
    related: ["who-we-are", "what-we-do", "our-goals"],
  },
  {
    slug: "crawlable-company-information",
    category: "capabilities",
    title: "Crawlable company information",
    headline: "This knowledge hub exists so Google and people can learn who we are, what we do, and what we aim to achieve.",
    description: "This knowledge hub exists so Google and people can learn who we are, what we do, and what we aim to achieve.",
    sections: [
      {
        heading: "Idea",
        body: "This knowledge hub exists so Google and people can learn who we are, what we do, and what we aim to achieve.",
      },
      {
        heading: "Who we are in this context",
        body: "ShelfSEO is a NYC-based SEO company helping U.S. businesses maximize Google and AI search reach.",
      },
      {
        heading: "What we do about it",
        body: "We audit, prioritize, implement, and verify. Websites and AI visibility support the same outcome: being found by the right audience.",
      },
      {
        heading: "Goal alignment",
        body: "Every principle above maps to our goal of qualified reach plus honest proof.",
      },
    ],
    related: ["who-we-are", "what-we-do", "our-goals"],
  },
];

export function getCompanyKnowledge(slug: string) {
  return companyKnowledgePages.find((page) => page.slug === slug);
}

export function companyKnowledgeByCategory(category: CompanyKnowledgeCategory) {
  return companyKnowledgePages.filter((page) => page.category === category);
}

