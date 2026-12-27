import { hasDataForSeoSecrets, postDataForSeo } from "@/lib/server/dataforseo";

export function hostKey(raw: string) {
  const value = raw.trim();
  if (!value) return "";
  try {
    return new URL(value.startsWith("http") ? value : `https://${value}`)
      .hostname.replace(/^www\./, "")
      .toLowerCase();
  } catch {
    return value.replace(/^www\./, "").replace(/\/.*$/, "").toLowerCase();
  }
}

function finite(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

type KeywordIdeaResult = {
  items?: Array<{
    keyword?: string;
    keyword_info?: { search_volume?: number; cpc?: number };
  }>;
};

type DomainOverviewResult = {
  items?: Array<{
    metrics?: {
      organic?: { count?: number; etv?: number; pos_1?: number; pos_2_3?: number; pos_4_10?: number };
    };
  }>;
};

type RankedKeywordsResult = {
  items?: Array<{
    keyword_data?: { keyword?: string; keyword_info?: { search_volume?: number } };
    ranked_serp_element?: { serp_item?: { rank_group?: number; url?: string } };
  }>;
};

type RelevantPagesResult = {
  items?: Array<{
    page_address?: string;
    metrics?: { organic?: { count?: number; etv?: number } };
  }>;
};

type IntersectionResult = {
  items?: Array<{
    keyword_data?: {
      keyword?: string;
      keyword_info?: { search_volume?: number };
    };
    first_domain_serp_element?: { rank_group?: number; url?: string };
    second_domain_serp_element?: { rank_group?: number; url?: string };
  }>;
};

type BacklinkGapResult = {
  items?: Array<{
    domain?: string;
    domain_intersection?: Record<string, { target?: string; backlinks?: number; rank?: number }>;
  }>;
};

export async function findKeywords(seed: string) {
  if (!hasDataForSeoSecrets()) {
    return { ok: false as const, error: "Keyword search is not connected on this host yet." };
  }
  const ideas = await postDataForSeo<KeywordIdeaResult>(
    "dataforseo_labs/google/keyword_ideas/live",
    {
      keywords: [seed],
      location_code: 2840,
      language_code: "en",
      limit: 10,
    },
  );
  const rows = (ideas.result?.items || [])
    .map((item) => ({
      keyword: item.keyword || "",
      volume: finite(item.keyword_info?.search_volume),
      cpc: finite(item.keyword_info?.cpc),
    }))
    .filter((item) => item.keyword);
  return {
    ok: true as const,
    seed,
    rows,
    note: rows.length
      ? "US Google estimates. Showing 10 related searches, highest volume first."
      : ideas.statusMessage || "No related searches were returned for that phrase.",
  };
}

export async function compareDomains(site: string, competitor: string) {
  if (!hasDataForSeoSecrets()) {
    return { ok: false as const, error: "Competitor search is not connected on this host yet." };
  }
  const [overview, ranked] = await Promise.all([
    postDataForSeo<DomainOverviewResult>(
      "dataforseo_labs/google/domain_rank_overview/live",
      { target: competitor, location_code: 2840, language_code: "en" },
    ),
    postDataForSeo<RankedKeywordsResult>(
      "dataforseo_labs/google/ranked_keywords/live",
      {
        target: competitor,
        location_code: 2840,
        language_code: "en",
        limit: 10,
        order_by: ["keyword_data.keyword_info.search_volume,desc"],
      },
    ),
  ]);
  const organic = overview.result?.items?.[0]?.metrics?.organic;
  const top10 =
    organic?.pos_1 != null || organic?.pos_2_3 != null || organic?.pos_4_10 != null
      ? (organic.pos_1 || 0) + (organic.pos_2_3 || 0) + (organic.pos_4_10 || 0)
      : null;
  return {
    ok: true as const,
    site,
    competitor,
    organicKeywords: finite(organic?.count),
    estimatedTraffic: finite(organic?.etv) == null ? null : Math.round(organic?.etv || 0),
    top10,
    keywords: (ranked.result?.items || [])
      .map((item) => ({
        keyword: item.keyword_data?.keyword || "",
        position: finite(item.ranked_serp_element?.serp_item?.rank_group),
        volume: finite(item.keyword_data?.keyword_info?.search_volume),
        url: item.ranked_serp_element?.serp_item?.url || "",
      }))
      .filter((item) => item.keyword),
    note: "US Google estimates for the other website. Your numbers come from the saved report.",
  };
}

export async function keywordGap(site: string, competitor: string) {
  if (!hasDataForSeoSecrets()) {
    return { ok: false as const, error: "Keyword gap is not connected on this host yet." };
  }
  const [missing, shared] = await Promise.all([
    postDataForSeo<IntersectionResult>("dataforseo_labs/google/domain_intersection/live", {
      target1: competitor,
      target2: site,
      location_code: 2840,
      language_code: "en",
      intersections: false,
      limit: 10,
      order_by: ["keyword_data.keyword_info.search_volume,desc"],
    }),
    postDataForSeo<IntersectionResult>("dataforseo_labs/google/domain_intersection/live", {
      target1: site,
      target2: competitor,
      location_code: 2840,
      language_code: "en",
      intersections: true,
      limit: 10,
      order_by: ["keyword_data.keyword_info.search_volume,desc"],
    }),
  ]);
  const mapRow = (
    item: NonNullable<IntersectionResult["items"]>[number],
    side: "first" | "second",
  ) => ({
    keyword: item.keyword_data?.keyword || "",
    volume: finite(item.keyword_data?.keyword_info?.search_volume),
    position: finite(
      side === "first"
        ? item.first_domain_serp_element?.rank_group
        : item.second_domain_serp_element?.rank_group,
    ),
  });
  return {
    ok: true as const,
    site,
    competitor,
    missing: (missing.result?.items || []).map((item) => mapRow(item, "first")).filter((row) => row.keyword),
    shared: (shared.result?.items || [])
      .map((item) => ({
        keyword: item.keyword_data?.keyword || "",
        volume: finite(item.keyword_data?.keyword_info?.search_volume),
        yourPosition: finite(item.first_domain_serp_element?.rank_group),
        theirPosition: finite(item.second_domain_serp_element?.rank_group),
      }))
      .filter((row) => row.keyword),
    note: "Missing searches are ones the other website ranks for and this website does not. Shared searches are ones both websites rank for.",
  };
}

export async function backlinkGap(site: string, competitor: string) {
  if (!hasDataForSeoSecrets()) {
    return { ok: false as const, error: "Backlink gap is not connected on this host yet." };
  }
  const gap = await postDataForSeo<BacklinkGapResult>("backlinks/domain_intersection/live", {
    targets: { "1": competitor },
    exclude_targets: [site],
    include_subdomains: true,
    limit: 10,
  });
  const rows = (gap.result?.items || [])
    .map((item) => {
      const first = item.domain_intersection?.["1"];
      return {
        domain: first?.target || item.domain || "",
        backlinks: finite(first?.backlinks),
      };
    })
    .filter((item) => item.domain);
  return {
    ok: true as const,
    site,
    competitor,
    rows,
    note: rows.length
      ? "These websites link to the other site and were not found linking to yours."
      : gap.statusMessage || "No linking sites were returned for that comparison.",
  };
}

export async function topPages(site: string) {
  if (!hasDataForSeoSecrets()) {
    return { ok: false as const, error: "Top pages are not connected on this host yet." };
  }
  const pages = await postDataForSeo<RelevantPagesResult>(
    "dataforseo_labs/google/relevant_pages/live",
    { target: site, location_code: 2840, language_code: "en", limit: 10 },
  );
  const rows = (pages.result?.items || [])
    .map((item) => ({
      page: item.page_address || "",
      keywords: finite(item.metrics?.organic?.count),
      traffic: finite(item.metrics?.organic?.etv) == null ? null : Math.round(item.metrics?.organic?.etv || 0),
    }))
    .filter((item) => item.page);
  return {
    ok: true as const,
    site,
    rows,
    note: rows.length
      ? "Pages on this website that Google estimates send the most organic visits."
      : pages.statusMessage || "No ranking pages were returned.",
  };
}
