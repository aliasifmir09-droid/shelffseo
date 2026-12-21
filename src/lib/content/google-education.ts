/** Official sources these guides explain. Do not invent policy text. */
export const googleEducationSources = [
  {
    label: "Creating helpful, reliable, people-first content",
    href: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
    reviewed: "2026-10-05",
  },
  {
    label: "Guidance on generative AI content",
    href: "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content",
    reviewed: "2026-12-01",
  },
  {
    label: "Spam policies for Google Web Search",
    href: "https://developers.google.com/search/docs/essentials/spam-policies",
    reviewed: "2026-11-23",
  },
  {
    label: "Google Search Essentials",
    href: "https://developers.google.com/search/docs/essentials",
    reviewed: "current public docs",
  },
  {
    label: "SEO Starter Guide",
    href: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    reviewed: "current public docs",
  },
] as const;

export const educationByline = {
  publisher: "ShelfSEO",
  legalName: "Shelf SEO Inc",
  path: "/about",
  reviewed: "December 21, 2026",
  how: "ShelfSEO prepared these guides with AI assistance, then checked the policy claims against the official Google pages listed in Sources before publishing. Google’s pages can change. If a sentence here and the official page disagree, follow the official page.",
  why: "Business owners ask us what they are allowed to publish. This is the explanation we want them to have before they hire a content program.",
} as const;
