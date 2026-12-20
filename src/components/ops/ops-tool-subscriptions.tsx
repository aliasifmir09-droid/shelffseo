"use client";

import { useEffect, useState } from "react";

type Subscription = {
  email: string;
  website: string;
  hostname: string;
  status: "requested" | "active";
};

export function OpsToolSubscriptions() {
  const [items, setItems] = useState<Subscription[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    const res = await fetch("/api/ops/tool-subscriptions", { cache: "no-store" });
    if (!res.ok) {
      setError("Could not load tool subscriptions.");
      return;
    }
    const data = (await res.json()) as { subscriptions?: Subscription[] };
    setItems(data.subscriptions || []);
    setError(null);
  }

  useEffect(() => {
    let cancelled = false;
    fetch("/api/ops/tool-subscriptions", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error("load failed");
        return (await res.json()) as { subscriptions?: Subscription[] };
      })
      .then((data) => {
        if (!cancelled) setItems(data.subscriptions || []);
      })
      .catch(() => {
        if (!cancelled) setError("Could not load tool subscriptions.");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function activate(email: string) {
    const res = await fetch("/api/ops/tool-subscriptions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (!res.ok) {
      setError("Could not turn that subscription on.");
      return;
    }
    await load();
  }

  return (
    <section className="ss-ops-toolbar" aria-label="Tool subscriptions">
      <p className="text-sm font-semibold">Tool subscriptions</p>
      {error ? <p className="ss-ops-error">{error}</p> : null}
      {items.length === 0 ? (
        <p className="text-sm">No tool subscription requests yet.</p>
      ) : (
        <ul className="mt-2 grid gap-2">
          {items.map((item) => (
            <li key={item.email} className="flex flex-wrap items-center gap-3 text-sm">
              <span>
                {item.email} · {item.hostname} · {item.status}
              </span>
              {item.status !== "active" ? (
                <button type="button" className="ss-ops-ghost" onClick={() => void activate(item.email)}>
                  Turn tools on
                </button>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
