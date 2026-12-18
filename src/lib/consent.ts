export type ConsentState = {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
};

export const CONSENT_COOKIE = "ss_consent";
export const CONSENT_EVENT = "ss:consent-change";

export const defaultConsent: ConsentState = {
  essential: true,
  analytics: false,
  marketing: false,
  updatedAt: "",
};

export function parseConsent(raw: string | null | undefined): ConsentState | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<ConsentState>;
    if (typeof data.analytics !== "boolean" || typeof data.marketing !== "boolean") {
      return null;
    }
    return {
      essential: true,
      analytics: data.analytics,
      marketing: data.marketing,
      updatedAt: data.updatedAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function readConsentCookie(): ConsentState | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${CONSENT_COOKIE}=`));
  if (!match) return null;
  return parseConsent(decodeURIComponent(match.split("=").slice(1).join("=")));
}

export function writeConsentCookie(state: ConsentState) {
  if (typeof document === "undefined") return;
  const value = encodeURIComponent(JSON.stringify(state));
  const maxAge = 60 * 60 * 24 * 365;
  const secure =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : "";
  document.cookie = `${CONSENT_COOKIE}=${value}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: state }));
}

export function acceptAllConsent(): ConsentState {
  const state: ConsentState = {
    essential: true,
    analytics: true,
    marketing: true,
    updatedAt: new Date().toISOString(),
  };
  writeConsentCookie(state);
  return state;
}

export function rejectNonEssentialConsent(): ConsentState {
  const state: ConsentState = {
    essential: true,
    analytics: false,
    marketing: false,
    updatedAt: new Date().toISOString(),
  };
  writeConsentCookie(state);
  return state;
}
