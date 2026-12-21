export function withWebsiteProtocol(raw: string) {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function freeReportPath(rawUrl: string) {
  const url = withWebsiteProtocol(rawUrl);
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
