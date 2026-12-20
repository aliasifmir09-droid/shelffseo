import type { Metadata } from "next";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { ToolsSubscribeForm } from "@/components/tools/tools-subscribe-form";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/tools/subscribe",
  title: "Subscribe to SEO tool results",
  description:
    "Subscribe the ShelfSEO tools to your website. After the subscription is on, every tool shows results for your site and saves them to your account.",
});

export default function ToolsSubscribePage() {
  return (
    <MarketingShell>
      <section className="ss-container py-10">
        <p className="ss-eyebrow">SEO tools</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Subscribe the tools to your website</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ss-ink-soft)] sm:text-base">
          Before a subscription, the tools show a labeled sample so you can see how each one works.
          After you subscribe and we turn the tools on, every tool shows the result for your website
          and saves that result to your account.
        </p>
        <div className="mt-6 max-w-xl">
          <ToolsSubscribeForm />
        </div>
      </section>
    </MarketingShell>
  );
}
