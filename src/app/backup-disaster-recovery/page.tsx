import type { Metadata } from "next";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { legalPages } from "@/lib/content/legal";
import { pageMetadata } from "@/lib/seo/site";

const page = legalPages["backup-disaster-recovery"];

export const metadata: Metadata = pageMetadata({
  path: "/backup-disaster-recovery",
  title: page.title,
  description: page.description,
});

export default function LegalPage() {
  return (
    <MarketingShell>
      <section className="border-b border-[var(--ss-border)] bg-white">
        <div className="ss-container max-w-3xl py-14">
          <p className="ss-eyebrow">Trust & legal</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">{page.title}</h1>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--ss-ink-soft)]">
            <p>{page.body}</p>
            <p>Questions: <a className="font-medium text-[var(--ss-ink)]" href="mailto:hello@shelfseo.com">hello@shelfseo.com</a></p>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
