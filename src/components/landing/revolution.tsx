import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const points = [
  {
    title: "Modern storefront + SEO together",
    body: "Ship pages with today’s structure, then check what’s holding back search and AI visibility in the same platform.",
  },
  {
    title: "Agent-Ready Diffs (UCP)",
    body: "Find missing /.well-known/ucp, payment handlers, and policy gaps—then unlock reviewable patches with TODOs, never invented keys.",
  },
  {
    title: "Free problems → subscribed AI fixes",
    body: "Visitors see ranking and readiness gaps free. Subscribe unlocks AI-generated fixes, guided steps, and re-checks over time.",
  },
] as const;

export function Revolution() {
  return (
    <section
      id="shelfseo"
      className="border-t border-[#1A2438] bg-[#0B1220] text-[#E8EEF8]"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00B8D4]">
          ShelfSEO · Autonomous Google & AI Shopping Visibility
        </p>
        <h2 className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Build your site & modern SEO in one place—then unlock the fixes.
        </h2>
        <p className="mt-4 max-w-2xl text-[#A8B6C9]">
          Launch modern pages, scan SEO and agent readiness free, and subscribe
          for AI fixes plus reviewable code diffs. Built for non-coders and
          developers alike—Auto-approve stays OFF by default.
        </p>

        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {points.map((point) => (
            <li
              key={point.title}
              className="rounded-xl border border-[#2A3A52] bg-[#152036] p-5 shadow-[0_1px_0_rgba(15,23,42,0.04)]"
            >
              <h3 className="text-lg font-semibold tracking-tight text-white">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A8B6C9]">
                {point.body}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            href="/free-url-test?scan=1"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 rounded-md bg-[#00B8D4] px-5 text-base text-[#0B1220] hover:bg-[#7AD4E4]",
            )}
          >
            Run Free URL Test
          </Link>
          <Link
            href="/workspace"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 rounded-md border-[#D7E0EE]/35 bg-transparent px-5 text-base text-[#E8EEF8] hover:bg-white/5",
            )}
          >
            Open Workspace
          </Link>
        </div>
      </div>
    </section>
  );
}
