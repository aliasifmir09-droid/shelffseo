import type { Metadata } from "next";
import { MarketingPage } from "@/components/site/marketing-page";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/integrations",
  title: "Integrations — Shopify, GitHub, DataForSEO",
  description:
    "ShelfSEO integrations — Shopify, GitHub, GA4, DataForSEO, OpenRouter, Merchant feeds.",
});

const integrations = [
  {
    name: "Shopify",
    status: "Sample · push ready",
    detail: "Theme liquid, metafields, and catalog-bound Product/Offer schema.",
  },
  {
    name: "GitHub",
    status: "Sample · PR queue",
    detail: "One-click PR branches for UCP, /llms.txt, and PDP diffs. Auto-approve OFF.",
  },
  {
    name: "Google Analytics 4",
    status: "TODO bind",
    detail: "Bot crawl → citation → session attribution once webhook/secret bound.",
  },
  {
    name: "DataForSEO",
    status: "Optional secret",
    detail: "Live SERP, on-page, and labs when DATAFORSEO_* secrets are set.",
  },
  {
    name: "OpenRouter",
    status: "Optional secret",
    detail: "Grounded code agent for Autopilot patches when OPENROUTER_API_KEY is set.",
  },
  {
    name: "Merchant / Shopping feeds",
    status: "Sample audit",
    detail: "GTIN, availability, shipping, returns readiness for AI shopping programs.",
  },
];

export default function IntegrationsPage() {
  return (
    <MarketingPage
      eyebrow="Integrations · competitor parity"
      title="Connect the stack buyers already use"
      description="Semrush and Ahrefs sell connectors; ShelfSEO wires Shopify, GitHub, and AI shopping feeds so findings become deployable patches."
      primaryCta={{ href: "/tools/diff-pusher", label: "Open Shopify / GitHub pusher" }}
    >
      <ul className="grid gap-3 sm:grid-cols-2">
        {integrations.map((item) => (
          <li
            key={item.name}
            className="rounded-xl border border-[#D7E0EE] bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.04)]"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-semibold text-[#0B1220]">{item.name}</h2>
              <span className="font-mono text-[10px] uppercase tracking-wide text-[#008CA3]">
                {item.status}
              </span>
            </div>
            <p className="mt-2 text-sm text-[#4A5B73]">{item.detail}</p>
          </li>
        ))}
      </ul>
    </MarketingPage>
  );
}
