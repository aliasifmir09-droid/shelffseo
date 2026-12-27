"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LoginBackdrop } from "@/components/auth/login-backdrop";
import { BrandLogo } from "@/components/brand/brand-logo";
import { copyText, loginCodeFromLocation } from "@/lib/auth/login-code";

export function CopyLoginCode() {
  const [code, setCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const next = loginCodeFromLocation(window.location);
    setCode(next);
    if (!next) return;
    void copyText(next).then((ok) => {
      if (ok) setCopied(true);
    });
  }, []);

  async function copyCode() {
    if (!code) return;
    const ok = await copyText(code);
    if (ok) {
      setCopied(true);
      setError("");
      return;
    }
    setError("Press and hold the code, then tap Copy.");
  }

  return (
    <div className="ss-login-shell">
      <LoginBackdrop />
      <div className="ss-login-card">
        <BrandLogo href="/" size="sm" />
        <p className="ss-login-kicker">Login code</p>
        <h1>
          {code === null
            ? "Opening your code"
            : code
              ? copied
                ? "Code copied"
                : "Copy your code"
              : "No code on this page"}
        </h1>
        <p className="ss-login-copy">
          {code === null
            ? "One moment."
            : code
              ? copied
                ? "The code is copied. Open the login page and paste it into the box."
                : "Tap Copy code, then open the login page and paste it into the box."
              : "Open the login email and tap Copy code."}
        </p>

        {code ? (
          <div className="ss-copy-code-panel">
            <p className="ss-copy-code-label">Your login code</p>
            <button
              type="button"
              className="ss-copy-code-value"
              onClick={() => void copyCode()}
            >
              {code}
            </button>
            <button type="button" className="ss-otp-paste" onClick={() => void copyCode()}>
              {copied ? "Copied" : "Copy code"}
            </button>
            <Link className="ss-otp-paste ss-copy-code-login" href="/login">
              Open login page
            </Link>
          </div>
        ) : null}

        {error ? <p className="ss-login-error">{error}</p> : null}

        {code ? null : (
          <p className="ss-login-foot">
            <Link href="/login">Back to login</Link>
          </p>
        )}
      </div>
    </div>
  );
}
