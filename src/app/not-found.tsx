import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";

export default function NotFound() {
  return (
    <MarketingShell>
      <section className="ss-container py-24 text-center">
        <p className="ss-eyebrow">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-[var(--ss-ink-soft)]">
          The page you requested does not exist or may have moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/free-seo-checker" className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white">
            Free SEO checker
          </Link>
          <Link href="/seo" className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold">
            SEO services
          </Link>
          <Link href="/websites" className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold">
            Websites
          </Link>
          <Link href="/portfolio" className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold">
            Work
          </Link>
          <Link href="/contact" className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold">
            Contact us
          </Link>
        </div>
      </section>
    </MarketingShell>
  );
}
