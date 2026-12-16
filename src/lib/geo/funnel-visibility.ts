import { meridianTrailShoe } from "@/lib/fixtures/storefront-product";

export type FunnelStage = "Discovery" | "Comparison" | "Ready-to-Buy";

export type FunnelPrompt = {
  stage: FunnelStage;
  prompt: string;
  aiWinner: string;
  you: "win" | "trap" | "gap" | "footnote";
  fix: string;
};

export const FUNNEL_PROMPTS_SAMPLE: FunnelPrompt[] = [
  {
    stage: "Discovery",
    prompt: "What are waterproof trail running shoes?",
    aiWinner: "informational guides",
    you: "footnote",
    fix: "Category hub + FAQ schema",
  },
  {
    stage: "Discovery",
    prompt: "How to choose trail shoes for mud",
    aiWinner: "YouTube / listicles",
    you: "gap",
    fix: "Citation seeding + care HowTo",
  },
  {
    stage: "Comparison",
    prompt: "Northline Meridian vs Salomon waterproof",
    aiWinner: "shop.salomon.example",
    you: "trap",
    fix: "Comparison table from live props",
  },
  {
    stage: "Comparison",
    prompt: "Best waterproof trail shoe for wide feet",
    aiWinner: "www.hoka.example",
    you: "trap",
    fix: "Fit/width specs in Product props",
  },
  {
    stage: "Comparison",
    prompt: "Meridian vs Hoka trail grip",
    aiWinner: "www.hoka.example",
    you: "gap",
    fix: "Outsole / Vibram fact block",
  },
  {
    stage: "Ready-to-Buy",
    prompt: "Buy waterproof trail runners under $150",
    aiWinner: "shop.salomon.example",
    you: "trap",
    fix: `Offer price $${meridianTrailShoe.price} + availability bind`,
  },
  {
    stage: "Ready-to-Buy",
    prompt: "Meridian trail shoe return policy",
    aiWinner: "—",
    you: "gap",
    fix: "MerchantReturnPolicy TODO days",
  },
];

export function sampleComparisonTableDiff(): { before: string; after: string } {
  const p = meridianTrailShoe;
  return {
    before: `<section class="compare">
  <h2>Compare</h2>
  <p>See our trail shoe.</p>
</section>`,
    after: `<section class="compare">
  <h2>${p.name} vs typical waterproof trail rivals</h2>
  <table>
    <tr><th>Spec</th><th>${p.brand}</th><th>Rival (cited)</th></tr>
    <tr><td>Price</td><td>${p.currency} ${p.price}</td><td>TODO rival live price</td></tr>
    <tr><td>Outsole</td><td>Vibram Megagrip</td><td>Varies</td></tr>
    <tr><td>Waterproof</td><td>Yes (catalog)</td><td>Often claimed</td></tr>
    <tr><td>Shipping</td><td>${p.shippingEstimate}</td><td>TODO</td></tr>
  </table>
  <!-- Never invent rival prices — leave TODO until sourced -->
</section>`,
  };
}
