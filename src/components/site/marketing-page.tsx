import Link from "next/link";
import { AppShell } from "@/components/site/app-shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** All marketing/product info pages share the digital-tools AppShell. */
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
    <AppShell eyebrow={eyebrow} title={title}>
      <p className="max-w-2xl text-sm text-[#4A5B73] sm:text-base">
        {description}
      </p>
      {primaryCta ? (
        <Link
          href={primaryCta.href}
          className={cn(
            buttonVariants({ size: "sm" }),
            "mt-5 inline-flex rounded-xl bg-[#00B8D4] font-bold text-[#04131A] hover:bg-[#33CBE0]",
          )}
        >
          {primaryCta.label}
        </Link>
      ) : null}
      <div className="mt-8 space-y-4">{children}</div>
    </AppShell>
  );
}
