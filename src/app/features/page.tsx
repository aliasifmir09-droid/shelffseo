import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/site/marketing-page";
import { pageMetadata } from "@/lib/seo/site";
import { toolCount } from "@/lib/tools/catalog";

export const metadata: Metadata = pageMetadata({
  path: "/features",
  title: "Platform features — Find, Fix, Prove",
  description:
    "ShelfSEO platform features — SEO audits, AI Visibility, agentic commerce readiness, and reviewable code diffs that ship.",
});

const features = [
  {
    title: "SEO toolkit",
    body: `${toolCount()} tools spanning competitive, keywords, tracking, backlinks, site audit, content, ads, local, social, and traffic.`,
    href: "/tools",
  },
  {
    title: "AI Visibility / GEO",
    body: "10+ engine matrix, funnel traps, hallucination guard, sentiment, citation seeding — Profound-class coverage with execution.",
    href: "/tools#geo",
  },
  {
    title: "Agentic commerce",
    body: "UCP/ACP feed validator, /llms.txt + AXP, constraint titles, Merchant readiness for ChatGPT / Perplexity / Shopify Agentic.",
    href: "/tools#agentic",
  },
  {
    title: "Workspace & Autopilot",
    body: "No-code fixes for store owners + Cursor-style studio for builders. Auto-approve stays OFF.",
    href: "/workspace",
  },
  {
    title: "One-click Shopify / GitHub",
    body: "Turn every finding into a metafield, theme, or PR patch — human approve before merge.",
    href: "/tools/diff-pusher",
  },
  {
    title: "Agency reporting",
    body: "White-label win digests, prospect pitch Before/After, bot → revenue attribution.",
    href: "/solutions/agencies",
  },
];

export default function FeaturesPage() {
  return (
    <MarketingPage
      eyebrow="Platform · like Semrush SEO Toolkit + AI"
      title="Everything competitors chart — plus fixes that ship"
      description="ShelfSEO mirrors the options buyers compare on Semrush, Ahrefs, and Profound, then wins on agentic shopping readiness and reviewable code diffs."
      primaryCta={{ href: "/free-url-test?scan=1", label: "Try free URL test" }}
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <li
            key={f.title}
            className="rounded-xl border border-[#D7E0EE] bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.04)]"
          >
            <h2 className="font-semibold tracking-tight text-[#0B1220]">
              {f.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5B73]">{f.body}</p>
            <Link
              href={f.href}
              className="mt-3 inline-block text-sm font-semibold text-[#008CA3] underline-offset-2 hover:underline"
            >
              Open →
            </Link>
          </li>
        ))}
      </ul>
    </MarketingPage>
  );
}
