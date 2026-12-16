"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { footerColumns, headerCtas, primaryNav } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--ss-border)] bg-white/90 backdrop-blur-md">
      <div className="ss-container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--ss-navy)] text-sm font-bold text-white">
            S
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-[var(--ss-ink)]">
            ShelfSEO
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {primaryNav.slice(0, 8).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2.5 py-1.5 text-[13px] font-medium text-[var(--ss-ink-soft)] hover:bg-[var(--ss-muted)] hover:text-[var(--ss-ink)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href={headerCtas.tertiary.href}
            className="rounded-md px-3 py-2 text-[13px] font-medium text-[var(--ss-ink-soft)] hover:text-[var(--ss-ink)]"
          >
            {headerCtas.tertiary.label}
          </Link>
          <Link
            href={headerCtas.primary.href}
            className="rounded-md border border-[var(--ss-border)] bg-white px-3 py-2 text-[13px] font-semibold text-[var(--ss-ink)] hover:bg-[var(--ss-muted)]"
          >
            {headerCtas.primary.label}
          </Link>
          <Link
            href={headerCtas.secondary.href}
            className="rounded-md bg-[var(--ss-blue)] px-3 py-2 text-[13px] font-semibold text-white hover:bg-[var(--ss-blue-dark)]"
          >
            {headerCtas.secondary.label}
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--ss-border)] xl:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <div
        className={cn(
          "border-t border-[var(--ss-border)] bg-white xl:hidden",
          open ? "block" : "hidden",
        )}
      >
        <div className="ss-container space-y-1 py-4">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-2.5 text-sm font-medium text-[var(--ss-ink)] hover:bg-[var(--ss-muted)]"
            >
              {item.label}
            </Link>
          ))}
          <div className="grid gap-2 pt-3 sm:grid-cols-2">
            <Link
              href={headerCtas.primary.href}
              onClick={() => setOpen(false)}
              className="rounded-md border border-[var(--ss-border)] px-3 py-2.5 text-center text-sm font-semibold"
            >
              {headerCtas.primary.label}
            </Link>
            <Link
              href={headerCtas.secondary.href}
              onClick={() => setOpen(false)}
              className="rounded-md bg-[var(--ss-blue)] px-3 py-2.5 text-center text-sm font-semibold text-white"
            >
              {headerCtas.secondary.label}
            </Link>
          </div>
          <div className="pt-2 text-xs text-[var(--ss-ink-soft)]">
            Also:{" "}
            {footerColumns[0].links.slice(0, 4).map((l, i) => (
              <span key={l.href}>
                {i > 0 ? " · " : null}
                <Link href={l.href} className="underline-offset-2 hover:underline">
                  {l.label}
                </Link>
              </span>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
