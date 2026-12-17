"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { headerCtas, primaryNav } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="ss-site-header relative sticky top-0 z-50 border-b border-[var(--ss-border)] bg-white/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/85">
      <div className="ss-container flex h-14 items-center justify-between gap-3 sm:h-16 sm:gap-4">
        <BrandLogo size="sm" className="sm:hidden" />
        <BrandLogo size="md" className="hidden sm:inline-flex" />

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2.5 py-1.5 text-[13px] font-medium text-[var(--ss-ink-soft)] hover:bg-[var(--ss-muted)] hover:text-[var(--ss-ink)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={headerCtas.primary.href}
            className="hidden h-10 items-center rounded-md bg-[var(--ss-blue)] px-3 text-[13px] font-semibold text-white hover:bg-[var(--ss-blue-dark)] sm:inline-flex lg:hidden"
          >
            Analyze
          </Link>
          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href={headerCtas.tertiary.href}
              className="rounded-md px-3 py-2 text-[13px] font-medium text-[var(--ss-ink-soft)] hover:text-[var(--ss-ink)]"
            >
              {headerCtas.tertiary.label}
            </Link>
            <Link
              href={headerCtas.secondary.href}
              className="rounded-md border border-[var(--ss-border)] bg-white px-3 py-2 text-[13px] font-semibold text-[var(--ss-ink)] hover:bg-[var(--ss-muted)]"
            >
              {headerCtas.secondary.label}
            </Link>
            <Link
              href={headerCtas.primary.href}
              className="rounded-md bg-[var(--ss-blue)] px-3 py-2 text-[13px] font-semibold text-white hover:bg-[var(--ss-blue-dark)]"
            >
              {headerCtas.primary.label}
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--ss-border)] xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "fixed inset-x-0 bottom-0 top-14 z-40 overflow-y-auto border-t border-[var(--ss-border)] bg-white sm:top-16 xl:hidden",
          open ? "block" : "hidden",
        )}
      >
        <div className="ss-container space-y-1 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4">
          <Link
            href={headerCtas.primary.href}
            onClick={() => setOpen(false)}
            className="mb-3 flex h-12 items-center justify-center rounded-md bg-[var(--ss-blue)] text-sm font-semibold text-white sm:hidden"
          >
            {headerCtas.primary.label}
          </Link>
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center rounded-md px-3 text-base font-medium text-[var(--ss-ink)] hover:bg-[var(--ss-muted)]"
            >
              {item.label}
            </Link>
          ))}
          <div className="grid gap-2 pt-4 sm:grid-cols-2">
            <Link
              href={headerCtas.secondary.href}
              onClick={() => setOpen(false)}
              className="flex h-12 items-center justify-center rounded-md border border-[var(--ss-border)] text-sm font-semibold"
            >
              {headerCtas.secondary.label}
            </Link>
            <Link
              href={headerCtas.tertiary.href}
              onClick={() => setOpen(false)}
              className="flex h-12 items-center justify-center rounded-md border border-[var(--ss-border)] text-sm font-semibold"
            >
              Starter from $1,000
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
