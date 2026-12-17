import {
  isFictionalOrDemoHost,
  safeSameHostFetch,
} from "@/lib/server/safe-origin-fetch";
import type { LiveEvidenceIssue } from "@/lib/url-test/live-evidence";

export type MiniCrawlPage = {
  url: string;
  status: number | null;
  ok: boolean;
};

export type MiniCrawlReport = {
  mode: "live" | "demo";
  source: "sitemap" | "sample";
  pagesChecked: number;
  pagesOk: number;
  pagesBroken: number;
  pages: MiniCrawlPage[];
  issues: LiveEvidenceIssue[];
  passed: { id: string; title: string; detail: string }[];
};

const MAX_PAGES = 12;

function extractSitemapLocs(xml: string, pageOrigin: string): string[] {
  const locs: string[] = [];
  const re = /<loc>\s*([^<]+)\s*<\/loc>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml))) {
    const raw = m[1].trim();
    try {
      const u = new URL(raw);
      if (u.origin === pageOrigin) locs.push(u.toString());
    } catch {
      /* skip */
    }
    if (locs.length >= MAX_PAGES * 3) break;
  }
  return [...new Set(locs)];
}

export function sampleMiniCrawl(pageUrl: string): MiniCrawlReport {
  let origin = "https://example.com";
  let host = "example.com";
  try {
    const u = new URL(pageUrl);
    origin = u.origin;
    host = u.hostname;
  } catch {
    /* keep */
  }
  const pages: MiniCrawlPage[] = [
    { url: `${origin}/`, status: 200, ok: true },
    { url: `${origin}/about`, status: 200, ok: true },
    { url: `${origin}/services`, status: 200, ok: true },
    { url: `${origin}/contact`, status: 200, ok: true },
    { url: `${origin}/blog/old-post`, status: 404, ok: false },
    { url: `${origin}/offers/expired`, status: 404, ok: false },
  ];
  return {
    mode: "demo",
    source: "sample",
    pagesChecked: pages.length,
    pagesOk: pages.filter((p) => p.ok).length,
    pagesBroken: pages.filter((p) => !p.ok).length,
    pages,
    issues: [
      {
        id: "live_mini_crawl",
        title: `Mini-crawl found 2 broken URLs (sample · ${host})`,
        detail: pages
          .filter((p) => !p.ok)
          .map((p) => p.url)
          .join(" · "),
        rankingImpact:
          "Broken sitemap URLs waste crawl budget and hurt site trust.",
        fix: "Remove stale sitemap entries or restore the pages.",
        severity: "warning",
        status: "warn",
      },
    ],
    passed: [],
  };
}

export async function collectMiniCrawl(input: {
  pageUrl: string;
  sitemapXml?: string | null;
}): Promise<MiniCrawlReport> {
  let parsed: URL;
  try {
    parsed = new URL(input.pageUrl);
  } catch {
    return sampleMiniCrawl(input.pageUrl);
  }

  if (isFictionalOrDemoHost(parsed.hostname)) {
    return sampleMiniCrawl(parsed.toString());
  }

  const xml = input.sitemapXml?.trim();
  if (!xml) {
    return {
      mode: "demo",
      source: "sitemap",
      pagesChecked: 0,
      pagesOk: 0,
      pagesBroken: 0,
      pages: [],
      issues: [
        {
          id: "live_mini_crawl",
          title: "Mini-crawl skipped — no sitemap XML",
          detail: "Publish a sitemap to enable a capped multi-page check.",
          rankingImpact:
            "Without sitemap URLs, we only audit the single submitted page.",
          fix: "Publish /sitemap.xml with real indexable URLs.",
          severity: "notice",
          status: "warn",
        },
      ],
      passed: [],
    };
  }

  const locs = extractSitemapLocs(xml, parsed.origin).slice(0, MAX_PAGES);
  if (!locs.length) {
    return {
      mode: "live",
      source: "sitemap",
      pagesChecked: 0,
      pagesOk: 0,
      pagesBroken: 0,
      pages: [],
      issues: [
        {
          id: "live_mini_crawl",
          title: "Sitemap had no same-host URLs to crawl",
          detail: "Loc entries were missing or pointed off-host.",
          rankingImpact: "Empty or cross-host sitemaps do not help discovery.",
          fix: "List absolute same-host URLs inside <loc> entries.",
          severity: "warning",
          status: "warn",
        },
      ],
      passed: [],
    };
  }

  const pages: MiniCrawlPage[] = [];
  for (const loc of locs) {
    try {
      const head = await safeSameHostFetch({
        pageUrl: parsed.toString(),
        targetUrl: loc,
        method: "HEAD",
      });
      let status = head.status;
      let ok = head.ok && status > 0 && status < 400;
      if (status === 405 || status === 501) {
        const get = await safeSameHostFetch({
          pageUrl: parsed.toString(),
          targetUrl: loc,
          method: "GET",
          maxBytes: 2048,
        });
        status = get.status;
        ok = get.ok && status < 400;
      }
      pages.push({ url: loc, status, ok });
    } catch {
      pages.push({ url: loc, status: null, ok: false });
    }
  }

  const pagesBroken = pages.filter((p) => !p.ok).length;
  const pagesOk = pages.filter((p) => p.ok).length;
  const issues: LiveEvidenceIssue[] = [];
  const passed: MiniCrawlReport["passed"] = [];

  if (pagesBroken) {
    issues.push({
      id: "live_mini_crawl",
      title: `Mini-crawl: ${pagesBroken} broken of ${pages.length} sitemap URLs`,
      detail: pages
        .filter((p) => !p.ok)
        .slice(0, 5)
        .map((p) => `${p.url} (${p.status ?? "fail"})`)
        .join(" · "),
      rankingImpact:
        "Broken sitemap URLs waste crawl budget and frustrate discovery.",
      fix: "Fix 404s or remove them from the sitemap; re-run the free report.",
      severity: pagesBroken >= 3 ? "error" : "warning",
      status: pagesBroken >= 3 ? "fail" : "warn",
    });
  } else {
    passed.push({
      id: "live_mini_crawl_pass",
      title: "Mini-crawl: sitemap URLs OK",
      detail: `${pagesOk}/${pages.length} same-host URLs returned OK (cap ${MAX_PAGES}).`,
    });
  }

  return {
    mode: "live",
    source: "sitemap",
    pagesChecked: pages.length,
    pagesOk,
    pagesBroken,
    pages,
    issues,
    passed,
  };
}
