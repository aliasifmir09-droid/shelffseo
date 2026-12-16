import type { Metadata } from "next";
import { AppShell } from "@/components/site/app-shell";

import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/settings",
  title: "Settings",
  description:
    "ShelfSEO project settings — domain, Autopilot safety, integrations, sample until account auth.",
  noIndex: true,
});

export default function SettingsPage() {
  return (
    <AppShell eyebrow="Settings · project options" title="Project settings">
      <p className="max-w-2xl text-sm text-[#4A5B73]">
        Options buyers expect from research-suite project settings — domain targets,
        Autopilot safety, and integrations. Grok Build sign-in covers access for
        private apps; sample labels stay until live secrets.
      </p>
      <ul className="mt-8 space-y-3">
        {[
          {
            t: "Target domain",
            d: "shop.northline.example (sample)",
          },
          {
            t: "Auto-approve",
            d: "OFF — required for Shopify/GitHub pushes",
          },
          {
            t: "Tracked locations",
            d: "US national + Denver / Austin local grids",
          },
          {
            t: "Integrations",
            d: "Shopify · GitHub · GA4 · DataForSEO · OpenRouter",
          },
          {
            t: "Report branding",
            d: "Agency logo / domain for white-label digests",
          },
        ].map((row) => (
          <li
            key={row.t}
            className="rounded-xl border border-[#D7E0EE] bg-white px-4 py-3 shadow-[0_1px_0_rgba(15,23,42,0.04)]"
          >
            <p className="text-sm font-semibold text-[#0B1220]">{row.t}</p>
            <p className="mt-1 text-sm text-[#4A5B73]">{row.d}</p>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
