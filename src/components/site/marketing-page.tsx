import Link from "next/link";
import { MarketingFooter } from "@/components/site/marketing-footer";
import { MarketingHeader } from "@/components/site/marketing-header";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Public marketing chrome — separate from the /projects app shell. */
export function MarketingPage({
  eyebrow,
  title,
  description,
  children,
  primaryCta,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
  primaryCta?: { href: string; label: string };
}) {
  return (
    <div className="min-h-[100svh] bg-[#F5F6FA] text-[#0B1220]">
      <MarketingHeader />
      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#008CA3]">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[#0B1220] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-[#4A5B73]">{description}</p>
        {primaryCta ? (
          <Link
            href={primaryCta.href}
            className={cn(
              buttonVariants({ size: "sm" }),
              "mt-6 inline-flex rounded-xl bg-[#00B8D4] font-bold text-[#04131A] hover:bg-[#33CBE0]",
            )}
          >
            {primaryCta.label}
          </Link>
        ) : null}
        <div className="mt-12 space-y-4">{children}</div>
      </main>
      <MarketingFooter />
    </div>
  );
}
