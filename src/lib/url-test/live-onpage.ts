import {
  safeSameHostFetch,
} from "@/lib/server/safe-origin-fetch";
import { buildPagePreview } from "@/lib/url-test/page-preview";
import {
  parseContentMetrics,
  parseIndexability,
} from "@/lib/url-test/page-signals";
import type { UrlTestIssue, UrlTestResult } from "@/lib/url-test/analyze";
import { crawlSiteSample } from "@/lib/url-test/site-sample";

/** Bump when the site check adds a signal saved reports must pick up. */
export const PAGE_CHECK_VERSION = 8;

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

function pageAddress(raw: string): string | null {
  try {
    const url = new URL(raw);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    return `${url.protocol}//${url.hostname.toLowerCase()}${path}`;
  } catch {
    return null;
  }
}

function picturesWithoutDescription(html: string): { total: number; missing: number } {
  const tags = html.match(/<img\b[^>]*>/gi) || [];
  let missing = 0;
  for (const tag of tags) {
    const alt = tag.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    const value = alt ? (alt[1] ?? alt[2] ?? alt[3] ?? "") : null;
    if (value == null || !value.trim()) missing += 1;
  }
  return { total: tags.length, missing };
}

function isHomepagePath(raw: string): boolean {
  try {
    const path = new URL(raw).pathname.replace(/\/+$/, "") || "/";
    return path === "/";
  } catch {
    return false;
  }
}

async function homepageAlsoOpensAtIndex(finalUrl: string, title: string | null): Promise<boolean | null> {
  if (!isHomepagePath(finalUrl)) return null;
  try {
    const target = new URL("/index.html", finalUrl).toString();
    const extra = await safeSameHostFetch({
      pageUrl: finalUrl,
      targetUrl: target,
      method: "GET",
      maxBytes: 80_000,
    });
    if (extra.status !== 200 || !extra.bodyText) return false;
    const extraFinal = extra.finalUrl || target;
    if (isHomepagePath(extraFinal)) return false;
    const extraTitle =
      firstMatch(extra.bodyText, /<title[^>]*>([\s\S]*?)<\/title>/i) ||
      metaContent(extra.bodyText, "og:title");
    if (title && extraTitle && extraTitle === title) return true;
    return /\/index\.html$/i.test(new URL(extraFinal).pathname);
  } catch {
    return null;
  }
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
  const checkedUrl = page.finalUrl || url;
  const pictures = picturesWithoutDescription(html);
  const duplicateHome = await homepageAlsoOpensAtIndex(checkedUrl, title);

  const issues: UrlTestIssue[] = [];
  const passed: UrlTestIssue[] = [];

  if (page.status >= 400) {
    issues.push({
      id: "http-status",
      severity: "critical",
      title: "Page returned an error status",
      detail: `Live response status is ${page.status}.`,
    });
  } else {
    passed.push({
      id: "http-ok",
      severity: "pass",
      title: "The homepage opened normally",
      detail: "Visitors and Google can load this page.",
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
  } else {
    passed.push({
      id: "title-ok",
      severity: "pass",
      title: "The homepage title fits",
      detail: "Google can use this title as the headline in search results.",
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
  } else {
    passed.push({
      id: "description-ok",
      severity: "pass",
      title: "The homepage short description fits",
      detail: "Google can show this description under the page title.",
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
  } else {
    passed.push({
      id: "h1-ok",
      severity: "pass",
      title: "The homepage has one main heading",
      detail: "The main heading tells visitors and Google what the page is about.",
    });
  }
  if (indexability.noindex) {
    issues.push({
      id: "noindex",
      severity: "critical",
      title: "Page is marked noindex",
      detail: `Robots meta is “${indexability.robotsMeta}”.`,
    });
  } else {
    passed.push({
      id: "index-ok",
      severity: "pass",
      title: "Google is allowed to show the homepage",
      detail: "The page does not ask Google to leave it out of search results.",
    });
  }
  if (!indexability.canonical) {
    issues.push({
      id: "no-canonical",
      severity: "medium",
      title: "No canonical URL",
      detail: "The fetched HTML has no canonical link.",
    });
  } else {
    const checkedAddress = pageAddress(checkedUrl);
    const canonicalAddress = pageAddress(indexability.canonical);
    if (checkedAddress && canonicalAddress && checkedAddress !== canonicalAddress) {
      issues.push({
        id: "canonical-mismatch",
        severity: "high",
        title: "Google is pointed at a different homepage address",
        detail: `This page is ${checkedAddress}, but the main address on the page is ${canonicalAddress}.`,
      });
    } else {
      passed.push({
        id: "canonical-ok",
        severity: "pass",
        title: "The page names its main address",
        detail: "The canonical address matches the page that opened.",
      });
    }
  }
  if (!hasJsonLd && !hasMicrodata) {
    issues.push({
      id: "no-schema",
      severity: "high",
      title: "No structured data detected",
      detail: "The fetched HTML has no JSON-LD or microdata.",
    });
  } else {
    passed.push({
      id: "schema-ok",
      severity: "pass",
      title: "Google can read the business details",
      detail: "The page includes the hidden business details Google uses for richer results.",
    });
  }
  if (content.thinContent) {
    issues.push({
      id: "thin-content",
      severity: "medium",
      title: "Thin visible copy",
      detail: `The page has about ${content.wordCount} visible words.`,
    });
  } else {
    passed.push({
      id: "content-ok",
      severity: "pass",
      title: "The page has enough text",
      detail: "Visitors and Google have enough words to understand the page.",
    });
  }
  if (pictures.total > 0 && pictures.missing > 0) {
    issues.push({
      id: "missing-alt",
      severity: "medium",
      title: "Some pictures have no description",
      detail: `${pictures.missing} of ${pictures.total} pictures have no description. Screen readers and Google use that description.`,
    });
  } else if (pictures.total > 0) {
    passed.push({
      id: "images-ok",
      severity: "pass",
      title: "Pictures have descriptions",
      detail: "Each picture on this page has a description.",
    });
  }
  if (duplicateHome === true) {
    issues.push({
      id: "duplicate-home",
      severity: "medium",
      title: "The homepage also opens at a second address",
      detail: `${new URL("/index.html", checkedUrl).toString()} also opens and shows the homepage.`,
    });
  } else if (duplicateHome === false) {
    passed.push({
      id: "home-address-ok",
      severity: "pass",
      title: "The homepage opens at one address",
      detail: "The second homepage address does not open as its own page.",
    });
  }

  const siteSample = await crawlSiteSample(checkedUrl, html).catch(() => null);
  if (siteSample) {
    for (const issue of siteSample.issues) {
      if (issue.severity === "pass") passed.push(issue);
      else issues.push(issue);
    }
  }

  issues.push(...passed);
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
    summary: siteSample
      ? `${siteSample.pagesChecked} pages and ${siteSample.linksChecked} internal links were read on ${parsed.hostname}. Titles, headings, pictures, sitemap, and broken links came from the live site.`
      : `Live on-page crawl of ${parsed.hostname}. Title, headings, canonical, pictures, indexability, and schema were read from the page response.`,
    issues,
    nextSteps: [
      "Fix the serious page problems first, then the smaller ones.",
      "Ask ShelfSEO to make the fixes if you want them done for you.",
      "Log in to reopen this report. One email covers one website and 4 free checks in 30 days.",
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
    pagesChecked: siteSample?.pagesChecked,
    linksChecked: siteSample?.linksChecked,
    sitemapPages: siteSample?.sitemapPages,
    checkedPages: siteSample?.checkedPages,
  };
}
