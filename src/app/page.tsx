import type { Metadata } from "next";
import { MarketingHome } from "@/components/landing/marketing-home";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title:
    "ShelfSEO — Fixable Google & AI visibility for ecommerce teams",
  description:
    "ShelfSEO finds what prevents your store from appearing in Google, AI answers, and agentic shopping results, then turns findings into reviewable Shopify/GitHub fixes.",
});

/** Public marketing homepage — trial dashboard lives at /projects (noindex). */
export default function HomePage() {
  return <MarketingHome />;
}
