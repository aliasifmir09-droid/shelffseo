import type { Metadata } from "next";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { ToolsSubscribeForm } from "@/components/tools/tools-subscribe-form";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/tools/subscribe",
  title: "Subscribe to SEO tool results",
  description:
    "Keyword, ranking, and competitor results stay locked until payment is confirmed. After the paid tools are on, those pages show the live result for your website.",
});

export default function ToolsSubscribePage() {
  return (
    <MarketingShell>
      <section className="ss-container py-10">
        <p className="ss-eyebrow">SEO tools</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Subscribe the tools to your website</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ss-ink-soft)] sm:text-base">
          The free scan covers your website and one other site. Keyword volume, ranking keywords, and
          competitor keyword results stay locked until payment is confirmed. After the paid tools are
          on, those pages show the live result and save it to your account.
        </p>
        <div className="mt-6 max-w-xl">
          <ToolsSubscribeForm />
        </div>
      </section>
    </MarketingShell>
  );
}
