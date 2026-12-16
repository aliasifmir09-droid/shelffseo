import Link from "next/link";
import { MarketingFooter } from "@/components/site/marketing-footer";
import { MarketingHeader } from "@/components/site/marketing-header";

export default function NotFound() {
  return (
    <div className="flex min-h-[100svh] flex-col bg-[#F5F6FA] text-[#0B1220]">
      <MarketingHeader />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 py-16">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#008CA3]">
          404
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight">
          Page not found
        </h1>
        <p className="mt-3 text-[#4A5B73]">
          That route isn’t part of the public ShelfSEO site. Try the homepage or
          run a free URL test.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/"
            className="rounded-xl bg-[#0B1220] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Go home
          </Link>
          <Link
            href="/free-url-test"
            className="rounded-xl bg-[#00B8D4] px-4 py-2.5 text-sm font-bold text-[#04131A]"
          >
            Run a free URL test
          </Link>
        </div>
      </main>
      <MarketingFooter />
    </div>
  );
}
