import type { Metadata } from "next";
import { Suspense } from "react";
import { AppShell } from "@/components/site/app-shell";
import { FreeUrlTest } from "@/components/url-test/free-url-test";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/free-url-test",
  title: "Free URL test — see what’s blocking traffic",
  description:
    "Paste your store URL free to see what’s blocking Google and AI shopping—in plain English. Upgrade for Autopilot and diffs.",
});

export default function FreeUrlTestPage() {
  return (
    <AppShell
      eyebrow="Free store check"
      title="See what’s costing you traffic"
      hideTitle
    >
      <Suspense
        fallback={
          <div className="rounded-2xl border border-[#E8EAF2] bg-white p-8 text-sm text-[#6B7C94]">
            Loading free URL test…
          </div>
        }
      >
        <FreeUrlTest />
      </Suspense>
    </AppShell>
  );
}
