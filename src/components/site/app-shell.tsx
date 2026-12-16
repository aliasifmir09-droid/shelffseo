"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ProductTopbar } from "@/components/site/product-topbar";
import { appSidebar } from "@/lib/site-nav";
import { cn } from "@/lib/utils";

/**
 * Semrush-style product chrome (light rail + Analyze topbar + white workspace).
 * Matches Projects / AI Visibility layout patterns from Semrush screenshots.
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

  return (
    <div className="flex min-h-[100svh] bg-[#F7F9FC] text-[#0B1220]">
      <aside className="hidden w-[220px] shrink-0 border-r border-[#E6EDF7] bg-[#F3F5F9] lg:flex lg:flex-col">
        <div className="flex h-14 items-center border-b border-[#E6EDF7] px-4">
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-[15px] font-bold tracking-tight text-[#0B1220]"
          >
            ShelfSEO
          </Link>
        </div>
        <nav className="flex-1 overflow-y-auto px-2 py-3">
          {appSidebar.map((group) => (
            <div key={group.title} className="mb-4">
              <p className="px-2.5 pb-1 text-[11px] font-bold uppercase tracking-wide text-[#8A9BB3]">
                {group.title}
              </p>
              <ul className="space-y-0.5">
                {group.links.map((link) => {
                  const active =
                    pathname === link.href ||
                    (link.href.includes("#") &&
                      pathname === link.href.split("#")[0]);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={cn(
                          "block rounded-md px-2.5 py-2 text-[13px] font-medium transition",
                          active
                            ? "bg-white text-[#0B1220] shadow-[0_1px_0_rgba(15,23,42,0.04)]"
                            : "text-[#4A5B73] hover:bg-white/80 hover:text-[#0B1220]",
                        )}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <ProductTopbar />
        <main className="min-w-0 flex-1 px-5 py-6 sm:px-7">
          {!hideTitle ? (
            <>
              {eyebrow ? (
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#008CA3]">
                  {eyebrow}
                </p>
              ) : null}
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0B1220] sm:text-[1.75rem]">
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
                  className="rounded-xl border border-[#E6EDF7] bg-white px-4 py-3 shadow-[0_1px_0_rgba(15,23,42,0.03)]"
                >
                  <p className="text-[11px] font-semibold text-[#6B7C94]">
                    {m.label}
                  </p>
                  <p className="mt-1 text-2xl font-bold tabular-nums tracking-tight text-[#0B1220]">
                    {m.value}
                  </p>
                  {m.delta ? (
                    <p
                      className={`mt-1 text-xs font-semibold ${
                        m.up === false ? "text-[#B42318]" : "text-[#0F766E]"
                      }`}
                    >
                      {m.delta}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          ) : null}

          <div className={hideTitle && !metrics ? "" : "mt-6"}>{children}</div>
        </main>
      </div>
    </div>
  );
}
