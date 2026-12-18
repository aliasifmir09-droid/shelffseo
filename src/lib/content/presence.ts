/**
 * Public presence links for schema + footer.
 * Paste live URLs when GBP / social go live — empty strings show as “soon”.
 */
export const presence = {
  googleBusinessProfile: "",
  linkedin: "",
  instagram: "",
  facebook: "",
  youtube: "",
  x: "",
} as const;

export type PresenceKey = keyof typeof presence;

const LABELS: Record<PresenceKey, string> = {
  googleBusinessProfile: "Google Business Profile",
  linkedin: "LinkedIn",
  instagram: "Instagram",
  facebook: "Facebook",
  youtube: "YouTube",
  x: "X",
};

export type PresenceLink = {
  id: PresenceKey;
  label: string;
  /** Absolute profile URL when live; null while launching. */
  href: string | null;
};

/** All channels — live href or null for “soon” in UI. */
export const presenceLinks: PresenceLink[] = (Object.keys(presence) as PresenceKey[]).map(
  (id) => {
    const raw = presence[id]?.trim() ?? "";
    return {
      id,
      label: LABELS[id],
      href: raw ? raw : null,
    };
  },
);

/** Absolute profile URLs only — used in Organization / LocalBusiness sameAs. */
export function presenceSameAs(): string[] {
  return presenceLinks.filter((link) => Boolean(link.href)).map((link) => link.href as string);
}

export const presenceLaunchNote =
  presenceSameAs().length === 0
    ? "Google Business Profile and social profiles launching soon — run a free SEO report or request a call-back meanwhile."
    : "Find ShelfSEO on Google and social — then run a free SEO report or call for a Fix Sprint.";
