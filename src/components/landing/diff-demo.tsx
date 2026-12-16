import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function DiffDemo() {
  return (
    <section className="border-t border-[#D7E0EE] bg-[#F4F7FB]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl">
          Modern SEO that compiles to code
        </h2>
        <p className="mt-3 max-w-2xl text-[#4A5B73]">
          Meridian Trail sample — metadata and Product JSON-LD from live props.
          Free scans show the gaps; subscribe unlocks AI fixes and reviewable
          diffs (sample results stay labeled until live APIs are on).
        </p>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <pre className="overflow-x-auto rounded-xl border border-[#D7E0EE] bg-white p-4 font-mono text-[12px] leading-6 text-[#0B1220] shadow-[0_1px_0_rgba(15,23,42,0.04)] sm:text-[13px]">
            <div className="mb-3 text-[10px] uppercase tracking-[0.18em] text-[#B42318]">
              Before · weak metadata, no schema
            </div>
            <code>{`title: "Meridian Shoe | Northline"
description: "Shop our trail shoe."

ProductJsonLd() { return null; }`}</code>
          </pre>
          <pre className="overflow-x-auto rounded-xl border border-[#00B8D4]/40 bg-white p-4 font-mono text-[12px] leading-6 text-[#0B1220] shadow-[0_1px_0_rgba(15,23,42,0.04)] sm:text-[13px]">
            <div className="mb-3 text-[10px] uppercase tracking-[0.18em] text-[#008CA3]">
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
              "h-11 rounded-md bg-[#0B1220] px-5 text-white hover:bg-[#152036]",
            )}
          >
            Run Free URL Test
          </Link>
        </div>
      </div>
    </section>
  );
}
