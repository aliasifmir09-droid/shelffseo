import type { Metadata } from "next";
import { Suspense } from "react";
import { AppShell } from "@/components/site/app-shell";
import { FreeUrlTest } from "@/components/url-test/free-url-test";

export const metadata: Metadata = {
  title: "Free Store Check",
  description:
    "Paste your store URL free to see what's blocking search and AI shopping—in plain English. Subscribe to unlock fixes.",
};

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
