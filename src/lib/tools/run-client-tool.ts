import { getTool } from "@/lib/tools/catalog";
import type { ToolPayload } from "@/lib/tools/sample-data";
import { normalizeWebsite } from "@/lib/tools/subscription";
import { hasDataForSeoSecrets, postDataForSeo } from "@/lib/server/dataforseo";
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

type BacklinksSummary = {
  rank?: number;
  backlinks?: number;
  referring_domains?: number;
};

function formatNumber(value: number | undefined) {
  if (typeof value !== "number" || Number.isNaN(value)) return "—";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
}

function keywordFromTitle(title: string | null | undefined, hostname: string) {
  const words = (title || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 3);
  return words.slice(0, 3).join(" ") || hostname;
}

function crawlPayload(
  slug: string,
  website: string,
  crawl: Awaited<ReturnType<typeof analyzeUrlLive>>,
): ToolPayload {
  const tool = getTool(slug);
  const failed = crawl.issues.some((issue) => issue.id === "crawl-failed");
  return {
    slug,
    source: "live-crawl",
    title: tool?.name || slug,
    subtitle: `Live result for ${crawl.hostname || website}`,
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
        : "This result is from the client website, not the sample store.",
      hasDataForSeoSecrets()
        ? "Ranking rows are added when the ranking lookup returns them."
        : "Keyword, rank, and backlink counts stay off until the ranking API is connected. The page checks above are from the live site.",
    ],
    codeHook: tool?.codeHook || "",
    estimatedCostCents: 0,
  };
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
  if (!hasDataForSeoSecrets()) return base;

  const host = crawl.hostname.replace(/^www\./, "");
  const keyword = keywordFromTitle(crawl.pagePreview?.title, host);
  let cost = 0;
  const rows: (string | number)[][] = [];
  const metrics = [...base.metrics];
  const insights = [...base.insights];

  const wantsRank =
    tool.category === "competitive" ||
    tool.category === "keywords" ||
    tool.category === "tracking" ||
    tool.category === "traffic" ||
    tool.category === "ads" ||
    tool.dataforseo.some((endpoint) => endpoint.includes("ranked_keywords") || endpoint.includes("domain_rank"));
  const wantsLinks =
    tool.category === "links" || tool.dataforseo.some((endpoint) => endpoint.startsWith("backlinks/"));

  if (wantsRank) {
    const overview = await postDataForSeo<DomainOverviewResult>(
      "dataforseo_labs/google/domain_rank_overview/live",
      { target: host, location_code: 2840, language_code: "en" },
    );
    cost += overview.costUsd;
    const organic = overview.result?.items?.[0]?.metrics?.organic;
    if (organic) {
      metrics[0] = { label: "Organic keywords", value: formatNumber(organic.count) };
      metrics[1] = { label: "Est. organic traffic", value: formatNumber(organic.etv) };
      metrics[3] = { label: "Top 10 keywords", value: formatNumber((organic.pos_1 || 0) + (organic.pos_2_3 || 0) + (organic.pos_4_10 || 0)) };
    } else {
      insights.push(overview.statusMessage);
    }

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
    cost += ranked.costUsd;
    for (const item of ranked.result?.items || []) {
      rows.push([
        item.keyword_data?.keyword || "—",
        item.ranked_serp_element?.serp_item?.rank_group ?? "—",
        item.keyword_data?.keyword_info?.search_volume ?? "—",
        item.ranked_serp_element?.serp_item?.url || "—",
      ]);
    }
  }

  if (wantsLinks) {
    const links = await postDataForSeo<BacklinksSummary>("backlinks/summary/live", {
      target: host,
      include_subdomains: true,
    });
    cost += links.costUsd;
    if (links.result) {
      metrics[0] = { label: "Backlink rank", value: formatNumber(links.result.rank) };
      metrics[1] = { label: "Backlinks", value: formatNumber(links.result.backlinks) };
      metrics[2] = { label: "Referring domains", value: formatNumber(links.result.referring_domains) };
    } else {
      insights.push(links.statusMessage);
    }
  }

  if (tool.category === "keywords" || tool.category === "ads") {
    insights.push(`Keyword rows use searches related to “${keyword}” from the page title when a keyword is not entered.`);
  }

  if (rows.length === 0 && !wantsLinks) {
    return {
      ...base,
      metrics,
      insights,
      estimatedCostCents: Math.round(cost * 100),
      source: cost > 0 ? "dataforseo" : base.source,
      subtitle: cost > 0 ? `Results for ${host}` : base.subtitle,
    };
  }

  return {
    ...base,
    source: "dataforseo",
    subtitle: `Results for ${host}`,
    metrics,
    table: rows.length
      ? { columns: ["Keyword", "Position", "Search volume", "Ranking URL"], rows }
      : base.table,
    insights: [
      `Ranking data for ${host}.`,
      ...insights.filter((line) => !line.includes("stay off")),
    ],
    estimatedCostCents: Math.round(cost * 100),
  };
}
