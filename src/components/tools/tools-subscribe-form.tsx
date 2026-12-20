"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Subscription = {
  website: string;
  hostname: string;
  status: "requested" | "active";
};

export function ToolsSubscribeForm() {
  const [website, setWebsite] = useState("");
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/tools/subscribe", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { authenticated?: boolean; subscription?: Subscription | null }) => {
        setAuthenticated(Boolean(data.authenticated));
        setSubscription(data.subscription || null);
        if (data.subscription?.website) setWebsite(data.subscription.website);
      })
      .catch(() => setAuthenticated(false));
  }, []);

  async function submit() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/tools/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ website }),
      });
      const data = (await res.json()) as {
        error?: string;
        loginPath?: string;
        subscription?: Subscription;
      };
      if (res.status === 401) {
        window.location.href = data.loginPath || "/login?next=/tools/subscribe";
        return;
      }
      if (!res.ok) throw new Error(data.error || "Could not save the request.");
      setSubscription(data.subscription || null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save the request.");
    } finally {
      setBusy(false);
    }
  }

  if (authenticated === false) {
    return (
      <div className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
        <p className="text-sm text-[var(--ss-ink-soft)]">Log in first, then subscribe the tools to your website.</p>
        <Link
          href="/login?next=/tools/subscribe"
          className="mt-4 inline-flex h-11 items-center rounded-md bg-[var(--ss-blue)] px-4 text-sm font-semibold text-white"
        >
          Log in to subscribe
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[var(--ss-border)] bg-white p-5">
      {subscription?.status === "active" ? (
        <p className="text-sm text-[var(--ss-ink)]">
          Tools are on for {subscription.hostname}. Open any tool to see the result for that website.
          Saved results are on{" "}
          <Link href="/account/tool-results" className="font-semibold text-[var(--ss-blue)]">
            your tool results
          </Link>
          .
        </p>
      ) : subscription?.status === "requested" ? (
        <p className="text-sm text-[var(--ss-ink)]">
          Request received for {subscription.hostname}. We turn the tools on after the subscription is
          confirmed. Call (917) 460-5550 if you want to finish the subscription now.
        </p>
      ) : (
        <p className="text-sm text-[var(--ss-ink-soft)]">
          Enter the website the tools should check. There is no card charge on this page. We confirm
          the subscription, then every tool shows results for this site.
        </p>
      )}

      <label className="mt-4 block text-sm font-semibold">
        Website
        <Input
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
          placeholder="https://yourwebsite.com"
          className="mt-2 h-11 rounded-md border-[var(--ss-border)] bg-white px-3"
        />
      </label>
      <Button
        className="mt-4 h-11 rounded-md bg-[var(--ss-blue)] px-4 text-white"
        onClick={() => void submit()}
        disabled={busy || authenticated === null}
      >
        {busy ? "Saving…" : subscription ? "Update website" : "Subscribe"}
      </Button>
      {error ? <p className="mt-3 text-sm text-[#B42318]">{error}</p> : null}
      <p className="mt-4 text-sm text-[var(--ss-ink-soft)]">
        Prefer to talk first?{" "}
        <Link href="/contact?intent=tools-subscribe" className="font-semibold text-[var(--ss-blue)]">
          Contact ShelfSEO
        </Link>{" "}
        or call (917) 460-5550.
      </p>
    </div>
  );
}
