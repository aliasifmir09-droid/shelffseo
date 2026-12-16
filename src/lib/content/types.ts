export type Faq = { q: string; a: string };

export type ServiceItem = {
  slug: string;
  name: string;
  title: string;
  description: string;
  whoFor: string;
  deliverables: string[];
  timeline: string;
  startingPrice: string;
  faqs: Faq[];
};

export type IndustryItem = {
  slug: string;
  name: string;
  title: string;
  description: string;
  problems: string[];
  recommendedServices: string[];
  pricingNote: string;
  examples: string[];
};

export type OverviewService = {
  slug: string;
  name: string;
  summary: string;
  whoFor: string;
  deliverables: string[];
  timeline: string;
  startingPrice: string;
  href: string;
  accent: "blue" | "violet" | "teal" | "navy";
};
