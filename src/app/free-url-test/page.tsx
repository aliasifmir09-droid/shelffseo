import type { Metadata } from "next";
import { Suspense } from "react";
import { MarketingFooter } from "@/components/site/marketing-footer";
import { MarketingHeader } from "@/components/site/marketing-header";
import { FreeUrlTest } from "@/components/url-test/free-url-test";

export const metadata: Metadata = {
  title: "Free Store Check",
  description:
    "Paste your store URL free to see what's blocking search and AI shopping—in plain English. Subscribe to unlock fixes.",
};

export default function FreeUrlTestPage() {
  return (
    <div className="min-h-[100svh]">
      <MarketingHeader />
      <Suspense
        fallback={
          <div className="atmosphere flex min-h-[50svh] items-center justify-center text-sm text-muted-foreground">
            Loading free URL test…
          </div>
        }
      >
        <FreeUrlTest />
      </Suspense>
      <MarketingFooter />
    </div>
  );
}
