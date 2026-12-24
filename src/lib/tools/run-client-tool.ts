import { getTool, type ShelfSeoTool } from "@/lib/tools/catalog";
import type { ToolPayload } from "@/lib/tools/sample-data";
import { normalizeWebsite } from "@/lib/tools/subscription";
import { hasDataForSeoSecrets, postDataForSeo } from "@/lib/server/dataforseo";
import { safeOriginPathFetch, safeSameHostFetch } from "@/lib/server/safe-origin-fetch";
import { analyzeUrlLive } from "@/lib/url-test/live-onpage";

type OrganicMetrics = {
  count?: number;
  etv?: number;
  pos_1?: number;
  pos_2_3?: number;
  pos_4_10?: number;
};

type DomainOverviewResult = {
  items?: Array<{ metrics?: { organic?: OrganicMetrics; paid?: { count?: number } } }>;
};

type RankedKeywordItem = {
  keyword_data?: {
    keyword?: string;
    keyword_info?: { search_volume?: number };
  };
  ranked_serp_element?: {
    serp_item?: { rank_group?: number; url?: string };
  };
};

type RankedKeywordsResult = {
  items?: RankedKeywordItem[];
};

type RelevantPagesResult = {
  items?: Array<{
    page_address?: string;
    metrics?: { organic?: { count?: number; etv?: number } };
  }>;
};

type CompetitorsResult = {
  items?: Array<{
    domain?: string;
    avg_position?: number;
    intersections?: number;
    full_domain_metrics?: { organic?: { count?: number; etv?: number } };
  }>;
};

type KeywordIdeaItem = {
  keyword?: string;
  keyword_info?: { search_volume?: number };
};

type KeywordListResult = {
  items?: KeywordIdeaItem[];
};

type BacklinksSummary = {
  rank?: number;
  backlinks?: number;
  referring_domains?: number;
};

type BacklinksResult = {
  items?: Array<{
    domain_from?: string;
    url_from?: string;
    anchor?: string;
    rank?: number;
  }>;
};

type MapsResult = {
  items?: Array<{
    type?: string;
    title?: string;
    address?: string;
    url?: string;
    rating?: { value?: number };
  }>;
};

type SerpResult = {
  items?: Array<{
    type?: string;
    rank_group?: number;
    title?: string;
    url?: string;
  }>;
};

type ToolDataKind =
  | "page"
  | "robots"
  | "sitemap"
  | "redirect"
  | "rank"
  | "history"
  | "pages"
  | "competitors"
  | "keywords"
  | "serp"
  | "links"
  | "local";

function formatNumber(value: number | undefined) {
  if (typeof value !== "number" || Number.isNaN(value)) return "—";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
}

function brandFromHost(hostname: string) {
  return hostname.replace(/^www\./, "").split(".")[0] || hostname;
}

function keywordFromTitle(title: string | null | undefined, hostname: string) {
  const brand = brandFromHost(hostname);
  const words = (title || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 3 && word !== brand);
  return [brand, ...words].slice(0, 3).join(" ").slice(0, 80) || brand;
}

export function toolDataKind(tool: ShelfSeoTool): ToolDataKind {
  if (tool.slug === "historical-rankings") return "history";
  if (tool.slug === "robots-checker") return "robots";
  if (tool.slug === "sitemap-audit" || tool.slug === "index-coverage") return "sitemap";
  if (tool.slug === "redirect-checker") return "redirect";
  if (tool.category === "onpage") return "page";
  if (tool.category === "local") return "local";
  if (tool.category === "links") return "links";
  if (tool.dataforseo.some((endpoint) => endpoint.includes("competitors_domain"))) {
    return "competitors";
  }
  if (
    tool.dataforseo.some((endpoint) => endpoint.includes("relevant_pages")) &&
    !tool.dataforseo.some((endpoint) => endpoint.includes("ranked_keywords"))
  ) {
    return "pages";
  }
  if (
    tool.category === "keywords" ||
    tool.category === "content" ||
    tool.category === "ads" ||
    tool.dataforseo.some(
      (endpoint) =>
        endpoint.includes("keyword_ideas") ||
        endpoint.includes("keyword_suggestions") ||
        endpoint.includes("search_volume"),
    )
  ) {
    return "keywords";
  }
  if (
    tool.category === "geo" ||
    tool.dataforseo.some((endpoint) => endpoint.includes("serp/google/organic"))
  ) {
    return "serp";
  }
  if (
    tool.category === "competitive" ||
    tool.category === "tracking" ||
    tool.category === "traffic" ||
    tool.dataforseo.some(
      (endpoint) =>
        endpoint.includes("ranked_keywords") || endpoint.includes("domain_rank"),
    )
  ) {
    return "rank";
  }
  return "page";
}

export function toolCacheIsFresh(
  saved: ToolPayload | null,
  host: string,
  tool: ShelfSeoTool,
) {
  if (!saved) return false;
  const subtitle = saved.subtitle.toLowerCase();
  if (!subtitle.includes(host.toLowerCase())) return false;
  if (subtitle.startsWith("live result for")) return false;
  const kind = toolDataKind(tool);
  if (kind === "page" || kind === "robots" || kind === "sitemap" || kind === "redirect") {
    return (
      saved.source === "live-crawl" &&
      subtitle.startsWith("live page check for") &&
      subtitle.includes(tool.name.toLowerCase())
    );
  }
  return subtitle.startsWith("results for");
}

function crawlPayload(
  slug: string,
  website: string,
  crawl: Awaited<ReturnType<typeof analyzeUrlLive>>,
): ToolPayload {
  const tool = getTool(slug);
  const failed = crawl.issues.some((issue) => issue.id === "crawl-failed");
  const label = tool?.name || slug;
  return {
    slug,
    source: "live-crawl",
    title: label,
    subtitle: `Live page check for ${crawl.hostname || website}. ${label}.`,
    metrics: [
      { label: "Page score", value: String(crawl.score), hint: "From the live page" },
      { label: "Issues", value: String(crawl.issues.filter((issue) => issue.severity !== "pass").length) },
      { label: "Title", value: crawl.pagePreview?.title || "Not found", hint: crawl.hostname || website },
      { label: "Canonical", value: crawl.pagePreview?.canonical || "Not found" },
    ],
    table: {
      columns: ["Check", "Severity", "What the page showed"],
      rows: crawl.issues.slice(0, 12).map((issue) => [issue.title, issue.severity, issue.detail]),
    },
    insights: [
      crawl.summary,
      failed
        ? "The page could not be read. Check that the website is public."
        : `${label} read the live page for ${crawl.hostname || website}.`,
    ],
    codeHook: tool?.codeHook || "",
    estimatedCostCents: 0,
  };
}

function lookupPayload(
  base: ToolPayload,
  host: string,
  input: {
    metrics: ToolPayload["metrics"];
    columns: string[];
    rows: (string | number)[][];
    insights: string[];
    cost: number;
    ok: boolean;
    message: string;
  },
): ToolPayload {
  const rows = input.rows.length
    ? input.rows
    : [["No rows", "—", input.message]];
  return {
    ...base,
    source: input.cost > 0 || input.ok ? "dataforseo" : base.source,
    subtitle: input.ok
      ? `Results for ${host}`
      : `Live lookup for ${host}. ${input.message}`,
    metrics: input.metrics,
    table: { columns: input.columns, rows },
    insights: input.insights,
    estimatedCostCents: Math.round(input.cost * 100),
  };
}

async function readDiscovery(website: string, path: "/robots.txt" | "/sitemap.xml") {
  try {
    const file = await safeOriginPathFetch({ pageUrl: website, path });
    return {
      status: file.status,
      text: file.bodyText || "",
      finalUrl: file.finalUrl,
      error: "",
    };
  } catch (error) {
    return {
      status: 0,
      text: "",
      finalUrl: "",
      error: error instanceof Error ? error.message : "The file could not be read.",
    };
  }
}

export async function runClientTool(
  slug: string,
  website: string,
): Promise<ToolPayload | null> {
  const tool = getTool(slug);
  if (!tool) return null;
  const normalized = normalizeWebsite(website);
  if (!normalized) return null;

  const crawl = await analyzeUrlLive(normalized);
  const base = crawlPayload(slug, normalized, crawl);
  const host = (crawl.hostname || new URL(normalized).hostname).replace(/^www\./, "");
  const kind = toolDataKind(tool);
  const keyword = keywordFromTitle(crawl.pagePreview?.title, host);
  const brand = brandFromHost(host);

  if (kind === "robots") {
    const robots = await readDiscovery(normalized, "/robots.txt");
    const allLines = robots.text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    const lines = allLines.slice(0, 12);
    return {
      ...base,
      subtitle: `Live page check for ${host}. ${tool.name}.`,
      metrics: [
        { label: "Robots status", value: robots.status ? String(robots.status) : "Unread" },
        { label: "Rules", value: String(allLines.length) },
        { label: "Sitemap line", value: /sitemap:/i.test(robots.text) ? "Found" : "Not found" },
        { label: "Host", value: host },
      ],
      table: {
        columns: ["Line", "What robots.txt showed", "Source"],
        rows: lines.length
          ? lines.map((line, index) => [String(index + 1), line, robots.finalUrl || "/robots.txt"])
          : [["—", robots.error || "robots.txt returned no rules.", robots.finalUrl || "/robots.txt"]],
      },
      insights: [
        robots.error || `robots.txt for ${host} returned status ${robots.status}.`,
        "These rows are the live robots file, not the homepage score card.",
      ],
    };
  }

  if (kind === "sitemap") {
    const sitemap = await readDiscovery(normalized, "/sitemap.xml");
    const allLocs = [...sitemap.text.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)]
      .map((match) => match[1]?.trim())
      .filter(Boolean);
    const locs = allLocs.slice(0, 12);
    return {
      ...base,
      subtitle: `Live page check for ${host}. ${tool.name}.`,
      metrics: [
        { label: "Sitemap status", value: sitemap.status ? String(sitemap.status) : "Unread" },
        { label: "URLs listed", value: String(allLocs.length) },
        { label: "Homepage score", value: String(crawl.score) },
        { label: "Host", value: host },
      ],
      table: {
        columns: ["URL in sitemap", "Status", "Source"],
        rows: locs.length
          ? locs.map((loc) => [loc, String(sitemap.status), sitemap.finalUrl || "/sitemap.xml"])
          : [["—", sitemap.error || "No loc entries were found in sitemap.xml.", sitemap.finalUrl || "/sitemap.xml"]],
      },
      insights: [
        sitemap.error || `${tool.name} read the live sitemap for ${host}.`,
        "The homepage score is only a side check. The rows are sitemap URLs.",
      ],
    };
  }

  if (kind === "redirect") {
    let finalUrl = crawl.url;
    let status = "Unread";
    try {
      const page = await safeSameHostFetch({ pageUrl: normalized, method: "GET", maxBytes: 20_000 });
      finalUrl = page.finalUrl || normalized;
      status = String(page.status);
    } catch (error) {
      status = error instanceof Error ? error.message : "Unread";
    }
    const redirected = finalUrl.replace(/\/$/, "") !== normalized.replace(/\/$/, "");
    return {
      ...base,
      subtitle: `Live page check for ${host}. ${tool.name}.`,
      metrics: [
        { label: "Final status", value: status },
        { label: "Redirected", value: redirected ? "Yes" : "No" },
        { label: "Requested", value: normalized },
        { label: "Final URL", value: finalUrl },
      ],
      table: {
        columns: ["Step", "URL", "Result"],
        rows: [
          ["Requested", normalized, "Opened"],
          ["Final", finalUrl, redirected ? "Redirected on the same site" : "No redirect"],
        ],
      },
      insights: [
        redirected
          ? `${normalized} ends at ${finalUrl}.`
          : `${normalized} did not redirect.`,
      ],
    };
  }

  if (kind === "page") return base;
  if (!hasDataForSeoSecrets()) {
    return {
      ...base,
      subtitle: `Live lookup for ${host}. The ranking API is not connected on this server.`,
      insights: [
        `${tool.name} needs the ranking API for ${host}.`,
        "The homepage crawl is shown only until that lookup can run.",
      ],
    };
  }

  try {
    if (kind === "history") {
      const history = await postDataForSeo<{
        items?: Array<{
          year?: number;
          month?: number;
          metrics?: { organic?: { count?: number; etv?: number; pos_1?: number } };
        }>;
      }>("dataforseo_labs/google/historical_rank_overview/live", {
        target: host,
        location_code: 2840,
        language_code: "en",
      });
      const rows = (history.result?.items || []).map((item) => [
        item.year && item.month
          ? `${item.year}-${String(item.month).padStart(2, "0")}`
          : "—",
        item.metrics?.organic?.count ?? "—",
        formatNumber(item.metrics?.organic?.etv),
        item.metrics?.organic?.pos_1 ?? "—",
      ]);
      const message =
        history.statusMessage ||
        "DataForSEO did not return historical rankings for this domain.";
      const latest = rows[rows.length - 1];
      return lookupPayload(base, host, {
        metrics: [
          { label: "Months returned", value: String(rows.length) },
          { label: "Latest keywords", value: String(latest?.[1] ?? "—") },
          { label: "Latest traffic", value: String(latest?.[2] ?? "—") },
          { label: "Host", value: host },
        ],
        columns: ["Month", "Organic keywords", "Est. traffic", "Position 1"],
        rows,
        insights: [
          `${tool.name} used historical ranking data for ${host}.`,
          rows.length ? `Showing ${rows.length} months.` : message,
        ],
        cost: history.costUsd,
        ok: rows.length > 0,
        message,
      });
    }

    if (kind === "rank") {
      const overview = await postDataForSeo<DomainOverviewResult>(
        "dataforseo_labs/google/domain_rank_overview/live",
        { target: host, location_code: 2840, language_code: "en" },
      );
      const ranked = await postDataForSeo<RankedKeywordsResult>(
        "dataforseo_labs/google/ranked_keywords/live",
        {
          target: host,
          location_code: 2840,
          language_code: "en",
          limit: 10,
          order_by: ["keyword_data.keyword_info.search_volume,desc"],
        },
      );
      const organic = overview.result?.items?.[0]?.metrics?.organic;
      const rows = (ranked.result?.items || []).map((item) => [
        item.keyword_data?.keyword || "—",
        item.ranked_serp_element?.serp_item?.rank_group ?? "—",
        item.keyword_data?.keyword_info?.search_volume ?? "—",
        item.ranked_serp_element?.serp_item?.url || "—",
      ]);
      const message =
        ranked.statusMessage ||
        overview.statusMessage ||
        "DataForSEO did not return ranking keywords for this domain.";
      return lookupPayload(base, host, {
        metrics: [
          { label: "Organic keywords", value: formatNumber(organic?.count) },
          { label: "Est. organic traffic", value: formatNumber(organic?.etv) },
          {
            label: "Top 10 keywords",
            value: formatNumber(
              (organic?.pos_1 || 0) + (organic?.pos_2_3 || 0) + (organic?.pos_4_10 || 0),
            ),
          },
          { label: "Rows returned", value: String(rows.length) },
        ],
        columns: ["Keyword", "Position", "Search volume", "Ranking URL"],
        rows,
        insights: [
          `${tool.name} used ranking data for ${host}.`,
          rows.length ? `Showing ${rows.length} keywords this domain ranks for.` : message,
        ],
        cost: overview.costUsd + ranked.costUsd,
        ok: rows.length > 0 || Boolean(organic),
        message,
      });
    }

    if (kind === "pages") {
      const pages = await postDataForSeo<RelevantPagesResult>(
        "dataforseo_labs/google/relevant_pages/live",
        { target: host, location_code: 2840, language_code: "en", limit: 10 },
      );
      const rows = (pages.result?.items || []).map((item) => [
        item.page_address || "—",
        item.metrics?.organic?.count ?? "—",
        formatNumber(item.metrics?.organic?.etv),
      ]);
      const message = pages.statusMessage || "DataForSEO did not return ranking pages.";
      return lookupPayload(base, host, {
        metrics: [
          { label: "Pages returned", value: String(rows.length) },
          { label: "Top page keywords", value: String(rows[0]?.[1] ?? "—") },
          { label: "Host", value: host },
          { label: "Lookup", value: rows.length ? "Live" : "No rows" },
        ],
        columns: ["Page", "Organic keywords", "Est. traffic"],
        rows,
        insights: [
          `${tool.name} listed pages on ${host} that rank in Google.`,
          rows.length ? `Showing ${rows.length} ranking pages.` : message,
        ],
        cost: pages.costUsd,
        ok: rows.length > 0,
        message,
      });
    }

    if (kind === "competitors") {
      const rivals = await postDataForSeo<CompetitorsResult>(
        "dataforseo_labs/google/competitors_domain/live",
        {
          target: host,
          location_code: 2840,
          language_code: "en",
          limit: 8,
          exclude_top_domains: true,
        },
      );
      const rows = (rivals.result?.items || [])
        .filter((item) => item.domain && item.domain !== host)
        .slice(0, 8)
        .map((item) => [
          item.domain || "—",
          item.intersections ?? "—",
          item.avg_position ?? "—",
          formatNumber(item.full_domain_metrics?.organic?.etv),
        ]);
      const message = rivals.statusMessage || "DataForSEO did not return competitor domains.";
      return lookupPayload(base, host, {
        metrics: [
          { label: "Competitors", value: String(rows.length) },
          { label: "Closest overlap", value: String(rows[0]?.[1] ?? "—") },
          { label: "Host", value: host },
          { label: "Lookup", value: rows.length ? "Live" : "No rows" },
        ],
        columns: ["Competitor", "Shared keywords", "Avg position", "Est. traffic"],
        rows,
        insights: [
          `${tool.name} compared ${host} with domains that rank for the same searches.`,
          rows.length ? `Showing ${rows.length} competing domains.` : message,
        ],
        cost: rivals.costUsd,
        ok: rows.length > 0,
        message,
      });
    }

    if (kind === "keywords") {
      const ideas = await postDataForSeo<KeywordListResult>(
        "dataforseo_labs/google/keyword_ideas/live",
        {
          keywords: [keyword],
          location_code: 2840,
          language_code: "en",
          limit: 10,
        },
      );
      const rows = (ideas.result?.items || []).map((item) => [
        item.keyword || "—",
        item.keyword_info?.search_volume ?? "—",
        keyword,
      ]);
      const message = ideas.statusMessage || "DataForSEO did not return keyword ideas.";
      return lookupPayload(base, host, {
        metrics: [
          { label: "Keyword ideas", value: String(rows.length) },
          { label: "Seed topic", value: keyword },
          { label: "Top volume", value: String(rows[0]?.[1] ?? "—") },
          { label: "Host", value: host },
        ],
        columns: ["Keyword", "Search volume", "Seed topic"],
        rows,
        insights: [
          `${tool.name} used keyword ideas for ${host}, seeded from “${keyword}”.`,
          rows.length ? `Showing ${rows.length} keyword ideas.` : message,
        ],
        cost: ideas.costUsd,
        ok: rows.length > 0,
        message,
      });
    }

    if (kind === "serp") {
      const serp = await postDataForSeo<SerpResult>("serp/google/organic/live/regular", {
        keyword,
        location_code: 2840,
        language_code: "en",
        depth: 10,
      });
      const organicItems = (serp.result?.items || []).filter((item) => item.type === "organic");
      const rows = organicItems.slice(0, 10).map((item) => [
        item.rank_group ?? "—",
        item.title || "—",
        item.url || "—",
        item.url?.includes(host) ? "This website" : "Other site",
      ]);
      const own = rows.find((row) => row[3] === "This website");
      const message = serp.statusMessage || "DataForSEO did not return Google results.";
      const lookupFailed = rows.length === 0;
      return lookupPayload(base, host, {
        metrics: [
          { label: "Search", value: keyword },
          {
            label: "This site rank",
            value: lookupFailed ? "Lookup failed" : own ? String(own[0]) : "Not in top 10",
          },
          { label: "Results", value: String(rows.length) },
          { label: "Host", value: host },
        ],
        columns: ["Position", "Title", "URL", "Site"],
        rows,
        insights: [
          `${tool.name} checked Google for “${keyword}”.`,
          lookupFailed
            ? message
            : own
              ? `${host} appears at position ${own[0]} for that search.`
              : `${host} was not in the top 10 for “${keyword}”.`,
        ],
        cost: serp.costUsd,
        ok: rows.length > 0,
        message,
      });
    }

    if (kind === "links") {
      const summary = await postDataForSeo<BacklinksSummary>("backlinks/summary/live", {
        target: host,
        include_subdomains: true,
      });
      const links = await postDataForSeo<BacklinksResult>("backlinks/backlinks/live", {
        target: host,
        mode: "one_per_domain",
        limit: 10,
      });
      const rows = (links.result?.items || []).map((item) => [
        item.domain_from || "—",
        item.anchor || "—",
        item.rank ?? "—",
        item.url_from || "—",
      ]);
      const message =
        links.statusMessage ||
        summary.statusMessage ||
        "DataForSEO did not return backlinks.";
      return lookupPayload(base, host, {
        metrics: [
          { label: "Backlink rank", value: formatNumber(summary.result?.rank) },
          { label: "Backlinks", value: formatNumber(summary.result?.backlinks) },
          { label: "Referring domains", value: formatNumber(summary.result?.referring_domains) },
          { label: "Rows returned", value: String(rows.length) },
        ],
        columns: ["Referring domain", "Anchor", "Rank", "Referring URL"],
        rows,
        insights: [
          `${tool.name} used the live backlink profile for ${host}.`,
          rows.length ? `Showing ${rows.length} referring domains.` : message,
        ],
        cost: summary.costUsd + links.costUsd,
        ok: rows.length > 0 || Boolean(summary.result),
        message,
      });
    }

    const mapsKeyword = /nyc|new york/i.test(crawl.pagePreview?.title || "")
      ? `${brand} New York`
      : brand;
    const maps = await postDataForSeo<MapsResult>("serp/google/maps/live/advanced", {
      keyword: mapsKeyword,
      ...( /nyc|new york/i.test(crawl.pagePreview?.title || "")
        ? { location_name: "New York,New York,United States" }
        : { location_code: 2840 }),
      language_code: "en",
    });
    const rows = (maps.result?.items || [])
      .filter((item) => !item.type || item.type === "maps_search")
      .slice(0, 10)
      .map((item) => [
        item.title || "—",
        item.address || "—",
        item.rating?.value ?? "—",
        item.url || "—",
      ]);
    const message = maps.statusMessage || "DataForSEO did not return map listings.";
    return lookupPayload(base, host, {
      metrics: [
        { label: "Maps search", value: mapsKeyword },
        { label: "Listings", value: String(rows.length) },
        { label: "Top listing", value: String(rows[0]?.[0] ?? "None") },
        { label: "Host", value: host },
      ],
      columns: ["Listing", "Address", "Rating", "URL"],
      rows,
      insights: [
        `${tool.name} searched Google Maps for “${mapsKeyword}”.`,
        "This is a maps lookup. The homepage crawl does not include Google Business listings.",
        rows.length ? `Showing ${rows.length} map results.` : message,
      ],
      cost: maps.costUsd,
      ok: rows.length > 0,
      message,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "The live lookup failed.";
    return {
      ...base,
      subtitle: `Live lookup for ${host}. ${message}`,
      insights: [`${tool.name} could not finish the live lookup for ${host}.`, message],
    };
  }
}
