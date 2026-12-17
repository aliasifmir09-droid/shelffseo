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
    <header className="ss-site-header ss-site-header-digital relative sticky top-0 z-50 border-b border-white/10 bg-[var(--ss-near-black)]/95 backdrop-blur-md">
      <div className="ss-container flex h-14 items-center justify-between gap-3 sm:h-16 sm:gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <BrandLogo size="sm" tone="dark" className="sm:hidden" />
          <BrandLogo size="md" tone="dark" className="hidden sm:inline-flex" />
          <span className="ss-dev-status hidden md:inline-flex" aria-hidden>
            <span className="ss-dev-status-dot" />
            build · online
          </span>
        </div>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2.5 py-1.5 text-[13px] font-medium text-white/65 hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact?intent=seo-opportunity#request-call"
            className="inline-flex h-10 items-center rounded-md border border-white/15 bg-white/5 px-3 text-[13px] font-semibold text-white hover:bg-white/10 sm:hidden"
          >
            Call
          </Link>
          <Link
            href={headerCtas.primary.href}
            className="hidden h-10 items-center rounded-md bg-white px-3 text-[13px] font-semibold text-[var(--ss-near-black)] hover:bg-white/90 sm:inline-flex lg:hidden"
          >
            Report
          </Link>
          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href={headerCtas.tertiary.href}
              className="rounded-md px-3 py-2 text-[13px] font-medium text-white/65 hover:text-white"
            >
              {headerCtas.tertiary.label}
            </Link>
            <Link
              href={headerCtas.secondary.href}
              className="rounded-md border border-white/15 bg-white/5 px-3 py-2 text-[13px] font-semibold text-white hover:bg-white/10"
            >
              {headerCtas.secondary.label}
            </Link>
            <Link
              href={headerCtas.primary.href}
              className="rounded-md bg-white px-3 py-2 text-[13px] font-semibold text-[var(--ss-near-black)] hover:bg-white/90"
            >
              {headerCtas.primary.label}
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-white xl:hidden"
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
          "fixed inset-x-0 bottom-0 top-14 z-40 overflow-y-auto border-t border-white/10 bg-[var(--ss-near-black)] sm:top-16 xl:hidden",
          open ? "block" : "hidden",
        )}
      >
        <div className="ss-container space-y-1 pb-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.5rem))] pt-4 sm:pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <div className="mb-3 grid grid-cols-2 gap-2 sm:hidden">
            <Link
              href="/contact?intent=seo-opportunity#request-call"
              onClick={() => setOpen(false)}
              className="flex h-12 items-center justify-center rounded-md border border-white/15 text-sm font-semibold text-white"
            >
              Request call
            </Link>
            <Link
              href={headerCtas.primary.href}
              onClick={() => setOpen(false)}
              className="flex h-12 items-center justify-center rounded-md bg-white text-sm font-semibold text-[var(--ss-near-black)]"
            >
              Free report
            </Link>
          </div>
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center rounded-md px-3 text-base font-medium text-white hover:bg-white/5"
            >
              {item.label}
            </Link>
          ))}
          <div className="grid gap-2 pt-4 sm:grid-cols-2">
            <Link
              href={headerCtas.secondary.href}
              onClick={() => setOpen(false)}
              className="flex h-12 items-center justify-center rounded-md border border-white/15 text-sm font-semibold text-white"
            >
              {headerCtas.secondary.label}
            </Link>
            <Link
              href={headerCtas.tertiary.href}
              onClick={() => setOpen(false)}
              className="flex h-12 items-center justify-center rounded-md border border-white/15 text-sm font-semibold text-white"
            >
              Starter from $1,000
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
