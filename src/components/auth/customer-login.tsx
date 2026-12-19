"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { safeLoginNext } from "@/lib/auth/login-next";

type Mode = "signin" | "signup";

const ERROR_COPY: Record<string, string> = {
  invalid: "Use Gmail or your password to open the dashboard.",
  store: "Login is not ready on this host yet.",
  google_denied: "Gmail sign-in was cancelled. Try again or create an account.",
  google_state: "Gmail sign-in expired. Tap Continue with Gmail again.",
  google_failed: "Gmail sign-in failed. Create an account with email instead.",
  google_config:
    "Gmail login needs a Google client on this host. Create an account with email for now.",
};

export function CustomerLogin() {
  const router = useRouter();
  const params = useSearchParams();
  const errorParam = params.get("error");
  const nextPath = safeLoginNext(params.get("next"));
  const reportLogin = Boolean(nextPath?.startsWith("/free-seo-report"));

  const [mode, setMode] = useState<Mode>("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(
    errorParam && ERROR_COPY[errorParam]
      ? ERROR_COPY[errorParam]
      : errorParam
        ? "Sign-in did not complete. Try again."
        : "",
  );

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
            ? { email, password, name, next: nextPath || undefined }
            : { email, password, next: nextPath || undefined },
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

  return (
    <div className="ss-login-shell">
      <div className="ss-login-grid" aria-hidden />
      <div className="ss-login-hex" aria-hidden />
      <div className="ss-login-radar" aria-hidden />
      <div className="ss-login-orb ss-login-orb-a" aria-hidden />
      <div className="ss-login-orb ss-login-orb-b" aria-hidden />
      <div className="ss-login-scan" aria-hidden />

      <div className="ss-login-card">
        <span className="ss-login-frame" aria-hidden />
        <BrandLogo href="/" size="sm" tone="dark" />
        <p className="ss-login-kicker">Live SEO board</p>
        <h1>{mode === "signup" ? "Create your account" : "Welcome back"}</h1>
        <p className="ss-login-copy">
          {reportLogin
            ? "Log in with your email to open your free SEO report. One email gets one report for one website."
            : "Open your SEO board, run the free check, and keep every past report."}
        </p>

        <a
          className="ss-login-google"
          href={
            nextPath
              ? `/api/auth/google?next=${encodeURIComponent(nextPath)}`
              : "/api/auth/google"
          }
        >
          <GoogleMark />
          Continue with Gmail
        </a>

        <div className="ss-login-divider" role="separator">
          <span>or email</span>
        </div>

        <div className="ss-login-tabs" role="tablist" aria-label="Account">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "signup"}
            className={mode === "signup" ? "is-active" : undefined}
            onClick={() => {
              setMode("signup");
              setError("");
            }}
          >
            Create account
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "signin"}
            className={mode === "signin" ? "is-active" : undefined}
            onClick={() => {
              setMode("signin");
              setError("");
            }}
          >
            Sign in
          </button>
        </div>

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
          <label htmlFor="customer-email-pw">Email</label>
          <input
            id="customer-email-pw"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@gmail.com"
          />
          <label htmlFor="customer-password">Password</label>
          <input
            id="customer-password"
            type="password"
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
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

        {error ? <p className="ss-login-error">{error}</p> : null}

        <p className="ss-login-foot">
          {mode === "signup" ? (
            <>
              Already have an account?{" "}
              <button
                type="button"
                className="ss-login-switch"
                onClick={() => setMode("signin")}
              >
                Sign in
              </button>
            </>
          ) : (
            <>
              New here?{" "}
              <button
                type="button"
                className="ss-login-switch"
                onClick={() => setMode("signup")}
              >
                Create account
              </button>
            </>
          )}
          {" · "}
          <Link href="/free-seo-report">Free SEO report</Link>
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
