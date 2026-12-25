export function withWebsiteProtocol(raw: string) {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

/** Return a public http(s) URL, or null when the value is not a real website. */
export function publicWebsiteUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || /\s/.test(trimmed)) return null;
  const next = withWebsiteProtocol(trimmed);
  try {
    const parsed = new URL(next);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    if (parsed.username || parsed.password) return null;
    const host = parsed.hostname.toLowerCase();
    if (!host.includes(".") || host.startsWith(".") || host.endsWith(".")) return null;
    if (host === "localhost" || host.endsWith(".localhost")) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function freeReportPath(rawUrl: string) {
  const url = publicWebsiteUrl(rawUrl);
  if (!url) return "/free-seo-checker";
  return `/free-seo-checker?url=${encodeURIComponent(url)}&scan=1`;
}

export function loginPathForReport(rawUrl: string) {
  return `/login?next=${encodeURIComponent(freeReportPath(rawUrl))}`;
}

export async function startFreeSeoReport(rawUrl: string) {
  const path = freeReportPath(rawUrl);
  try {
    const me = await fetch("/api/auth/me", { cache: "no-store" });
    const data = (await me.json()) as { authenticated?: boolean };
    if (data.authenticated) return path;
  } catch {
    /* send the visitor to login */
  }
  return loginPathForReport(rawUrl);
}
