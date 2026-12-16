import type { Metadata } from "next";
import { MarketingPage } from "@/components/site/marketing-page";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/solutions/shopify",
  title: "Shopify SEO & AI shopping readiness",
  description:
    "ShelfSEO for Shopify teams: PDP schema, feeds, UCP/ACP readiness, and reviewable theme/code diffs with Auto-approve OFF.",
});

export default function ShopifySolutionPage() {
  return (
    <MarketingPage
      eyebrow="Use case · Shopify"
      title="Shopify visibility that becomes a reviewable fix"
      description="Audit PDPs and collections for Google and AI shopping readiness, then ship approved Liquid/HTML/JSON-LD diffs — without turning Auto-approve on."
      primaryCta={{ href: "/free-url-test", label: "Run a free URL test" }}
    >
      <ul className="grid gap-3 sm:grid-cols-2">
        {[
          "Product and collection schema checks",
          "Agentic commerce / UCP starter manifests",
          "No-code copy for merchants + code studio for builders",
          "GitHub / Shopify diff path with human approval",
        ].map((item) => (
          <li
            key={item}
            className="rounded-2xl border border-[#E8EAF2] bg-white p-4 text-sm text-[#4A5B73]"
          >
            {item}
          </li>
        ))}
      </ul>
    </MarketingPage>
  );
}
