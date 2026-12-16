import type { ZeroCodeSeoFix } from "@/components/workspace/zero-code-seo-fix-cards";
import { meridianTrailShoe } from "@/lib/fixtures/storefront-product";

/** Sample plain-English fixes for store owners — never invents live prices/keys. */
export function buildZeroCodeSampleFixes(): ZeroCodeSeoFix[] {
  const p = meridianTrailShoe;

  return [
    {
      id: "zc-title-meta",
      title: "Strengthen product title & meta description",
      category: "Search & AI Visibility",
      impact: "High Impact",
      plainEnglishWhy:
        "Search and AI shopping answers need a clear product name and short benefit line. Vague titles make your PDP look weaker than rivals.",
      stepsNoCode: [
        "Open your product page in the store admin.",
        "Replace the SEO title with the ready-to-use copy below.",
        "Paste the meta description into the SEO/snippet fields and save.",
        "Re-run Free Store Check after publishing.",
      ],
      readyCopyText: `${p.name} | Waterproof Trail Running Shoe · ${p.brand}\nLightweight waterproof trail shoe for mud and rain. Clear size & return details for confident checkout.`,
      estimatedScoreLift: 8,
      builderPromptHandoff: `Update PDP SEO title/description for ${p.name} using grounded brand/SKU props only; keep Auto-approve OFF.`,
    },
    {
      id: "zc-shipping-returns",
      title: "Clarify shipping & return wording for shoppers",
      category: "Product & Policy Clarity",
      impact: "High Impact",
      plainEnglishWhy:
        "Agents and buyers hesitate when shipping windows and returns are vague. Plain policy copy raises trust without coding.",
      stepsNoCode: [
        "Open Shipping / Returns settings (or the PDP policy block).",
        "Paste the ready-to-use policy sentences below.",
        "Confirm days and regions match your real store policy—do not invent numbers.",
        "Save and re-check the URL.",
      ],
      readyCopyText:
        "Orders ship within 2–4 business days after payment. Free returns within 30 days of delivery when items are unused with tags attached. Contact support for prepaid return labels where available.",
      estimatedScoreLift: 7,
      builderPromptHandoff:
        "Bind shipping/return copy to policy CMS props on the PDP; leave returnWindowDays as TODO until CMS confirms — never invent keys.",
    },
    {
      id: "zc-product-facts",
      title: "Add scannable product facts for AI answers",
      category: "Product & Policy Clarity",
      impact: "Medium Impact",
      plainEnglishWhy:
        "AI overviews and shopping agents quote short factual bullets. Specs buried in paragraphs get skipped.",
      stepsNoCode: [
        "Edit the product description section.",
        "Add a short “Key facts” list using the copy below.",
        "Keep only facts you can verify from inventory (SKU, materials, use case).",
        "Publish and re-scan.",
      ],
      readyCopyText: `Key facts\n• SKU: ${p.sku}\n• Brand: ${p.brand}\n• Use: waterproof trail running\n• Availability: in stock when shown on site`,
      estimatedScoreLift: 5,
      builderPromptHandoff: `Add a Key facts block on the ${p.name} PDP bound to catalog props (sku, brand, availability) — zero hallucination.`,
    },
    {
      id: "zc-ucp-ready",
      title: "Prepare your store for AI shopping agents (UCP)",
      category: "Agent / UCP Readiness",
      impact: "High Impact",
      plainEnglishWhy:
        "Without a public store profile agents can discover, AI shoppers cannot verify checkout capabilities. Owners start with policy clarity; builders add the technical file.",
      stepsNoCode: [
        "Confirm your live store domain and support contact are correct.",
        "Copy the owner checklist text below into your internal ops notes.",
        "Click Send to Code Studio so a builder can add /.well-known/ucp safely.",
        "Do not invent payment keys—leave those as TODOs for your PSP.",
      ],
      readyCopyText:
        "Owner checklist: (1) Confirm production domain. (2) Confirm support email. (3) Confirm return window days from real policy. (4) Ask developer to publish /.well-known/ucp with null endpoints until REST/MCP URLs are ready—never paste secret API keys into the storefront.",
      estimatedScoreLift: 12,
      builderPromptHandoff:
        "Create public/.well-known/ucp (UCP 2026-01-11) with null endpoints and TODO for REST/MCP/A2A URLs and PSP handler IDs — Auto-approve OFF.",
    },
  ];
}
