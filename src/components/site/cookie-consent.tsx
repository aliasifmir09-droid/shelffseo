"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CONSENT_EVENT,
  acceptAllConsent,
  defaultConsent,
  readConsentCookie,
  rejectNonEssentialConsent,
  writeConsentCookie,
  type ConsentState,
} from "@/lib/consent";

export function CookieConsent() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [draft, setDraft] = useState<ConsentState>(defaultConsent);

  useEffect(() => {
    const existing = readConsentCookie();
    if (existing) {
      setDraft(existing);
      setOpen(false);
    } else {
      setOpen(true);
    }
    setReady(true);

    function onOpenPrefs() {
      const current = readConsentCookie() || defaultConsent;
      setDraft({ ...current, essential: true });
      setPrefsOpen(true);
      setOpen(true);
    }
    window.addEventListener("ss:open-cookie-prefs", onOpenPrefs);
    return () => window.removeEventListener("ss:open-cookie-prefs", onOpenPrefs);
  }, []);

  useEffect(() => {
    function onChange(e: Event) {
      const detail = (e as CustomEvent<ConsentState>).detail;
      if (detail) setDraft(detail);
    }
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  if (!ready || !open) return null;

  function savePrefs() {
    writeConsentCookie({
      essential: true,
      analytics: draft.analytics,
      marketing: draft.marketing,
      updatedAt: new Date().toISOString(),
    });
    setPrefsOpen(false);
    setOpen(false);
  }

  return (
    <div
      className="ss-cookie-consent fixed inset-x-0 bottom-0 z-[80] p-3 pb-[max(4.75rem,calc(env(safe-area-inset-bottom)+4rem))] sm:p-6 sm:pb-6"
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-modal="false"
    >
      <div className="mx-auto max-h-[min(62svh,520px)] max-w-3xl overflow-y-auto rounded-2xl border border-[var(--ss-border)] bg-white shadow-[0_20px_60px_rgba(11,18,32,0.18)] sm:max-h-[min(85svh,640px)]">
        <div className="border-b border-[var(--ss-border)] bg-[var(--ss-navy)] px-4 py-3 text-white sm:px-6 sm:py-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
            Privacy choices
          </p>
          <h2 id="cookie-consent-title" className="mt-1 text-base font-semibold tracking-tight sm:text-lg">
            We use cookies carefully
          </h2>
        </div>

        <div className="space-y-3 px-4 py-3 sm:space-y-4 sm:px-6 sm:py-5">
          <p className="text-sm leading-relaxed text-[var(--ss-ink-soft)]">
            Essential cookies keep the site working. Optional analytics and marketing stay off until
            you allow them.{" "}
            <Link href="/cookies" className="font-medium text-[var(--ss-ink)] underline-offset-2 hover:underline">
              Cookie policy
            </Link>
            {" · "}
            <Link href="/privacy" className="font-medium text-[var(--ss-ink)] underline-offset-2 hover:underline">
              Privacy
            </Link>
            .
          </p>

          {prefsOpen ? (
            <div className="space-y-3 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-4">
              <label className="flex items-start justify-between gap-4 text-sm">
                <span>
                  <span className="font-semibold text-[var(--ss-ink)]">Essential</span>
                  <span className="mt-1 block text-[var(--ss-ink-soft)]">
                    Security, load balancing, consent memory, and form fraud protection.
                  </span>
                </span>
                <span className="shrink-0 rounded-full bg-[var(--ss-muted)] px-2.5 py-1 text-xs font-semibold">
                  Always on
                </span>
              </label>
              <label className="flex items-start justify-between gap-4 text-sm">
                <span>
                  <span className="font-semibold text-[var(--ss-ink)]">Analytics</span>
                  <span className="mt-1 block text-[var(--ss-ink-soft)]">
                    Aggregate traffic and conversion measurement when connected.
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={draft.analytics}
                  onChange={(e) => setDraft((d) => ({ ...d, analytics: e.target.checked }))}
                  className="mt-1 h-4 w-4 rounded border-[var(--ss-border)]"
                />
              </label>
              <label className="flex items-start justify-between gap-4 text-sm">
                <span>
                  <span className="font-semibold text-[var(--ss-ink)]">Marketing</span>
                  <span className="mt-1 block text-[var(--ss-ink-soft)]">
                    Ad attribution and remarketing tags when advertising is active.
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={draft.marketing}
                  onChange={(e) => setDraft((d) => ({ ...d, marketing: e.target.checked }))}
                  className="mt-1 h-4 w-4 rounded border-[var(--ss-border)]"
                />
              </label>
            </div>
          ) : null}

          <div className="grid gap-2 sm:flex sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={() => {
                acceptAllConsent();
                setOpen(false);
                setPrefsOpen(false);
              }}
              className="h-12 rounded-md bg-[var(--ss-blue)] px-4 text-sm font-semibold text-white hover:bg-[var(--ss-blue-dark)] sm:h-auto sm:py-2.5"
            >
              Accept all
            </button>
            <button
              type="button"
              onClick={() => {
                rejectNonEssentialConsent();
                setOpen(false);
                setPrefsOpen(false);
              }}
              className="h-12 rounded-md border border-[var(--ss-border)] bg-white px-4 text-sm font-semibold text-[var(--ss-ink)] hover:bg-[var(--ss-muted)] sm:h-auto sm:py-2.5"
            >
              Reject non-essential
            </button>
            {prefsOpen ? (
              <button
                type="button"
                onClick={savePrefs}
                className="h-12 rounded-md border border-[var(--ss-navy)] bg-[var(--ss-navy)] px-4 text-sm font-semibold text-white sm:h-auto sm:py-2.5"
              >
                Save preferences
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setPrefsOpen(true)}
                className="h-12 rounded-md px-4 text-sm font-semibold text-[var(--ss-ink-soft)] hover:text-[var(--ss-ink)] sm:h-auto sm:py-2.5"
              >
                Manage preferences
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function openCookiePreferences() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("ss:open-cookie-prefs"));
  }
}
