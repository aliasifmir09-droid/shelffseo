import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { CookiePrefsButton } from "@/components/site/cookie-prefs-button";
import { legalPages } from "@/lib/content/legal";
import { pageMetadata } from "@/lib/seo/site";

const page = legalPages.cookies;

export const metadata: Metadata = pageMetadata({
  path: "/cookies",
  title: page.title,
  description: page.description,
});

export default function CookiesPage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container max-w-3xl py-14">
        <div className="ss-dual-pills mb-5 flex flex-wrap gap-2">
          <span className="ss-dual-pill ss-dual-pill-seo">SEO</span>
          <span className="font-mono text-[10px] text-white/35">×</span>
          <span className="ss-dual-pill ss-dual-pill-ai">AI</span>
        </div>
          <p className="ss-eyebrow">Legal</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">{page.title}</h1>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
            <p>{page.body}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <CookiePrefsButton className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white" />
              <Link
                href="/privacy"
                className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
              >
                Privacy policy
              </Link>
            </div>
            <p>
              Questions:{" "}
              <a className="font-medium text-[var(--ss-ink)]" href="mailto:hello@shelfseo.com">
                hello@shelfseo.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
