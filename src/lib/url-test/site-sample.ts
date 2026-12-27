import {
  CUSTOMER_REPORT_LINKS,
  CUSTOMER_REPORT_PAGES,
} from "@/lib/account/report-cap";
import { safeSameHostFetch, sameSiteHost } from "@/lib/server/safe-origin-fetch";
import type { UrlTestIssue } from "@/lib/url-test/analyze";

const PAGE_LIMIT = CUSTOMER_REPORT_PAGES - 1;
const LINK_LIMIT = CUSTOMER_REPORT_LINKS;
const CONCURRENCY = 6;
const CRAWL_BUDGET_MS = 24_000;

export type CheckedPage = {
  url: string;
  status: number | null;
  title: string | null;
  h1Count: number;
  missingAlt: number;
};

export type SiteSampleResult = {
  pagesChecked: number;
  linksChecked: number;
  sitemapPages: number;
  checkedPages: CheckedPage[];
  issues: UrlTestIssue[];
};

type PageRead = {
  url: string;
  status: number | null;
  title: string | null;
  description: string | null;
  h1Count: number;
  noindex: boolean;
  missingAlt: number;
  imageCount: number;
  links: string[];
};

function decode(value: string) {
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

function titleOf(html: string) {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match?.[1] ? decode(match[1].replace(/<[^>]+>/g, " ")) : null;
}

function metaContent(html: string, name: string) {
  const tag = html.match(
    new RegExp(`<meta[^>]+(?:name|property)=["']${name}["'][^>]*>`, "i"),
  )?.[0];
  if (!tag) return null;
  const content =
    tag.match(/content=["']([^"']*)["']/i)?.[1] ||
    tag.match(/content=([^\s>]+)/i)?.[1];
  return content ? decode(content) : null;
}

function h1Count(html: string) {
  return (html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || []).filter((block) =>
    decode(block.replace(/<[^>]+>/g, " ")),
  ).length;
}

function imageAlts(html: string) {
  const tags = html.match(/<img\b[^>]*>/gi) || [];
  let missing = 0;
  for (const tag of tags) {
    const alt = tag.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    const value = alt ? (alt[1] ?? alt[2] ?? alt[3] ?? "") : null;
    if (value == null || !value.trim()) missing += 1;
  }
  return { total: tags.length, missing };
}

function sameSiteLinks(html: string, pageUrl: string) {
  const host = new URL(pageUrl).hostname;
  const found: string[] = [];
  const seen = new Set<string>();
  for (const href of html.match(/<a\b[^>]*href=["']([^"']+)["']/gi) || []) {
    const raw = href.match(/href=["']([^"']+)["']/i)?.[1];
    if (!raw || raw.startsWith("#") || /^(mailto|tel|javascript):/i.test(raw)) continue;
    try {
      const url = new URL(raw, pageUrl);
      if (url.protocol !== "http:" && url.protocol !== "https:") continue;
      if (!sameSiteHost(url.hostname, host)) continue;
      url.hash = "";
      const key = url.toString();
      if (seen.has(key)) continue;
      seen.add(key);
      found.push(key);
    } catch {
      // Skip a link the page did not write as a usable address.
    }
  }
  return found;
}

function pickSpread(urls: string[], limit: number) {
  if (urls.length <= limit) return urls;
  const picked: string[] = [];
  const step = (urls.length - 1) / (limit - 1);
  for (let i = 0; i < limit; i += 1) {
    const url = urls[Math.round(i * step)];
    if (url && !picked.includes(url)) picked.push(url);
  }
  return picked;
}

function examples(urls: string[]) {
  const shown = urls.slice(0, 4).join(", ");
  return urls.length > 4 ? `${shown}, and ${urls.length - 4} more` : shown;
}

async function mapPool<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>) {
  const out: R[] = [];
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const index = next;
      next += 1;
      out[index] = await fn(items[index]!);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => worker()));
  return out;
}

async function readText(pageUrl: string, targetUrl: string, maxBytes = 220_000) {
  try {
    const page = await safeSameHostFetch({
      pageUrl,
      targetUrl,
      method: "GET",
      maxBytes,
    });
    return page;
  } catch {
    return null;
  }
}

async function sitemapUrls(homeUrl: string) {
  const robots = await readText(homeUrl, new URL("/robots.txt", homeUrl).toString(), 40_000);
  const robotsText = robots?.bodyText || "";
  const listed = [...robotsText.matchAll(/^\s*sitemap:\s*(\S+)/gim)].map((match) => match[1]!);
  const sitemapTargets = listed.length
    ? listed
    : [new URL("/sitemap.xml", homeUrl).toString()];
  const urls: string[] = [];
  let sitemapFound = false;
  for (const target of sitemapTargets.slice(0, 3)) {
    const sitemap = await readText(homeUrl, target, 400_000);
    if (!sitemap || sitemap.status >= 400 || !sitemap.bodyText) continue;
    sitemapFound = true;
    const locs = [...sitemap.bodyText.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map((match) =>
      match[1]!.trim(),
    );
    const nested = locs.filter((loc) => /\.xml($|\?)/i.test(loc));
    const pages = locs.filter((loc) => !/\.xml($|\?)/i.test(loc));
    urls.push(...pages);
    for (const child of nested.slice(0, 2)) {
      const nestedMap = await readText(homeUrl, child, 400_000);
      if (!nestedMap || nestedMap.status >= 400) continue;
      urls.push(
        ...[...nestedMap.bodyText.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)]
          .map((match) => match[1]!.trim())
          .filter((loc) => !/\.xml($|\?)/i.test(loc)),
      );
    }
  }
  const host = new URL(homeUrl).hostname;
  const unique: string[] = [];
  for (const raw of urls) {
    try {
      const url = new URL(raw, homeUrl);
      if (!sameSiteHost(url.hostname, host)) continue;
      const key = url.toString();
      if (!unique.includes(key)) unique.push(key);
    } catch {
      // Skip a sitemap address that is not a URL.
    }
  }
  return {
    robotsFound: Boolean(robots && robots.status < 400 && robotsText.trim()),
    sitemapListed: listed.length > 0,
    sitemapFound,
    urls: unique,
  };
}

function pageFromHtml(
  url: string,
  html: string,
  status: number | null,
  robotsHeader = "",
): PageRead {
  const robots = metaContent(html, "robots") || "";
  const images = imageAlts(html);
  return {
    url,
    status,
    title: titleOf(html),
    description: metaContent(html, "description") || metaContent(html, "og:description"),
    h1Count: h1Count(html),
    noindex: /noindex/i.test(robots) || /noindex/i.test(robotsHeader),
    missingAlt: images.missing,
    imageCount: images.total,
    links: sameSiteLinks(html, url),
  };
}

function checkedPage(page: PageRead): CheckedPage {
  return {
    url: page.url,
    status: page.status,
    title: page.title,
    h1Count: page.h1Count,
    missingAlt: page.missingAlt,
  };
}

async function readPage(homeUrl: string, targetUrl: string): Promise<PageRead> {
  const page = await readText(homeUrl, targetUrl);
  if (!page) {
    return {
      url: targetUrl,
      status: null,
      title: null,
      description: null,
      h1Count: 0,
      noindex: false,
      missingAlt: 0,
      imageCount: 0,
      links: [],
    };
  }
  return pageFromHtml(
    page.finalUrl || targetUrl,
    page.bodyText || "",
    page.status,
    page.headers["x-robots-tag"] || "",
  );
}

export async function crawlSiteSample(
  homeUrl: string,
  homeHtml: string,
): Promise<SiteSampleResult> {
  const issues: UrlTestIssue[] = [];
  const passed: UrlTestIssue[] = [];
  const maps = await sitemapUrls(homeUrl);
  if (!maps.robotsFound) {
    issues.push({
      id: "site-no-robots",
      severity: "medium",
      title: "The site has no robots.txt file",
      detail: "robots.txt tells Google which parts of the site it may crawl.",
    });
  } else {
    passed.push({
      id: "site-robots-ok",
      severity: "pass",
      title: "The site has a robots.txt file",
      detail: "Google can read the crawl rules for this website.",
    });
  }
  if (maps.sitemapFound && maps.urls.length > 0) {
    passed.push({
      id: "site-sitemap-ok",
      severity: "pass",
      title: "The site has a sitemap",
      detail: `The sitemap lists ${maps.urls.length} pages that this check could read.`,
    });
  } else if (!maps.sitemapListed) {
    issues.push({
      id: "site-no-sitemap",
      severity: "medium",
      title: "The site has no readable sitemap",
      detail: "A sitemap lists the pages Google should find.",
    });
  }

  const homeKey = new URL(homeUrl).toString();
  const homeLinks = sameSiteLinks(homeHtml, homeUrl);
  const candidates = (maps.urls.length ? maps.urls : homeLinks).filter(
    (url) => url.replace(/\/+$/, "") !== homeKey.replace(/\/+$/, ""),
  );
  const sample = pickSpread(candidates, PAGE_LIMIT);
  const crawlStarted = Date.now();
  const pages: PageRead[] = [];
  await mapPool(sample, CONCURRENCY, async (url) => {
    if (Date.now() - crawlStarted > CRAWL_BUDGET_MS) return;
    pages.push(await readPage(homeUrl, url));
  });
  const homePage = pageFromHtml(homeUrl, homeHtml, 200);
  const pagesChecked = 1 + pages.length;
  const checkedPages = [checkedPage(homePage), ...pages.map(checkedPage)];

  const brokenPages = pages.filter((page) => page.status == null || page.status >= 400);
  if (brokenPages.length) {
    issues.push({
      id: "site-broken-pages",
      severity: "high",
      title: "Some listed pages do not open",
      detail: `${brokenPages.length} of ${pages.length} checked ${pages.length === 1 ? "page" : "pages"} failed to open: ${examples(brokenPages.map((page) => page.url))}.`,
    });
  }

  const missingTitle = pages.filter((page) => page.status && page.status < 400 && !page.title);
  if (missingTitle.length) {
    issues.push({
      id: "site-missing-title",
      severity: "high",
      title: "Some pages have no title",
      detail: `${missingTitle.length} checked ${missingTitle.length === 1 ? "page has" : "pages have"} no title: ${examples(missingTitle.map((page) => page.url))}.`,
    });
  }

  const missingH1 = pages.filter((page) => page.status && page.status < 400 && page.h1Count === 0);
  if (missingH1.length) {
    issues.push({
      id: "site-missing-h1",
      severity: "medium",
      title: "Some pages have no main heading",
      detail: `${missingH1.length} checked ${missingH1.length === 1 ? "page has" : "pages have"} no main heading: ${examples(missingH1.map((page) => page.url))}.`,
    });
  }

  const multiH1 = pages.filter((page) => page.h1Count > 1);
  if (multiH1.length) {
    issues.push({
      id: "site-multi-h1",
      severity: "medium",
      title: "Some pages have more than one main heading",
      detail: `${multiH1.length} checked ${multiH1.length === 1 ? "page has" : "pages have"} more than one main heading: ${examples(multiH1.map((page) => page.url))}.`,
    });
  }

  const missingDescription = pages.filter(
    (page) => page.status && page.status < 400 && !page.description,
  );
  if (missingDescription.length) {
    issues.push({
      id: "site-missing-description",
      severity: "medium",
      title: "Some pages have no short description",
      detail: `${missingDescription.length} checked ${missingDescription.length === 1 ? "page has" : "pages have"} no short description: ${examples(missingDescription.map((page) => page.url))}.`,
    });
  }

  const longTitles = pages.filter((page) => (page.title?.length || 0) > 65);
  if (longTitles.length) {
    issues.push({
      id: "site-long-title",
      severity: "medium",
      title: "Some page titles are too long",
      detail: `${longTitles.length} checked ${longTitles.length === 1 ? "page has" : "pages have"} a title longer than 65 characters: ${examples(longTitles.map((page) => page.url))}.`,
    });
  }

  const missingAltPages = pages.filter((page) => page.missingAlt > 0);
  const missingAltCount = missingAltPages.reduce((sum, page) => sum + page.missingAlt, 0);
  if (missingAltCount) {
    issues.push({
      id: "site-missing-alt",
      severity: "medium",
      title: "Some pictures on other pages have no description",
      detail: `${missingAltCount} pictures on ${missingAltPages.length} checked pages have no description: ${examples(missingAltPages.map((page) => page.url))}.`,
    });
  }

  const sitemapSet = new Set(maps.urls.map((url) => url.replace(/\/+$/, "")));
  const noindexListed = pages.filter(
    (page) => page.noindex && sitemapSet.has(page.url.replace(/\/+$/, "")),
  );
  if (noindexListed.length) {
    issues.push({
      id: "site-noindex-sitemap",
      severity: "high",
      title: "The sitemap lists pages that ask Google not to show them",
      detail: `${noindexListed.length} checked sitemap ${noindexListed.length === 1 ? "page is" : "pages are"} marked noindex: ${examples(noindexListed.map((page) => page.url))}.`,
    });
  }

  const titles = new Map<string, string[]>();
  for (const page of pages) {
    if (!page.title) continue;
    const list = titles.get(page.title) || [];
    list.push(page.url);
    titles.set(page.title, list);
  }
  const duplicateTitles = [...titles.entries()].filter(([, urls]) => urls.length > 1);
  if (duplicateTitles.length) {
    issues.push({
      id: "site-duplicate-title",
      severity: "medium",
      title: "Some pages share the same title",
      detail: `${duplicateTitles.length} titles are repeated across the checked pages. Example: ${duplicateTitles[0]?.[0]}.`,
    });
  }

  const linkPool: string[] = [];
  for (const link of [...sameSiteLinks(homeHtml, homeUrl), ...pages.flatMap((page) => page.links)]) {
    if (!linkPool.includes(link) && link.replace(/\/+$/, "") !== homeKey.replace(/\/+$/, "")) {
      linkPool.push(link);
    }
    if (linkPool.length >= LINK_LIMIT) break;
  }
  const alreadyRead = new Set(pages.map((page) => page.url.replace(/\/+$/, "")));
  const linksToCheck = linkPool.filter((link) => !alreadyRead.has(link.replace(/\/+$/, "")));
  const linkReads = await mapPool(linksToCheck, CONCURRENCY, async (link) => {
    const page = await readText(homeUrl, link, 20_000);
    return { link, status: page?.status ?? null };
  });
  const brokenLinks = linkReads.filter((row) => row.status == null || row.status >= 400);
  const linksChecked = linkReads.length;
  if (brokenLinks.length) {
    issues.push({
      id: "site-broken-links",
      severity: "high",
      title: "Some internal links are broken",
      detail: `${brokenLinks.length} of ${linksChecked} checked internal links do not open: ${examples(brokenLinks.map((row) => row.link))}.`,
    });
  } else if (linksChecked > 0) {
    passed.push({
      id: "site-links-ok",
      severity: "pass",
      title: "The checked internal links open",
      detail: `${linksChecked} internal links opened without an error.`,
    });
  }

  if (
    pages.length > 0 &&
    !brokenPages.length &&
    !missingTitle.length &&
    !missingH1.length &&
    !multiH1.length &&
    !missingAltCount &&
    !brokenLinks.length
  ) {
    passed.push({
      id: "site-sample-ok",
      severity: "pass",
      title: "The checked pages opened and had the basic details",
      detail: `${pagesChecked} pages were checked, including pages beyond the homepage.`,
    });
  }

  return {
    pagesChecked,
    linksChecked,
    sitemapPages: maps.urls.length,
    checkedPages,
    issues: [...issues, ...passed],
  };
}
