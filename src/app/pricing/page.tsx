import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPage } from "@/components/site/marketing-page";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo/site";
import { pricingTiers } from "@/lib/site-nav";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  path: "/pricing",
  title: "Pricing — Free URL test, Pro, Agency",
  description:
    "ShelfSEO pricing — Free URL test, Pro storefront execution, Agency white-label. Pay when you ship fixes. Sample until live billing.",
});

export default function PricingPage() {
  return (
    <MarketingPage
      eyebrow="Pricing · Free, Pro, Agency"
      title="Start free. Pay when you ship fixes."
      description="Competitors sell dashboards. ShelfSEO prices around execution — no-code + code diffs with Auto-approve OFF. Sample mode until secrets and billing are live."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {pricingTiers.map((tier) => (
          <article
            key={tier.id}
            className={cn(
              "flex flex-col rounded-xl border p-6 shadow-[0_1px_0_rgba(15,23,42,0.04)]",
              tier.highlighted
                ? "border-[#00B8D4] bg-white"
                : "border-[#D7E0EE] bg-white",
            )}
          >
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0B1220]">
              {tier.name}
            </h2>
            <p className="mt-3 flex items-baseline gap-1">
              <span className="text-3xl font-bold tracking-tight text-[#0B1220]">
                {tier.price}
              </span>
              <span className="text-sm text-[#4A5B73]">{tier.period}</span>
            </p>
            <p className="mt-2 text-sm text-[#4A5B73]">{tier.blurb}</p>
            <ul className="mt-5 flex-1 space-y-2 text-sm text-[#0B1220]">
              {tier.features.map((f) => (
                <li key={f} className="border-l-2 border-[#00B8D4]/50 pl-3">
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href={tier.cta.href}
              className={cn(
                buttonVariants({
                  size: "sm",
                  variant: tier.highlighted ? "default" : "outline",
                }),
                "mt-6 rounded-md",
              )}
            >
              {tier.cta.label}
            </Link>
          </article>
        ))}
      </div>
      <p className="mt-8 text-sm text-[#4A5B73]">
        Need a custom enterprise seat map?{" "}
        <Link href="/solutions/agencies" className="font-semibold text-[#008CA3]">
          See agency options
        </Link>{" "}
        or compare{" "}
        <Link href="/compare" className="font-semibold text-[#008CA3]">
          vs research suites and AI trackers
        </Link>
        .
      </p>
    </MarketingPage>
  );
}
