"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ProductTopbar } from "@/components/site/product-topbar";
import { overviewSample } from "@/lib/product/overview-sample";
import { productNav } from "@/lib/product/nav";
import { cn } from "@/lib/utils";

/**
 * Execution dashboard chrome — collapsible rail + persistent filters top bar.
 * Marketing routes stay outside this shell.
 */
export function AppShell({
  title,
  eyebrow,
  children,
  metrics,
  hideTitle,
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  metrics?: { label: string; value: string; delta?: string; up?: boolean }[];
  hideTitle?: boolean;
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-[100svh] bg-[var(--ss-canvas)] text-[var(--ss-ink)]">
      <aside
        className={cn(
          "hidden shrink-0 border-r border-[var(--ss-border)] bg-white transition-[width] lg:flex lg:flex-col",
          collapsed ? "w-[72px]" : "w-[248px]",
        )}
      >
        <div className="flex items-center justify-between border-b border-[var(--ss-border)] px-3 py-3">
          {!collapsed ? (
            <Link
              href="/overview"
              className="text-[15px] font-bold tracking-tight text-[var(--ss-ink)]"
            >
              ShelfSEO
            </Link>
          ) : (
            <Link
              href="/overview"
              className="mx-auto text-xs font-bold text-[var(--ss-brand)]"
            >
              SS
            </Link>
          )}
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="rounded-md p-1.5 text-[var(--ss-slate)] hover:bg-[var(--ss-canvas)]"
            aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
          >
            {collapsed ? "»" : "«"}
          </button>
        </div>

        {!collapsed ? (
          <div className="border-b border-[var(--ss-border)] px-3 py-3">
            <button
              type="button"
              className="flex w-full items-center justify-between rounded-lg border border-[var(--ss-border)] bg-[var(--ss-canvas)] px-3 py-2 text-left text-xs hover:border-[var(--ss-brand)]"
            >
              <span>
                <span className="block font-semibold text-[var(--ss-ink)]">
                  {overviewSample.site}
                </span>
                <span className="text-[var(--ss-slate)]">
                  Sample workspace · Auto-approve OFF
                </span>
              </span>
              <span className="text-[var(--ss-slate)]">▾</span>
            </button>
          </div>
        ) : null}

        <nav className="flex-1 overflow-y-auto px-2 py-3">
          {productNav.map((group) => (
            <div key={group.id} className="mb-3">
              {!collapsed ? (
                <p className="px-2 pb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#98A2B3]">
                  {group.title}
                </p>
              ) : null}
              <ul className="space-y-0.5">
                {group.links.map((link) => {
                  const base = link.href.split("?")[0];
                  const active =
                    pathname === base ||
                    (base !== "/" && pathname.startsWith(base));
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        title={link.label}
                        className={cn(
                          "flex items-center justify-between rounded-lg px-2 py-1.5 text-[13px] font-medium transition",
                          active
                            ? "bg-[#EFF4FF] text-[var(--ss-brand)]"
                            : "text-[var(--ss-slate)] hover:bg-[var(--ss-canvas)] hover:text-[var(--ss-ink)]",
                          collapsed && "justify-center",
                        )}
                      >
                        <span className={cn(collapsed && "sr-only")}>
                          {link.label}
                        </span>
                        {collapsed ? (
                          <span className="text-[10px] font-bold">
                            {group.title.slice(0, 1)}
                          </span>
                        ) : null}
                        {!collapsed && typeof link.badge === "number" ? (
                          <span className="rounded-md bg-[var(--ss-canvas)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--ss-slate)]">
                            {link.badge}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {!collapsed ? (
          <div className="space-y-2 border-t border-[var(--ss-border)] p-3">
            <p className="rounded-lg bg-[var(--ss-canvas)] px-3 py-2 text-[11px] text-[var(--ss-slate)]">
              Safe automation: Auto-approve stays{" "}
              <strong className="text-[var(--ss-ink)]">OFF</strong>. Every diff
              needs approval.
            </p>
            <Link
              href="/settings"
              className="block rounded-lg px-2 py-1.5 text-xs font-semibold text-[var(--ss-slate)] hover:bg-[var(--ss-canvas)]"
            >
              Workspace settings
            </Link>
          </div>
        ) : null}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <ProductTopbar />
        <main className="min-w-0 flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          {!hideTitle ? (
            <>
              {eyebrow ? (
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ss-brand)]">
                  {eyebrow}
                </p>
              ) : null}
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[var(--ss-ink)] sm:text-[1.75rem]">
                {title}
              </h1>
            </>
          ) : null}

          {metrics && metrics.length > 0 ? (
            <div
              className={cn(
                "grid grid-cols-2 gap-3 lg:grid-cols-4",
                hideTitle ? "" : "mt-5",
              )}
            >
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-[var(--ss-border)] bg-white px-4 py-3"
                >
                  <p className="text-[11px] font-semibold text-[var(--ss-slate)]">
                    {m.label}
                  </p>
                  <p className="mt-1 text-2xl font-semibold tabular-nums tracking-tight">
                    {m.value}
                  </p>
                  {m.delta ? (
                    <p
                      className={cn(
                        "mt-1 text-xs font-semibold",
                        m.up === false
                          ? "text-[var(--ss-critical)]"
                          : "text-[var(--ss-success)]",
                      )}
                    >
                      {m.delta}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          ) : null}

          <div className={hideTitle && !metrics ? "" : "mt-5"}>{children}</div>
        </main>
      </div>
    </div>
  );
}
