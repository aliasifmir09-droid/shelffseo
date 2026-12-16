import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function DiffDemo() {
  return (
    <section className="border-t border-[#d4cbb8] bg-[#F5EFE2]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
          Modern SEO that compiles to code
        </h2>
        <p className="mt-3 max-w-2xl text-[#5c5a52]">
          Meridian Trail sample — metadata and Product JSON-LD from live props.
          Free scans show the gaps; subscribe unlocks AI fixes and reviewable
          diffs (sample results stay labeled until live APIs are on).
        </p>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <pre className="overflow-x-auto rounded-md border border-[#e4b4ae] bg-[#fff7f5] p-4 font-mono text-[12px] leading-6 text-[#1A1A1A] sm:text-[13px]">
            <div className="mb-3 text-[10px] uppercase tracking-[0.18em] text-red-700/80">
              Before · weak metadata, no schema
            </div>
            <code>{`title: "Meridian Shoe | Northline"
description: "Shop our trail shoe."

ProductJsonLd() { return null; }`}</code>
          </pre>
          <pre className="overflow-x-auto rounded-md border border-[#1E5631]/30 bg-[#dce8df] p-4 font-mono text-[12px] leading-6 text-[#1A1A1A] sm:text-[13px]">
            <div className="mb-3 text-[10px] uppercase tracking-[0.18em] text-[#1E5631]">
              After · keyword + grounded Product Offer
            </div>
            <code>{`title: \`\${product.name} | Waterproof Trail…
  Running Shoes | \${product.brand}\`

offers.price: product.price
offers.availability: product.availability
aggregateRating.reviewCount: product.reviewCount`}</code>
          </pre>
        </div>

        <div className="mt-10">
          <Link
            href="/free-url-test?scan=1"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 rounded-md bg-[#1E5631] px-5 text-[#F5EFE2] hover:bg-[#174528]",
            )}
          >
            Run Free URL Test
          </Link>
        </div>
      </div>
    </section>
  );
}
