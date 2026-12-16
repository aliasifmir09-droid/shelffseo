"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ProductTopbar } from "@/components/site/product-topbar";
import { DEMO_PLATFORM } from "@/lib/fixtures/demo-platform";
import { appSidebar } from "@/lib/site-nav";
import { cn } from "@/lib/utils";

const badgeFor: Record<string, number | undefined> = {
  "/projects": undefined,
  "/reports": 3,
  "/workspace": 2,
  "/tools/agent-readiness": 4,
  "/free-url-test": 1,
};

/**
 * Premium free-trial product chrome — Tallylane-grade light rail + Analyze bar.
 * Cyan accent (ShelfSEO), not purple glass templates.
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
    <div className="flex min-h-[100svh] bg-[#F5F6FA] text-[#0B1220]">
      <aside className="hidden w-[240px] shrink-0 border-r border-[#E8EAF2] bg-white lg:flex lg:flex-col">
        <div className="border-b border-[#E8EAF2] px-4 py-4">
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-[15px] font-bold tracking-tight text-[#0B1220]"
          >
            ShelfSEO
          </Link>
          <button
            type="button"
            className="mt-3 flex w-full items-center justify-between rounded-xl border border-[#E8EAF2] bg-[#F8F9FC] px-3 py-2 text-left text-xs transition hover:border-[#00B8D4]"
          >
            <span>
              <span className="block font-semibold text-[#0B1220]">
                {DEMO_PLATFORM.brand}
              </span>
              <span className="text-[#8A9BB3]">Demo workspace · free trial</span>
            </span>
            <span className="text-[#8A9BB3]">▾</span>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2.5 py-3">
          {appSidebar.map((group) => (
            <div key={group.title} className="mb-4">
              <p className="px-2.5 pb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#9AA3B5]">
                {group.title}
              </p>
              <ul className="space-y-0.5">
                {group.links.map((link) => {
                  const active =
                    pathname === link.href ||
                    (link.href.startsWith("/tools#") && pathname === "/tools") ||
                    (link.href.includes("?") &&
                      pathname === link.href.split("?")[0]);
                  const badge = badgeFor[link.href.split("?")[0]];
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-2.5 py-2 text-[13px] font-medium transition",
                          active
                            ? "bg-[#E6FAFD] text-[#0B1220]"
                            : "text-[#4A5B73] hover:bg-[#F5F6FA] hover:text-[#0B1220]",
                        )}
                      >
                        <span>{link.label}</span>
                        {typeof badge === "number" ? (
                          <span
                            className={cn(
                              "rounded-md px-1.5 py-0.5 text-[10px] font-bold",
                              active
                                ? "bg-white text-[#008CA3]"
                                : "bg-[#F0F2F7] text-[#6B7C94]",
                            )}
                          >
                            {badge}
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

        <div className="space-y-2 border-t border-[#E8EAF2] p-3">
          <div className="rounded-2xl bg-[linear-gradient(135deg,#0B1220,#0B2A36)] p-3.5 text-white shadow-[0_8px_24px_rgba(7,17,31,0.2)]">
            <p className="text-[11px] font-bold text-[#7AD4E4]">
              4 issues · free trial
            </p>
            <p className="mt-1 text-sm font-semibold leading-snug">
              Unlock AI fixes &amp; Autopilot for {DEMO_PLATFORM.brand}
            </p>
            <Link
              href="/pricing"
              className="mt-3 inline-flex rounded-lg bg-[#00B8D4] px-2.5 py-1.5 text-[11px] font-bold text-[#04131A] hover:bg-[#33CBE0]"
            >
              Review unlock →
            </Link>
          </div>
          <Link
            href="/settings"
            className="block rounded-xl px-2.5 py-2 text-xs font-semibold text-[#4A5B73] hover:bg-[#F5F6FA]"
          >
            Workspace settings
          </Link>
          <div className="flex items-center gap-2 rounded-xl px-2.5 py-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B1220] text-[10px] font-bold text-[#7AD4E4]">
              You
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[#0B1220]">
                Free trial owner
              </p>
              <p className="truncate text-[10px] text-[#8A9BB3]">
                sample · Auto-approve OFF
              </p>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <ProductTopbar />
        <main className="min-w-0 flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          {!hideTitle ? (
            <>
              {eyebrow ? (
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#008CA3]">
                  {eyebrow}
                </p>
              ) : null}
              <h1 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#0B1220] sm:text-[1.75rem]">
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
                  className="rounded-2xl border border-[#E8EAF2] bg-white/90 px-4 py-3 shadow-[0_1px_0_rgba(15,23,42,0.03)] backdrop-blur-sm"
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

          <div className={hideTitle && !metrics ? "" : "mt-5"}>{children}</div>
        </main>
      </div>
    </div>
  );
}
