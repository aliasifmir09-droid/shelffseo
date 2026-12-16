import type { Metadata } from "next";
import { ToolsHub } from "@/components/tools/tools-hub";

export const metadata: Metadata = {
  title: "US Google + AI + Agentic Commerce Tools",
  description:
    "98 tools vs Semrush/Ahrefs/Profound/XFunnel: 10+ AI engines, funnel traps, info-gain, local AI grids, white-label digests, and Shopify/GitHub diffs.",
};

export default function ToolsPage() {
  return <ToolsHub />;
}
