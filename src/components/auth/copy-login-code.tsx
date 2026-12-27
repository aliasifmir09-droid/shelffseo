"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand/brand-logo";

function codeFromHash() {
  const raw = window.location.hash.replace(/^#/, "");
  const match = raw.match(/(\d{6})/);
  return match?.[1] || "";
}

export function CopyLoginCode() {
  const [code, setCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setCode(codeFromHash());
  }, []);

  async function copyCode() {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setError("");
    } catch {
      setError("Select the code, then copy it.");
    }
  }

  return (
    <div className="ss-login-shell">
      <div className="ss-login-grid" aria-hidden />
      <div className="ss-login-hex" aria-hidden />
      <div className="ss-login-radar" aria-hidden>
        <span className="ss-login-radar-ring" />
        <span className="ss-login-radar-ring" />
        <span className="ss-login-radar-ring" />
        <span className="ss-login-radar-ring" />
        <span className="ss-login-radar-sweep" />
        <span className="ss-login-radar-cross" />
        <span className="ss-login-radar-blip" />
        <span className="ss-login-radar-blip" />
        <span className="ss-login-radar-blip" />
      </div>
      <div className="ss-login-orb ss-login-orb-a" aria-hidden />
      <div className="ss-login-orb ss-login-orb-b" aria-hidden />
      <div className="ss-login-orb ss-login-orb-c" aria-hidden />
      <div className="ss-login-scan" aria-hidden />
      <div className="ss-login-card">
        <BrandLogo href="/" size="sm" />
        <p className="ss-login-kicker">Login code</p>
        <h1>{code ? "Copy your code" : "No code on this page"}</h1>
        <p className="ss-login-copy">
          {code
            ? "Tap Copy code, then return to the login page and paste it into the code box."
            : "Open the login email and tap Copy code. The code stays in this page link and is not stored here."}
        </p>

        {code ? (
          <div className="ss-copy-code-panel">
            <p className="ss-copy-code-label">Your login code</p>
            <p className="ss-copy-code-value">{code}</p>
            <button type="button" className="ss-otp-paste" onClick={() => void copyCode()}>
              {copied ? "Copied" : "Copy code"}
            </button>
          </div>
        ) : null}

        {error ? <p className="ss-login-error">{error}</p> : null}
        {copied ? (
          <p className="ss-login-copy">The code is copied. Paste it on the login page.</p>
        ) : null}

        <p className="ss-login-foot">
          <Link href="/login">Back to login</Link>
        </p>
      </div>
    </div>
  );
}
