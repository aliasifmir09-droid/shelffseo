import Link from "next/link";
import { MarketingHeader } from "@/components/site/marketing-header";
import { appSidebar } from "@/lib/site-nav";

export function AppShell({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="digital-lattice min-h-[100svh] text-[#07111F]">
      <MarketingHeader />
      <div className="mx-auto flex max-w-6xl gap-8 px-5 py-8 sm:px-8">
        <aside className="hidden w-52 shrink-0 lg:block">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#008CA3]">
            Like Semrush Projects
          </p>
          <nav className="mt-4 space-y-6">
            {appSidebar.map((group) => (
              <div key={group.title}>
                <p className="text-xs font-bold text-[#4A5B73]">{group.title}</p>
                <ul className="mt-2 space-y-1">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="block rounded-md px-2 py-1.5 text-sm text-[#07111F] hover:bg-white/80"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </aside>
        <main className="min-w-0 flex-1">
          {eyebrow ? (
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#008CA3]">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h1>
          <div className="mt-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
