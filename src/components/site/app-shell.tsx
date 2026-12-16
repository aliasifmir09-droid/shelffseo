import Link from "next/link";
import { MarketingHeader } from "@/components/site/marketing-header";
import { appSidebar } from "@/lib/site-nav";

/**
 * Semrush-style product chrome: dark rail + sharp white workspace.
 * Marketing header stays above for account/nav; sidebar is the tool map.
 */
export function AppShell({
  title,
  eyebrow,
  children,
  metrics,
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  metrics?: { label: string; value: string; delta?: string; up?: boolean }[];
}) {
  return (
    <div className="min-h-[100svh] bg-[#F4F7FB] text-[#0B1220]">
      <MarketingHeader />
      <div className="mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-[1400px]">
        <aside className="hidden w-[232px] shrink-0 border-r border-[#1A2438] bg-[#0B1220] text-[#C5D3E8] lg:block">
          <div className="sticky top-14 px-3 py-5">
            <p className="px-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#00B8D4]">
              ShelfSEO · Projects
            </p>
            <nav className="mt-5 space-y-5">
              {appSidebar.map((group) => (
                <div key={group.title}>
                  <p className="px-2 text-[11px] font-semibold uppercase tracking-wide text-[#6B7C94]">
                    {group.title}
                  </p>
                  <ul className="mt-1.5 space-y-0.5">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="block rounded-md px-2.5 py-2 text-[13px] font-medium text-[#D6DEEA] transition hover:bg-[#152036] hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-5 py-7 sm:px-8">
          {eyebrow ? (
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#008CA3]">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0B1220] sm:text-[2rem]">
            {title}
          </h1>

          {metrics && metrics.length > 0 ? (
            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-[#D7E0EE] bg-white px-4 py-3 shadow-[0_1px_0_rgba(15,23,42,0.04)]"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6B7C94]">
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

          <div className="mt-7">{children}</div>
        </main>
      </div>
    </div>
  );
}
