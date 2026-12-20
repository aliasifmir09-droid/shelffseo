import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";
import { footerColumns } from "@/lib/site-nav";

export function MarketingFooter() {
  return (
    <footer className="border-t border-[#0A1524] bg-[#07111F] text-[#E8EEF8]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.2fr_2fr]">
        <div>
          <BrandLogo tone="dark" size="md" />
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#8BA3C4]">
            ShelfSEO is an SEO, website, and app company in Jackson Heights, New York.
            Mission: show what is blocking a website, fix the problems that stop search
            and calls, and build websites from $1,000 and apps from $8,000.
          </p>
          <a
            href="https://www.shelfseo.com"
            className="mt-3 inline-block text-sm font-semibold text-[#00B8D4] underline-offset-4 hover:underline"
          >
            www.shelfseo.com
          </a>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8BA3C4]">
                {col.title}
              </p>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#E8EEF8]/90 underline-offset-4 hover:text-white hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-[#8BA3C4]">
        © 2026 Shelf SEO Inc. Jackson Heights, New York. All rights reserved.
      </div>
    </footer>
  );
}
