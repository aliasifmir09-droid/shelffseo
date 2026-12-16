"use client";

import Link from "next/link";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import {
  platformLinks,
  resourceLinks,
  solutionLinks,
  toolkitLinks,
} from "@/lib/site-nav";
import { cn } from "@/lib/utils";

function MegaPanel({
  open,
  children,
}: {
  open: boolean;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="absolute left-0 top-full z-40 w-[min(100vw-2rem,640px)] rounded-xl border border-[#D7E0EE] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.04),0_12px_32px_rgba(15,23,42,0.08)]">
      {children}
    </div>
  );
}

export function MarketingHeader({
  variant = "solid",
}: {
  variant?: "solid" | "overlay";
}) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <header
      className={cn(
        "z-30 border-b border-[#D7E0EE]",
        variant === "overlay"
          ? "absolute inset-x-0 top-0 bg-white/90 backdrop-blur"
          : "sticky top-0 bg-white",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#0B1220]"
          >
            ShelfSEO
          </Link>
          <nav className="hidden items-center gap-1 lg:flex">
            {[
              { id: "platform", label: "Platform", links: platformLinks },
              { id: "tools", label: "Tools", links: toolkitLinks },
              { id: "solutions", label: "Solutions", links: solutionLinks },
            ].map((group) => (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => setOpen(group.id)}
                onMouseLeave={() => setOpen(null)}
              >
                <button
                  type="button"
                  className="rounded-md px-3 py-2 text-sm font-semibold text-[#4A5B73] hover:bg-[#F4F7FB] hover:text-[#0B1220]"
                  onClick={() =>
                    setOpen((cur) => (cur === group.id ? null : group.id))
                  }
                >
                  {group.label}
                </button>
                <MegaPanel open={open === group.id}>
                  <ul
                    className={cn(
                      "grid gap-1",
                      group.id === "tools" ? "sm:grid-cols-2" : "sm:grid-cols-1",
                    )}
                  >
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="block rounded-lg px-3 py-2 hover:bg-[#F4F7FB]"
                          onClick={() => setOpen(null)}
                        >
                          <span className="text-sm font-semibold text-[#0B1220]">
                            {link.label}
                          </span>
                          {link.blurb ? (
                            <span className="mt-0.5 block text-xs text-[#4A5B73]">
                              {link.blurb}
                            </span>
                          ) : null}
                        </Link>
                      </li>
                    ))}
                    {group.id === "tools" ? (
                      <li className="sm:col-span-2">
                        <Link
                          href="/tools"
                          className="mt-1 block rounded-lg border border-[#D7E0EE] px-3 py-2 text-sm font-semibold text-[#008CA3] hover:border-[#00B8D4]"
                          onClick={() => setOpen(null)}
                        >
                          View all tools →
                        </Link>
                      </li>
                    ) : null}
                  </ul>
                </MegaPanel>
              </div>
            ))}
            <Link
              href="/pricing"
              className="rounded-md px-3 py-2 text-sm font-semibold text-[#4A5B73] hover:bg-[#F4F7FB] hover:text-[#0B1220]"
            >
              Pricing
            </Link>
            <div
              className="relative"
              onMouseEnter={() => setOpen("resources")}
              onMouseLeave={() => setOpen(null)}
            >
              <button
                type="button"
                className="rounded-md px-3 py-2 text-sm font-semibold text-[#4A5B73] hover:bg-[#F4F7FB] hover:text-[#0B1220]"
                onClick={() =>
                  setOpen((cur) => (cur === "resources" ? null : "resources"))
                }
              >
                Resources
              </button>
              <MegaPanel open={open === "resources"}>
                <ul className="grid gap-1">
                  {resourceLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#0B1220] hover:bg-[#F4F7FB]"
                        onClick={() => setOpen(null)}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </MegaPanel>
            </div>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/projects"
            className="hidden text-sm font-semibold text-[#4A5B73] hover:text-[#0B1220] sm:inline"
          >
            Trial dashboard
          </Link>
          <Link
            href="/free-url-test"
            className={cn(
              buttonVariants({ size: "sm" }),
              "rounded-md bg-[#00B8D4] font-bold text-[#04131A] hover:bg-[#33CBE0]",
            )}
          >
            Run a free URL test
          </Link>
        </div>
      </div>
    </header>
  );
}
