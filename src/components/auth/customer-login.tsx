"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { safeLoginNext } from "@/lib/auth/login-next";

type Step = "start" | "code" | "checking" | "verified" | "welcome";

const ERROR_COPY: Record<string, string> = {
  invalid: "Use Google or an email code to open the dashboard.",
  store: "Login is not ready on this host yet.",
  google_denied: "Google sign-in was cancelled. Try again or use an email code.",
  google_state: "Google sign-in expired. Tap Continue with Google again.",
  google_failed: "Google sign-in failed. Use an email code instead.",
  google_config:
    "Google sign-in is not available yet. Use the email code.",
};

export function CustomerLogin() {
  const router = useRouter();
  const params = useSearchParams();
  const errorParam = params.get("error");
  const nextPath = safeLoginNext(params.get("next"));
  const reportLogin = Boolean(
    nextPath?.startsWith("/free-seo-checker") || nextPath?.startsWith("/free-seo-report"),
  );
  const welcomeParam = params.get("welcome") === "1";

  const [step, setStep] = useState<Step>(welcomeParam ? "welcome" : "start");
  const [email, setEmail] = useState("");
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [pending, setPending] = useState(false);
  const [googleReady, setGoogleReady] = useState(false);
  const [firstTime, setFirstTime] = useState(welcomeParam);
  const [seconds, setSeconds] = useState(0);
  const [shake, setShake] = useState(false);
  const [redirectTo, setRedirectTo] = useState(nextPath || "/account");
  const [error, setError] = useState(
    errorParam && ERROR_COPY[errorParam]
      ? ERROR_COPY[errorParam]
      : errorParam
        ? "Sign-in did not complete. Try again."
        : "",
  );
  const inputs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    fetch("/api/auth/providers")
      .then((res) => res.json())
      .then((data: { google?: boolean }) => setGoogleReady(Boolean(data.google)))
      .catch(() => setGoogleReady(false));
  }, []);

  useEffect(() => {
    if (!welcomeParam) return;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { authenticated?: boolean }) => {
        if (!data.authenticated) {
          setStep("start");
          setFirstTime(false);
        }
      })
      .catch(() => {
        setStep("start");
        setFirstTime(false);
      });
  }, [welcomeParam]);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [seconds]);

  useEffect(() => {
    if (step !== "code") return;

    function codeFromClipboard(text: string) {
      const trimmed = text.trim();
      if (/^\d{6}$/.test(trimmed)) return trimmed;
      const match = trimmed.match(/(?:^|[^\d])(\d{6})(?:[^\d]|$)/);
      return match?.[1] || "";
    }

    async function fillFromClipboard() {
      try {
        const text = await navigator.clipboard.readText();
        const code = codeFromClipboard(text);
        if (code && digits.join("") !== code) fillCode(code);
      } catch {
        // Clipboard reads need a tap in some browsers. Paste code stays available.
      }
    }

    function onPasteAnywhere(event: ClipboardEvent) {
      const code = codeFromClipboard(event.clipboardData?.getData("text") || "");
      if (!code) return;
      event.preventDefault();
      fillCode(code);
    }

    function onReturn() {
      if (document.visibilityState === "visible") void fillFromClipboard();
    }

    document.addEventListener("paste", onPasteAnywhere);
    window.addEventListener("focus", onReturn);
    document.addEventListener("visibilitychange", onReturn);
    return () => {
      document.removeEventListener("paste", onPasteAnywhere);
      window.removeEventListener("focus", onReturn);
      document.removeEventListener("visibilitychange", onReturn);
    };
  }, [step, digits]);

  async function sendCode(e?: React.FormEvent) {
    e?.preventDefault();
    setPending(true);
    setError("");
    try {
      const res = await fetch("/api/auth/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as {
        error?: string;
        firstTime?: boolean;
        retryAfter?: number;
      };
      if (!res.ok) {
        setError(data.error || "Could not send the code.");
        if (data.retryAfter) setSeconds(data.retryAfter);
        return;
      }
      setDigits(["", "", "", "", "", ""]);
      setStep("code");
      setSeconds(data.retryAfter || 30);
      window.setTimeout(() => inputs.current[0]?.focus(), 50);
    } catch {
      setError("Network error. Try again.");
    } finally {
      setPending(false);
    }
  }

  async function verifyCode(code: string) {
    setStep("checking");
    setError("");
    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          code,
          next: nextPath || undefined,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        firstTime?: boolean;
        redirect?: string;
      };
      if (!res.ok) {
        setShake(true);
        setError(data.error || "That code isn't right.");
        setDigits(["", "", "", "", "", ""]);
        setStep("code");
        window.setTimeout(() => {
          setShake(false);
          inputs.current[0]?.focus();
        }, 560);
        return;
      }
      setFirstTime(Boolean(data.firstTime));
      setRedirectTo(data.redirect || "/account");
      setStep(data.firstTime ? "welcome" : "verified");
      router.refresh();
      if (!data.firstTime) {
        window.setTimeout(() => {
          router.push(data.redirect || "/account");
        }, 900);
      }
    } catch {
      setError("Network error. Try again.");
      setStep("code");
    }
  }

  function applyDigits(next: string[]) {
    setDigits(next);
    const code = next.join("");
    if (code.length === 6 && next.every(Boolean)) {
      void verifyCode(code);
    }
  }

  function onDigit(index: number, value: string) {
    const clean = value.replace(/\D/g, "");
    if (clean.length > 1) {
      const chars = clean.slice(0, 6).split("");
      const next = ["", "", "", "", "", ""];
      chars.forEach((char, i) => {
        next[i] = char;
      });
      applyDigits(next);
      inputs.current[Math.min(chars.length, 5)]?.focus();
      return;
    }
    const next = [...digits];
    next[index] = clean.slice(-1);
    applyDigits(next);
    if (clean && index < 5) inputs.current[index + 1]?.focus();
  }

  function onKey(index: number, key: string) {
    if (key === "Backspace" && !digits[index] && index > 0) {
      const next = [...digits];
      next[index - 1] = "";
      setDigits(next);
      inputs.current[index - 1]?.focus();
    }
  }

  function fillCode(raw: string) {
    const clean = raw.replace(/\D/g, "").slice(0, 6);
    if (!clean) return;
    const next = ["", "", "", "", "", ""];
    clean.split("").forEach((char, i) => {
      next[i] = char;
    });
    applyDigits(next);
    inputs.current[Math.min(clean.length, 5)]?.focus();
  }

  function onPaste(event: React.ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    fillCode(event.clipboardData.getData("text"));
  }

  async function pasteCode() {
    try {
      const text = await navigator.clipboard.readText();
      fillCode(text);
      if (text.replace(/\D/g, "").length < 6) {
        setError("Paste the 6-digit code from the email.");
      } else {
        setError("");
      }
    } catch {
      setError("Copy the code from the email, then paste it into the boxes.");
      inputs.current[0]?.focus();
    }
  }

  const title =
    step === "welcome"
      ? firstTime
        ? "Welcome to ShelfSEO"
        : "You're verified"
      : step === "verified"
        ? "You're verified"
        : step === "checking"
          ? "Checking your code"
          : step === "code"
            ? error
              ? "Let's try again"
              : "Check your email"
            : "Log in";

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
        <p className="ss-login-kicker">
          {step === "start" ? "No password" : "Email code"}
        </p>
        <h1>{title}</h1>
        <p className="ss-login-copy">
          {step === "start"
            ? reportLogin
              ? googleReady
                ? "Continue with Google, or get a code by email. One email covers one website and 4 free checks in 30 days."
                : "Get a code by email. One email covers one website and 4 free checks in 30 days."
              : googleReady
                ? "Continue with Google, or we send a 6-digit code to your email."
                : "We send a 6-digit code to your email."
            : step === "code" || step === "checking"
              ? `Copy the 6-digit code from the email sent to ${email}, then paste it here.`
              : step === "welcome"
                ? "Your dashboard is ready. Past reports stay here after you log in."
                : "Your email is confirmed."}
        </p>

        {step === "start" ? (
          <div className="ss-login-step">
            {googleReady ? (
              <>
                <a
                  className="ss-login-google"
                  href={
                    nextPath
                      ? `/api/auth/google?next=${encodeURIComponent(nextPath)}`
                      : "/api/auth/google"
                  }
                >
                  <GoogleMark />
                  Continue with Google
                </a>
                <div className="ss-login-divider" role="separator">
                  <span>or email code</span>
                </div>
              </>
            ) : null}

            <form onSubmit={sendCode} className="ss-login-form">
              <label htmlFor="customer-email-otp">Email</label>
              <input
                id="customer-email-otp"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
              />
              <button
                type="submit"
                className={pending ? "is-sending" : undefined}
                disabled={pending}
              >
                {pending ? "Sending code…" : "Send code"}
              </button>
            </form>
          </div>
        ) : null}

        {step === "code" || step === "checking" ? (
          <div className="ss-otp-panel">
            {step === "code" ? (
              <div className={`ss-otp-mail${error ? " is-error" : ""}`} aria-hidden>
                <span />
              </div>
            ) : null}
            <label className="ss-otp-autofill" htmlFor="customer-otp-code">
              Login code
              <input
                id="customer-otp-code"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={digits.join("")}
                disabled={step === "checking"}
                onChange={(e) => fillCode(e.target.value)}
                onPaste={onPaste}
              />
            </label>
            <div
              className={`ss-otp-boxes${shake ? " is-shake" : ""}${error ? " is-error" : ""}${step === "checking" ? " is-checking" : ""}`}
            >
              {digits.map((digit, index) => (
                <input
                  key={index}
                  ref={(node) => {
                    inputs.current[index] = node;
                  }}
                  className={`ss-otp-box${digit ? " is-filled" : ""}`}
                  style={{ ["--i" as string]: index }}
                  inputMode="numeric"
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  aria-label={`Digit ${index + 1}`}
                  maxLength={6}
                  value={digit}
                  disabled={step === "checking"}
                  onChange={(e) => onDigit(index, e.target.value)}
                  onKeyDown={(e) => onKey(index, e.key)}
                  onPaste={onPaste}
                />
              ))}
            </div>
            {step === "code" ? (
              <button type="button" className="ss-otp-paste" onClick={() => void pasteCode()}>
                Paste code
              </button>
            ) : null}
            {step === "checking" ? (
              <div className="ss-otp-spinner" aria-hidden>
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            ) : (
              <button
                type="button"
                className="ss-login-switch"
                disabled={seconds > 0 || pending}
                onClick={() => void sendCode()}
              >
                {seconds > 0 ? `Resend code in ${seconds}s` : "Resend code"}
              </button>
            )}
            <button
              type="button"
              className="ss-login-switch"
              onClick={() => {
                setStep("start");
                setError("");
              }}
            >
              Use a different email
            </button>
          </div>
        ) : null}

        {step === "verified" || step === "welcome" ? (
          <div className="ss-otp-success">
            <div className="ss-otp-badge" aria-hidden>
              <span className="ss-otp-burst" />
              <span className="ss-otp-check">✓</span>
            </div>
            {step === "welcome" ? (
              <button
                type="button"
                className="ss-otp-continue"
                onClick={() => router.push(redirectTo)}
              >
                {nextPath?.startsWith("/free-seo-checker") ||
                nextPath?.startsWith("/free-seo-report")
                  ? "Open my free report"
                  : "Open my dashboard"}
              </button>
            ) : null}
          </div>
        ) : null}

        {error ? <p className="ss-login-error">{error}</p> : null}

        <p className="ss-login-foot">
          <Link href="/free-seo-checker">Free SEO checker</Link>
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
