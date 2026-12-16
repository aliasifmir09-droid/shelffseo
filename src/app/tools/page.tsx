import type { Metadata } from "next";
import { ToolsHub } from "@/components/tools/tools-hub";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/tools",
  title: "SEO and commerce tools",
  description:
    "ShelfSEO toolkit for Google SEO and commerce workflows — plus Shopify/GitHub diffs with Auto-approve OFF.",
});

export default function ToolsPage() {
  return <ToolsHub />;
}
