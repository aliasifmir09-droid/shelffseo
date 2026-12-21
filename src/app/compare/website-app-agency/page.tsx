import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { companyContact } from "@/lib/content/company-contact";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  path: "/compare/website-app-agency",
  title: "Website & app agency checklist — NYC & nationwide",
  description:
    "How to judge a NYC or nationwide website and app agency: packages, process, ownership, SEO, and proof. See how ShelfSEO compares — call (917) 460-5550.",
});

const rows: [string, string, string][] = [
  [
    "Published website packages",
    "Often vague or call-only",
    "Starter $1,000 · Growth $2.5–5k · Corporate $10k+",
  ],
  [
    "Includes / excludes / deposit",
    "Sometimes hidden until proposal",
    "Written on each package page",
  ],
  [
    "SEO in the build",
    "Often bolted on later",
    "Basic SEO in Starter; deeper in Growth+",
  ],
  [
    "Free full SEO report",
    "Rare / gated",
    "Yes — free problems report, then call for fixes",
  ],
  [
    "App pricing floors",
    "Often $25k–$75k minimums or hidden",
    "MVP from $8k · Growth $15–40k · Product $40k+",
  ],
  [
    "Process on the hub page",
    "PDF or sales deck only",
    "Visible on websites + apps hubs",
  ],
  [
    "Delivery stack listed",
    "Buzzwords or missing",
    "Real shortlist: Next/WP/Webflow/Shopify + RN/Flutter",
  ],
  [
    "You own domain / code / accounts",
    "Sometimes locked to agency hosting",
    "Ownership promised in writing on-page",
  ],
  [
    "NYC HQ + nationwide",
    "Local-only or offshore-only",
    "Jackson Heights HQ · remote nationwide",
  ],
  [
    "Website + apps + SEO together",
    "Usually separate vendors",
    "One ShelfSEO engagement path",
  ],
  [
    "Fake rankings / invented reviews",
    "Common in weak shops",
    "Never — honest portfolio only",
  ],
  [
    "Next step",
    "Software subscribe or endless discovery",
    `Call ${companyContact.phone} for the solution`,
  ],
];

export default function WebsiteAppAgencyComparePage() {
  return (
    <MarketingShell>
      <section className="ss-page-hero">
        <div className="ss-container py-14">
          <p className="ss-eyebrow">Compare · website & app agencies</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Checklist for NYC and nationwide website & app buyers
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ss-ink-soft)]">
            Strong shops win on transparent packages, visible process, ownership,
            and proof — not on buzzwords. Use this table before you hire anyone
            (including us).
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/websites/starter"
              className="rounded-md bg-[var(--ss-blue)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Start a $1,000 website
            </Link>
            <Link
              href="/mobile-apps"
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              View app packages
            </Link>
            <a
              href={companyContact.phoneHref}
              className="rounded-md border border-[var(--ss-border)] px-4 py-2.5 text-sm font-semibold"
            >
              Call {companyContact.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="ss-container py-14">
        <div className="overflow-x-auto rounded-xl border border-[var(--ss-border)]">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-[var(--ss-near-black)] text-white">
              <tr>
                <th className="px-4 py-3">What to check</th>
                <th className="px-4 py-3">Typical agency</th>
                <th className="px-4 py-3">ShelfSEO</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]} className="border-t border-[var(--ss-border)]">
                  <td className="px-4 py-3 font-medium">{row[0]}</td>
                  <td className="px-4 py-3 text-[var(--ss-ink-soft)]">{row[1]}</td>
                  <td className="px-4 py-3 text-[var(--ss-ink-soft)]">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm text-[var(--ss-ink-soft)]">
          HQ: {companyContact.addressLine}. Also see{" "}
          <Link href="/compare" className="font-semibold text-[var(--ss-blue)]">
            SEO toolkit comparison
          </Link>{" "}
          and the{" "}
          <Link
            href="/free-seo-checker"
            className="font-semibold text-[var(--ss-blue)]"
          >
            free SEO report
          </Link>
          .
        </p>
      </section>
    </MarketingShell>
  );
}
