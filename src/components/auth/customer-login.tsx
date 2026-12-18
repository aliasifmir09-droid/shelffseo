"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand/brand-logo";

type Mode = "signin" | "signup" | "magic";

const ERROR_COPY: Record<string, string> = {
  invalid: "That login link expired or was already used. Request a new one.",
  store: "Login storage is not ready on this host yet.",
  google_config:
    "Google login is almost ready — add Google Client ID and Secret in Vercel, then try again.",
  google_denied: "Google sign-in was cancelled. Try again or use email.",
  google_state: "Google sign-in expired. Start again with Continue with Google.",
  google_failed: "Google sign-in failed. Use email and password instead.",
};

export function CustomerLogin() {
  const router = useRouter();
  const params = useSearchParams();
  const errorParam = params.get("error");

  const [mode, setMode] = useState<Mode>("signin");
  const [googleEnabled, setGoogleEnabled] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(
    errorParam && ERROR_COPY[errorParam]
      ? ERROR_COPY[errorParam]
      : errorParam
        ? "Sign-in did not complete. Try again."
        : "",
  );

  useEffect(() => {
    let cancelled = false;
    fetch("/api/auth/providers")
      .then((r) => r.json())
      .then((data: { google?: boolean }) => {
        if (!cancelled) setGoogleEnabled(Boolean(data.google));
      })
      .catch(() => {
        if (!cancelled) setGoogleEnabled(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function onPasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError("");
    try {
      const path = mode === "signup" ? "/api/auth/register" : "/api/auth/password";
      const res = await fetch(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          mode === "signup"
            ? { email, password, name }
            : { email, password },
        ),
      });
      const data = (await res.json()) as {
        error?: string;
        redirect?: string;
      };
      if (!res.ok) {
        setError(data.error || "Could not sign in.");
        return;
      }
      router.push(data.redirect || "/account");
      router.refresh();
    } catch {
      setError("Network error. Try again.");
    } finally {
      setPending(false);
    }
  }

  async function onMagicSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as {
        error?: string;
        message?: string;
      };
      if (!res.ok) {
        setError(data.error || "Could not send login link.");
        return;
      }
      setSent(true);
      setMessage(data.message || "Check your email for a login link.");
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
          Continue with Google, or use email and password. Your free report and
          project history open in one place.
        </p>

        {googleEnabled ? (
          <a className="ss-login-google" href="/api/auth/google">
            <GoogleMark />
            Continue with Google
          </a>
        ) : (
          <p className="ss-login-google-hint">
            Google login activates after you add{" "}
            <strong>GOOGLE_CLIENT_ID</strong> and{" "}
            <strong>GOOGLE_CLIENT_SECRET</strong> in Vercel.
          </p>
        )}

        <div className="ss-login-divider" role="separator">
          <span>or use email</span>
        </div>

        <div className="ss-login-tabs" role="tablist" aria-label="Sign-in method">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "signin"}
            className={mode === "signin" ? "is-active" : undefined}
            onClick={() => {
              setMode("signin");
              setSent(false);
              setError("");
            }}
          >
            Sign in
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "signup"}
            className={mode === "signup" ? "is-active" : undefined}
            onClick={() => {
              setMode("signup");
              setSent(false);
              setError("");
            }}
          >
            Create account
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "magic"}
            className={mode === "magic" ? "is-active" : undefined}
            onClick={() => {
              setMode("magic");
              setError("");
            }}
          >
            Email link
          </button>
        </div>

        {mode === "magic" ? (
          sent ? (
            <div className="ss-login-sent" role="status">
              <strong>Check your inbox</strong>
              <p>{message}</p>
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
            <form onSubmit={onMagicSubmit} className="ss-login-form">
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
          )
        ) : (
          <form onSubmit={onPasswordSubmit} className="ss-login-form">
            {mode === "signup" ? (
              <>
                <label htmlFor="customer-name">Name</label>
                <input
                  id="customer-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </>
            ) : null}
            <label htmlFor="customer-email-pw">Work email</label>
            <input
              id="customer-email-pw"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
            />
            <label htmlFor="customer-password">Password</label>
            <input
              id="customer-password"
              type="password"
              autoComplete={
                mode === "signup" ? "new-password" : "current-password"
              }
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
            />
            <button type="submit" disabled={pending}>
              {pending
                ? mode === "signup"
                  ? "Creating…"
                  : "Signing in…"
                : mode === "signup"
                  ? "Create account"
                  : "Sign in"}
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

function GoogleMark() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l5.7-5.7C34.2 6.1 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.5-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.7 16.1 19 13 24 13c3.1 0 5.8 1.1 8 3l5.7-5.7C34.2 6.1 29.4 4 24 4 16.3 4 9.6 8.3 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.2C29.2 35.2 26.7 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.3 4.1-4.1 5.5l.1.1 6.3 5.2C39.2 36.9 44 32 44 24c0-1.3-.1-2.5-.4-3.5z"
      />
    </svg>
  );
}
