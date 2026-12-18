"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand/brand-logo";
import type { OpsCase } from "@/lib/ops/types";

const STATUS_LABEL: Record<string, string> = {
  detected: "Detected",
  in_progress: "In progress",
  fixed: "Fixed",
  verified: "Verified",
  closed: "Closed",
};

export function CustomerAccount() {
  const [email, setEmail] = useState<string | null>(null);
  const [cases, setCases] = useState<OpsCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const me = await fetch("/api/auth/me", { cache: "no-store" });
      const meData = (await me.json()) as {
        authenticated?: boolean;
        email?: string;
      };
      if (!meData.authenticated || !meData.email) {
        window.location.href = "/login";
        return;
      }
      setEmail(meData.email);
      const res = await fetch("/api/account/cases", { cache: "no-store" });
      if (res.status === 401) {
        window.location.href = "/login";
        return;
      }
      const data = (await res.json()) as {
        cases?: OpsCase[];
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Could not load your projects.");
        return;
      }
      setCases(data.cases || []);
    } catch {
      setError("Could not reach your dashboard.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  }

  return (
    <div className="ss-account-shell">
      <header className="ss-account-top">
        <BrandLogo href="/" size="sm" />
        <div className="ss-account-top-meta">
          {email ? <span>{email}</span> : null}
          <button type="button" onClick={() => void logout()}>
            Log out
          </button>
        </div>
      </header>

      <main className="ss-account-main">
        <p className="ss-account-kicker">Your ShelfSEO workspace</p>
        <h1>Project status</h1>
        <p className="ss-account-copy">
          Issues move Detected → In progress → Fixed → Verified as our team
          works. Contact us anytime if something looks off.
        </p>

        {loading ? <p className="ss-account-muted">Loading your projects…</p> : null}
        {error ? <p className="ss-account-error">{error}</p> : null}

        {!loading && !error && cases.length === 0 ? (
          <div className="ss-account-empty">
            <p>No projects linked to this email yet.</p>
            <p>
              Submit a request on{" "}
              <Link href="/contact">Contact</Link> or run a{" "}
              <Link href="/free-seo-report">free SEO report</Link> — then log in
              with the same email.
            </p>
          </div>
        ) : null}

        <ul className="ss-account-list">
          {cases.map((c) => {
            const open = c.issues.filter(
              (i) => (i.status || "open") === "open",
            ).length;
            return (
              <li key={c.id} className="ss-account-card">
                <div className="ss-account-card-top">
                  <span className={`ss-account-status is-${c.status}`}>
                    {STATUS_LABEL[c.status] || c.status}
                  </span>
                  {c.score != null ? (
                    <span className="ss-account-score">{c.score}/100</span>
                  ) : null}
                </div>
                <h2>{c.company || c.name || "Your project"}</h2>
                <p className="ss-account-muted">
                  {c.website || c.service || c.path}
                  {c.cityState ? ` · ${c.cityState}` : ""}
                </p>
                <p className="ss-account-meta">
                  {open} open issue{open === 1 ? "" : "s"} · {c.issues.length}{" "}
                  total
                </p>
                {c.issues.length > 0 ? (
                  <ul className="ss-account-issues">
                    {c.issues.slice(0, 6).map((issue) => (
                      <li key={issue.id}>
                        <strong>{issue.title}</strong>
                        <span>
                          {issue.status || "open"} · {issue.severity}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="ss-account-muted">
                    Scan issues will appear here after we review your site.
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}
