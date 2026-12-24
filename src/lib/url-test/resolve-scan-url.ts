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

export async function livePageHasStructuredData(url: string): Promise<boolean | null> {
  try {
    const page = await safeSameHostFetch({
      pageUrl: url,
      method: "GET",
      maxBytes: 400_000,
    });
    if (!page.bodyText) return null;
    return pageHasStructuredData(page.bodyText);
  } catch {
    return null;
  }
}

export function withoutFalseSchemaIssue<T extends { id?: string; title?: string }>(
  issues: T[],
  hasSchema: boolean | null,
) {
  if (hasSchema !== true) return issues;
  return issues.filter((issue) => {
    const title = (issue.title || "").toLowerCase();
    return !(
      issue.id === "no-schema" ||
      title.includes("structured data") ||
      title.includes("json-ld") ||
      title.includes("business details")
    );
  });
}
