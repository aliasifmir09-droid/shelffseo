/** Shareable Before vs After prospect pitch — sample until live scan. */

export type PitchMetric = {
  label: string;
  before: string;
  after: string;
};

export type PitchFinding = {
  title: string;
  before: string;
  after: string;
  exclusive: boolean;
};

export type ProspectPitch = {
  domain: string;
  mode: "sample";
  shareSlug: string;
  headline: string;
  metrics: PitchMetric[];
  findings: PitchFinding[];
  diffPreview: { filePath: string; before: string; after: string };
};

export function sampleProspectPitch(
  domain = "prospect-store.example",
): ProspectPitch {
  return {
    domain,
    mode: "sample",
    shareSlug: "pitch-northline-demo",
    headline: "Before vs After — AI shopping + US Google readiness",
    metrics: [
      { label: "SEO score", before: "61", after: "84" },
      { label: "Agent Readiness", before: "34", after: "78" },
      { label: "AI Visibility", before: "12%", after: "41%" },
      { label: "Hallucination risks", before: "5", after: "0 open" },
    ],
    findings: [
      {
        title: "Missing UCP/ACP feed attributes",
        before: "Agents cannot match waterproof + traction constraints.",
        after: "Catalog metafields + Product props bound; feed validator green.",
        exclusive: true,
      },
      {
        title: "AI states wrong return window",
        before: "ChatGPT invents 90-day returns.",
        after: "MerchantReturnPolicy + FAQ override from real policy TODO.",
        exclusive: true,
      },
      {
        title: "Thin PDP titles",
        before: "Meridian Shoe | Brand",
        after: "Waterproof men's trail runners with Vibram traction — catalog props.",
        exclusive: true,
      },
      {
        title: "Organic keyword gaps",
        before: "Rivals own commercial head terms.",
        after: "Keyword Gap hubs + internal links queued (research-suite).",
        exclusive: false,
      },
    ],
    diffPreview: {
      filePath: "app/products/[slug]/page.tsx",
      before: `export const metadata = {
  title: "Meridian Shoe | Northline",
  description: "Shop our trail shoe.",
};`,
      after: `export const metadata = {
  title: \`\${product.name} — Waterproof Trail Runner | \${product.brand}\`,
  description: product.description, // props-bound, never invented
};`,
    },
  };
}
