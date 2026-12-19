import {
  safeSameHostFetch,
} from "@/lib/server/safe-origin-fetch";
import { buildPagePreview } from "@/lib/url-test/page-preview";
import {
  parseContentMetrics,
  parseIndexability,
} from "@/lib/url-test/page-signals";
import type { UrlTestIssue, UrlTestResult } from "@/lib/url-test/analyze";

function decodeEntities(value: string): string {
  return value
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(value: string): string {
  return decodeEntities(value.replace(/<[^>]+>/g, " "));
}

function firstMatch(html: string, pattern: RegExp): string | null {
  const match = html.match(pattern);
  return match?.[1] ? decodeEntities(match[1]) : null;
}

function metaContent(html: string, name: string): string | null {
  const re = new RegExp(
    `<meta[^>]+(?:name|property)=["']${name}["'][^>]*>`,
    "i",
  );
  const tag = html.match(re)?.[0];
  if (!tag) return null;
  return (
    firstMatch(tag, /content=["']([^"']*)["']/i) ||
    firstMatch(tag, /content=([^\s>]+)/i)
  );
}

function headings(html: string, tag: "h1" | "h2"): string[] {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "gi");
  const out: string[] = [];
  let match: RegExpExecArray | null;
  while ((match = re.exec(html))) {
    const text = stripTags(match[1] || "");
    if (text) out.push(text);
    if (out.length >= 12) break;
  }
  return out;
}

function scoreFromIssues(issues: UrlTestIssue[]): number {
  let score = 100;
  for (const issue of issues) {
    if (issue.severity === "critical") score -= 18;
    else if (issue.severity === "high") score -= 10;
    else if (issue.severity === "medium") score -= 5;
  }
  return Math.max(5, Math.min(100, score));
}

function failedCrawl(url: string, hostname: string, detail: string): UrlTestResult {
  return {
    url,
    hostname,
    source: "live-crawl",
    score: 0,
    mode: "live",
    summary: `Live crawl could not read ${hostname}. No sample score was generated.`,
    issues: [
      {
        id: "crawl-failed",
        severity: "critical",
        title: "Page could not be fetched",
        detail,
      },
    ],
    nextSteps: [
      "Confirm the URL is public over HTTPS and not blocked by a firewall.",
      "Call ShelfSEO if you want the page checked manually.",
    ],
    estimatedCostCents: 0,
  };
}

/** Fetch the submitted public URL and score only signals found in that response. */
export async function analyzeUrlLive(rawUrl: string): Promise<UrlTestResult> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
    if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("bad protocol");
  } catch {
    return failedCrawl(rawUrl, "", "Use a full public URL such as https://example.com/.");
  }

  const url = parsed.toString();
  let page;
  try {
    page = await safeSameHostFetch({
      pageUrl: url,
      method: "GET",
      maxBytes: 400_000,
    });
  } catch (error) {
    const detail =
      error instanceof Error ? error.message : "The page request failed.";
    return failedCrawl(url, parsed.hostname, detail);
  }

  if (!page.bodyText) {
    return failedCrawl(
      url,
      parsed.hostname,
      `The server responded with status ${page.status} and no HTML to inspect.`,
    );
  }

  const html = page.bodyText;
  const title =
    firstMatch(html, /<title[^>]*>([\s\S]*?)<\/title>/i) || metaContent(html, "og:title");
  const description =
    metaContent(html, "description") || metaContent(html, "og:description");
  const h1 = headings(html, "h1");
  const indexability = parseIndexability(html, page.finalUrl || url);
  const content = parseContentMetrics(html);
  const hasJsonLd = /<script[^>]+type=["']application\/ld\+json["'][^>]*>/i.test(html);
  const hasMicrodata = /\sitemscope(\s|>)/i.test(html);

  const issues: UrlTestIssue[] = [];

  if (page.status >= 400) {
    issues.push({
      id: "http-status",
      severity: "critical",
      title: "Page returned an error status",
      detail: `Live response status is ${page.status}.`,
    });
  }
  if (!title) {
    issues.push({
      id: "no-title",
      severity: "critical",
      title: "Missing title tag",
      detail: "The fetched HTML has no title tag.",
    });
  } else if (title.length < 30 || title.length > 65) {
    issues.push({
      id: "title-length",
      severity: "medium",
      title: "Title length is outside 30–65 characters",
      detail: `Live title is ${title.length} characters: “${title}”.`,
    });
  }
  if (!description) {
    issues.push({
      id: "no-description",
      severity: "high",
      title: "Missing meta description",
      detail: "The fetched HTML has no meta description.",
    });
  } else if (description.length < 70 || description.length > 165) {
    issues.push({
      id: "description-length",
      severity: "medium",
      title: "Meta description length is outside 70–165 characters",
      detail: `Live description is ${description.length} characters.`,
    });
  }
  if (h1.length === 0) {
    issues.push({
      id: "no-h1",
      severity: "high",
      title: "Missing H1",
      detail: "The fetched HTML has no H1 heading.",
    });
  } else if (h1.length > 1) {
    issues.push({
      id: "dup-h1",
      severity: "medium",
      title: "More than one H1",
      detail: `The page has ${h1.length} H1 headings. The first is “${h1[0]}”.`,
    });
  }
  if (indexability.noindex) {
    issues.push({
      id: "noindex",
      severity: "critical",
      title: "Page is marked noindex",
      detail: `Robots meta is “${indexability.robotsMeta}”.`,
    });
  }
  if (!indexability.canonical) {
    issues.push({
      id: "no-canonical",
      severity: "medium",
      title: "No canonical URL",
      detail: "The fetched HTML has no canonical link.",
    });
  }
  if (!hasJsonLd && !hasMicrodata) {
    issues.push({
      id: "no-schema",
      severity: "high",
      title: "No structured data detected",
      detail: "The fetched HTML has no JSON-LD or microdata.",
    });
  }
  if (content.thinContent) {
    issues.push({
      id: "thin-content",
      severity: "medium",
      title: "Thin visible copy",
      detail: `The page has about ${content.wordCount} visible words.`,
    });
  }

  if (!issues.length) {
    issues.push({
      id: "live-ok",
      severity: "pass",
      title: "Core on-page checks passed",
      detail: `Title: ${title}. Canonical: ${indexability.canonical}.`,
    });
  }

  return {
    url,
    hostname: parsed.hostname,
    source: "live-crawl",
    score: scoreFromIssues(issues),
    mode: "live",
    summary: `Live on-page crawl of ${parsed.hostname}. Title, headings, canonical, indexability, and schema were read from the page response.`,
    issues,
    nextSteps: [
      "Fix critical and high issues first: status, indexability, title, H1, and schema.",
      "Ask ShelfSEO to implement the fixes if you want them done for you.",
      "Log in to reopen this report. Each email gets one free report for one website.",
    ],
    estimatedCostCents: 0,
    pagePreview: buildPagePreview({
      url,
      title,
      description,
      canonical: indexability.canonical,
      ogTitle: metaContent(html, "og:title"),
      ogDescription: metaContent(html, "og:description"),
      ogImage: metaContent(html, "og:image"),
      twitterCard: metaContent(html, "twitter:card"),
      source: "live",
    }),
  };
}
