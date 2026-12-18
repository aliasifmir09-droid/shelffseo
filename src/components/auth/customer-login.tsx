"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "@/components/brand/brand-logo";

export function CustomerLogin() {
  const params = useSearchParams();
  const errorParam = params.get("error");
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState("");
  const [sampleLink, setSampleLink] = useState("");
  const [error, setError] = useState(
    errorParam === "invalid"
      ? "That login link expired or was already used. Request a new one."
      : errorParam === "store"
        ? "Login storage is not ready on this host yet."
        : "",
  );

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError("");
    setSampleLink("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as {
        error?: string;
        message?: string;
        loginUrl?: string;
      };
      if (!res.ok) {
        setError(data.error || "Could not send login link.");
        return;
      }
      setSent(true);
      setMessage(data.message || "Check your email for a login link.");
      if (data.loginUrl) setSampleLink(data.loginUrl);
    } catch {
      setError("Network error. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="ss-login-shell">
      <div className="ss-login-card">
        <BrandLogo href="/" size="sm" />
        <p className="ss-login-kicker">Customer access</p>
        <h1>Log in to your dashboard</h1>
        <p className="ss-login-copy">
          Enter the email you used on contact or your free report. We’ll send a
          one-tap link — no password to remember.
        </p>

        {sent ? (
          <div className="ss-login-sent" role="status">
            <strong>Check your inbox</strong>
            <p>{message}</p>
            {sampleLink ? (
              <p>
                <a href={sampleLink} className="ss-login-sample-link">
                  Open login link (sample mode)
                </a>
              </p>
            ) : null}
            <button
              type="button"
              className="ss-login-ghost"
              onClick={() => {
                setSent(false);
                setMessage("");
              }}
            >
              Use a different email
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="ss-login-form">
            <label htmlFor="customer-email">Work email</label>
            <input
              id="customer-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
            />
            <button type="submit" disabled={pending}>
              {pending ? "Sending…" : "Email me a login link"}
            </button>
          </form>
        )}

        {error ? <p className="ss-login-error">{error}</p> : null}

        <p className="ss-login-foot">
          New here?{" "}
          <Link href="/contact">Start a project</Link> or{" "}
          <Link href="/free-seo-report">run a free SEO report</Link>.
        </p>
      </div>
    </div>
  );
}
