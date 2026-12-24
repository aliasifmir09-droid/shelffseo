import { safeSameHostFetch } from "@/lib/server/safe-origin-fetch";

/** Follow a same-site redirect so the scan reads the real page, not “Redirecting...”. */
export async function resolveScanUrl(rawUrl: string): Promise<string> {
  try {
    const page = await safeSameHostFetch({
      pageUrl: rawUrl,
      method: "HEAD",
    });
    return page.finalUrl || rawUrl;
  } catch {
    return rawUrl;
  }
}

export function pageHasStructuredData(html: string) {
  return (
    /<script[^>]+type=["']application\/ld\+json["'][^>]*>/i.test(html) ||
    /\sitemscope(\s|>)/i.test(html)
  );
}
