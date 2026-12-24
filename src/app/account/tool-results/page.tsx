import type { Metadata } from "next";
import Link from "next/link";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { readCustomerSession } from "@/lib/auth/customer";
import { pageMetadata } from "@/lib/seo/site";
import { customerResearchUnlocked } from "@/lib/tools/paid-lock";
import { isPaidResearchSlug } from "@/lib/tools/paid-research";
import { listToolResults, readToolSubscription } from "@/lib/tools/subscription";

export const metadata: Metadata = pageMetadata({
  path: "/account/tool-results",
  title: "Your tool results",
  description: "Saved SEO tool results for your subscribed website.",
  noIndex: true,
});

async function ToolResultsBody() {
  await io();
  const session = await readCustomerSession().catch(() => null);
  if (!session?.email) redirect("/login?next=/account/tool-results");

  const [subscription, savedResults, unlocked] = await Promise.all([
    readToolSubscription(session.email),
    listToolResults(session.email),
    customerResearchUnlocked(session.email),
  ]);
  const results = unlocked
    ? savedResults
    : savedResults.filter((result) => !isPaidResearchSlug(result.slug));

  return (
    <MarketingShell>
      <section className="ss-container py-10">
        <p className="ss-eyebrow">Your account</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Your tool results</h1>
        {subscription?.status === "active" ? (
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
            Results for {subscription.hostname}. Open a tool to refresh it.
          </p>
        ) : (
          <p className="mt-3 text-sm text-[var(--ss-ink-soft)]">
            The free scan shows the mistakes. Contact ShelfSEO for the solution. Payment is not taken
            online.{" "}
            <Link href="/contact" className="font-semibold text-[var(--ss-blue)]">
              Contact us
            </Link>
          </p>
        )}

        {results.length === 0 ? (
          <p className="mt-6 rounded-xl border border-[var(--ss-border)] bg-white px-4 py-6 text-sm text-[var(--ss-ink-soft)]">
            No tool results yet. After the subscription is on, open a tool and the result is saved here.
          </p>
        ) : (
          <ul className="mt-6 grid gap-3">
            {results.map((result) => (
              <li key={result.slug}>
                <Link
                  href={`/tools/${result.slug}`}
                  className="ss-card block p-4 hover:border-[var(--ss-blue)]"
                >
                  <span className="font-semibold">{result.title}</span>
                  <span className="mt-1 block text-sm text-[var(--ss-ink-soft)]">
                    {result.website} · {result.source === "sample" ? "sample" : result.source}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </MarketingShell>
  );
}

export default function ToolResultsPage() {
  return (
    <Suspense fallback={<p className="ss-container py-10 text-sm">Loading tool results…</p>}>
      <ToolResultsBody />
    </Suspense>
  );
}
