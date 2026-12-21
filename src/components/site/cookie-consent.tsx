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

  useEffect(() => {
    const root = document.documentElement;
    if (open) root.dataset.cookieOpen = "true";
    else delete root.dataset.cookieOpen;
    return () => {
      delete root.dataset.cookieOpen;
    };
  }, [open]);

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
      className="ss-cookie-consent fixed inset-x-0 bottom-0 z-[80] p-2 pb-[max(8.6rem,calc(env(safe-area-inset-bottom)+8.1rem))] sm:p-2 sm:pb-2"
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-modal="false"
    >
      <div className="mx-auto max-h-[min(36svh,280px)] max-w-3xl overflow-y-auto rounded-lg border border-[var(--ss-border)] bg-white shadow-[0_8px_24px_rgba(11,18,32,0.14)]">
        <div
          className={
            prefsOpen
              ? "space-y-2 px-3 py-2 sm:px-4 sm:py-3"
              : "space-y-2 px-3 py-2 sm:flex sm:items-center sm:gap-4 sm:space-y-0 sm:px-4 sm:py-2.5"
          }
        >
          <div className="min-w-0 sm:flex-1">
          <h2 id="cookie-consent-title" className="sr-only">
            Cookie choices
          </h2>
          <p className="text-xs leading-snug text-[var(--ss-ink-soft)] sm:text-sm">
            Optional cookies stay off until you allow them.{" "}
            <Link href="/cookies" className="font-medium text-[var(--ss-ink)] underline-offset-2 hover:underline">
              Cookie policy
            </Link>
            {" · "}
            <Link href="/privacy" className="font-medium text-[var(--ss-ink)] underline-offset-2 hover:underline">
              Privacy
            </Link>
          </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                acceptAllConsent();
                setOpen(false);
                setPrefsOpen(false);
              }}
              className="min-h-10 rounded-md bg-[var(--ss-blue)] px-3 text-sm font-semibold text-white hover:bg-[var(--ss-blue-dark)]"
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
              className="min-h-10 rounded-md border border-[var(--ss-border)] bg-white px-3 text-sm font-semibold text-[var(--ss-ink)] hover:bg-[var(--ss-muted)]"
            >
              Reject non-essential
            </button>
            {prefsOpen ? (
              <button
                type="button"
                onClick={savePrefs}
                className="min-h-10 rounded-md border border-[var(--ss-navy)] bg-[var(--ss-navy)] px-3 text-sm font-semibold text-white"
              >
                Save preferences
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setPrefsOpen(true)}
                className="min-h-10 rounded-md px-2 text-sm font-semibold text-[var(--ss-ink-soft)] hover:text-[var(--ss-ink)]"
              >
                Manage preferences
              </button>
            )}
            {prefsOpen ? (
              <button
                type="button"
                onClick={() => setPrefsOpen(false)}
                className="min-h-10 rounded-md px-2 text-sm font-semibold text-[var(--ss-ink-soft)] hover:text-[var(--ss-ink)]"
              >
                Back
              </button>
            ) : null}
          </div>

          {prefsOpen ? (
            <div className="w-full space-y-3 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-bg)] p-3">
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
