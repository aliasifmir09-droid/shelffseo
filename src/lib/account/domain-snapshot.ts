import {
  CUSTOMER_REPORT_ANCHORS,
  CUSTOMER_REPORT_KEYWORDS,
  CUSTOMER_REPORT_REFERRING_DOMAINS,
} from "@/lib/account/report-cap";
import { DOMAIN_SNAPSHOT_VERSION } from "@/lib/account/snapshot-version";
import type { CustomerDomainSnapshot } from "@/lib/auth/reports";
import { hasDataForSeoSecrets, postDataForSeo } from "@/lib/server/dataforseo";
import { safeSameHostFetch } from "@/lib/server/safe-origin-fetch";
import { parseIndexability } from "@/lib/url-test/page-signals";

type DomainOverviewResult = {
  items?: Array<{
    metrics?: {
      organic?: {
        count?: number;
        etv?: number;
        pos_1?: number;
        pos_2_3?: number;
        pos_4_10?: number;
        pos_11_20?: number;
        pos_21_30?: number;
        pos_31_40?: number;
        pos_41_50?: number;
        pos_51_60?: number;
        pos_61_70?: number;
        pos_71_80?: number;
        pos_81_90?: number;
        pos_91_100?: number;
      };
      paid?: {
        count?: number;
        etv?: number;
      };
    };
  }>;
};

type RankedKeywordsResult = {
  items?: Array<{
    keyword_data?: {
      keyword?: string;
      keyword_info?: { search_volume?: number; cpc?: number };
    };
    ranked_serp_element?: {
      serp_item?: { rank_group?: number; url?: string };
    };
  }>;
};

type BacklinksSummary = {
  backlinks?: number;
  referring_domains?: number;
  referring_pages?: number;
};

type ReferringDomainsResult = {
  items?: Array<{
    domain?: string;
    backlinks?: number;
    country?: string;
  }>;
};

type AnchorsResult = {
  items?: Array<{
    anchor?: string;
    referring_domains?: number;
    backlinks?: number;
  }>;
};

type HistoryResult = {
  items?: Array<{
    year?: number;
    month?: number;
    metrics?: { organic?: { count?: number; etv?: number } };
  }>;
};

type KeywordRow = CustomerDomainSnapshot["keywords"][number];

const QUERY_STOP = new Set([
  "the",
  "and",
  "for",
  "with",
  "from",
  "near",
  "what",
  "how",
  "vs",
  "versus",
  "normal",
]);

function hostOf(raw: string) {
  try {
    return new URL(raw.startsWith("http") ? raw : `https://${raw}`)
      .hostname.replace(/^www\./, "")
      .toLowerCase();
  } catch {
    return raw.replace(/^www\./, "").toLowerCase();
  }
}

function finite(value: number | undefined) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function whole(value: number | undefined) {
  const next = finite(value);
  return next == null ? null : Math.round(next);
}

function websiteUrl(website: string) {
  return website.startsWith("http") ? website : `https://${website}`;
}

function preferLiveHost(website: string, url: string) {
  try {
    const site = new URL(websiteUrl(website));
    const parsed = new URL(url.startsWith("http") ? url : `https://${url}`);
    if (hostOf(site.hostname) === hostOf(parsed.hostname)) {
      parsed.protocol = "https:";
      parsed.hostname = site.hostname;
      return parsed.toString();
    }
    return parsed.toString();
  } catch {
    return url;
  }
}

function pageText(html: string) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .toLowerCase();
}

export function queryMentionedOnPage(keyword: string, haystack: string) {
  const lower = keyword.toLowerCase();
  const street = lower.match(
    /\b\d{1,6}\s+([a-z0-9]+)\s+(st|street|rd|road|ave|avenue|blvd|dr|drive|ln|lane|way|pl|place)\b/,
  );
  if (street?.[1] && !haystack.includes(street[1])) return false;
  const tokens = lower
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 2 && !QUERY_STOP.has(token));
  if (!tokens.length) return null;
  return tokens.every((token) => haystack.includes(token));
}

async function enrichKeyword(website: string, row: KeywordRow): Promise<KeywordRow> {
  const fallbackUrl = row.url ? preferLiveHost(website, row.url) : "";
  if (!row.url) {
    return { ...row, url: fallbackUrl, liveUrl: fallbackUrl, pageMentionsQuery: null };
  }
  try {
    const page = await safeSameHostFetch({
      pageUrl: websiteUrl(website),
      targetUrl: row.url.startsWith("http") ? row.url : `https://${row.url}`,
      method: "GET",
      maxBytes: 220_000,
    });
    const indexability = parseIndexability(page.bodyText, page.finalUrl);
    const headerNoindex = /noindex/i.test(page.headers["x-robots-tag"] || "");
    const liveUrl = preferLiveHost(
      website,
      indexability.canonical || page.finalUrl || fallbackUrl,
    );
    const haystack = `${pageText(page.bodyText)} ${liveUrl.toLowerCase()}`;
    return {
      ...row,
      url: liveUrl,
      liveUrl,
      noindex: indexability.noindex || headerNoindex,
      pageMentionsQuery: queryMentionedOnPage(row.keyword, haystack),
    };
  } catch {
    return {
      ...row,
      url: fallbackUrl,
      liveUrl: fallbackUrl,
      pageMentionsQuery: null,
    };
  }
}

export function snapshotIsFresh(
  snapshot: CustomerDomainSnapshot | undefined,
  hostname: string,
) {
  if (!snapshot) return false;
  if (snapshot.version !== DOMAIN_SNAPSHOT_VERSION) return false;
  if (hostOf(snapshot.hostname) !== hostOf(hostname)) return false;
  if (snapshot.keywords.length > 0 && snapshot.order !== "volume") return false;
  const age = Date.now() - new Date(snapshot.fetchedAt).getTime();
  const hasNumbers =
    snapshot.organicKeywords != null ||
    snapshot.estimatedTraffic != null ||
    snapshot.keywords.length > 0 ||
    (snapshot.closestKeywords?.length || 0) > 0 ||
    snapshot.backlinks != null;
  const ttl = hasNumbers ? 24 * 60 * 60 * 1000 : 15 * 60 * 1000;
  return Number.isFinite(age) && age >= 0 && age < ttl;
}

export async function loadDomainSnapshot(
  website: string,
): Promise<CustomerDomainSnapshot> {
  const hostname = hostOf(website);
  const fetchedAt = new Date().toISOString();
  if (!hasDataForSeoSecrets()) {
    return {
      hostname,
      fetchedAt,
      organicKeywords: null,
      estimatedTraffic: null,
      top3: null,
      top10: null,
      page2: null,
      afterPage2: null,
      paidKeywords: null,
      paidTraffic: null,
      referringDomains: null,
      referringPages: null,
      backlinks: null,
      keywords: [],
      version: DOMAIN_SNAPSHOT_VERSION,
      note: "Search numbers are not connected on this host yet. The page scan below is still the live result for this website.",
    };
  }

  const [overview, ranked, closest, links, history, referring, anchors] = await Promise.all([
    postDataForSeo<DomainOverviewResult>(
      "dataforseo_labs/google/domain_rank_overview/live",
      { target: hostname, location_code: 2840, language_code: "en" },
    ),
    postDataForSeo<RankedKeywordsResult>(
      "dataforseo_labs/google/ranked_keywords/live",
      {
        target: hostname,
        location_code: 2840,
        language_code: "en",
        limit: CUSTOMER_REPORT_KEYWORDS,
        order_by: ["keyword_data.keyword_info.search_volume,desc"],
      },
    ),
    postDataForSeo<RankedKeywordsResult>(
      "dataforseo_labs/google/ranked_keywords/live",
      {
        target: hostname,
        location_code: 2840,
        language_code: "en",
        limit: 10,
        order_by: ["ranked_serp_element.serp_item.rank_group,asc"],
      },
    ),
    postDataForSeo<BacklinksSummary>("backlinks/summary/live", {
      target: hostname,
      include_subdomains: true,
    }),
    postDataForSeo<HistoryResult>(
      "dataforseo_labs/google/historical_rank_overview/live",
      { target: hostname, location_code: 2840, language_code: "en" },
    ),
    postDataForSeo<ReferringDomainsResult>("backlinks/referring_domains/live", {
      target: hostname,
      limit: CUSTOMER_REPORT_REFERRING_DOMAINS,
      order_by: ["backlinks,desc"],
      include_subdomains: true,
    }),
    postDataForSeo<AnchorsResult>("backlinks/anchors/live", {
      target: hostname,
      limit: CUSTOMER_REPORT_ANCHORS,
      order_by: ["backlinks,desc"],
    }),
  ]);

  const metrics = overview.result?.items?.[0]?.metrics;
  const organic = metrics?.organic;
  const rankedRows = (ranked.result?.items || [])
    .map((item) => ({
      keyword: item.keyword_data?.keyword || "",
      position: finite(item.ranked_serp_element?.serp_item?.rank_group),
      volume: finite(item.keyword_data?.keyword_info?.search_volume),
      url: item.ranked_serp_element?.serp_item?.url || "",
      cpc: finite(item.keyword_data?.keyword_info?.cpc),
    }))
    .filter((item) => item.keyword);
  const keywords = await Promise.all(
    rankedRows.map((row) => enrichKeyword(website, row)),
  );
  const closestRows = (closest.result?.items || [])
    .map((item) => ({
      keyword: item.keyword_data?.keyword || "",
      position: finite(item.ranked_serp_element?.serp_item?.rank_group),
      volume: finite(item.keyword_data?.keyword_info?.search_volume),
      url: item.ranked_serp_element?.serp_item?.url || "",
      cpc: finite(item.keyword_data?.keyword_info?.cpc),
    }))
    .filter((item) => item.keyword);
  const closestKeywords = await Promise.all(
    closestRows.map((row) => enrichKeyword(website, row)),
  );

  const organicKeywords = whole(organic?.count);
  const estimatedTraffic = whole(organic?.etv);
  const top3 =
    organic?.pos_1 != null || organic?.pos_2_3 != null
      ? (organic.pos_1 || 0) + (organic.pos_2_3 || 0)
      : null;
  const top10 =
    top3 != null || organic?.pos_4_10 != null
      ? (top3 || 0) + (organic?.pos_4_10 || 0)
      : null;
  const page2 = finite(organic?.pos_11_20);
  const laterBuckets = [
    organic?.pos_21_30,
    organic?.pos_31_40,
    organic?.pos_41_50,
    organic?.pos_51_60,
    organic?.pos_61_70,
    organic?.pos_71_80,
    organic?.pos_81_90,
    organic?.pos_91_100,
  ];
  const afterPage2 = laterBuckets.some((value) => value != null)
    ? laterBuckets.reduce<number>((sum, value) => sum + (value || 0), 0)
    : null;

  const historyRows = (history.result?.items || [])
    .map((item) => ({
      month:
        item.year && item.month
          ? `${item.year}-${String(item.month).padStart(2, "0")}`
          : "",
      organicKeywords: whole(item.metrics?.organic?.count),
      estimatedTraffic: whole(item.metrics?.organic?.etv),
    }))
    .filter((item) => item.month)
    .sort((left, right) => left.month.localeCompare(right.month))
    .slice(-12);
  const latestMonth = historyRows[historyRows.length - 1];
  const previousMonth = historyRows[historyRows.length - 2];
  const change = (current: number | null | undefined, previous: number | null | undefined) => {
    if (current == null || previous == null || previous === 0) return null;
    return Math.round(((current - previous) / previous) * 100);
  };

  const missing =
    organicKeywords == null &&
    estimatedTraffic == null &&
    keywords.length === 0 &&
    finite(links.result?.backlinks) == null;

  return {
    hostname,
    fetchedAt,
    organicKeywords,
    estimatedTraffic,
    top3,
    top10,
    page2,
    afterPage2,
    paidKeywords: whole(metrics?.paid?.count),
    paidTraffic: whole(metrics?.paid?.etv),
    referringDomains: finite(links.result?.referring_domains),
    referringPages: finite(links.result?.referring_pages),
    backlinks: finite(links.result?.backlinks),
    keywords,
    closestKeywords,
    history: historyRows,
    trafficChange: change(latestMonth?.estimatedTraffic, previousMonth?.estimatedTraffic),
    keywordsChange: change(latestMonth?.organicKeywords, previousMonth?.organicKeywords),
    referringDomainRows: (referring.result?.items || [])
      .map((item) => ({
        domain: item.domain || "",
        backlinks: finite(item.backlinks),
        country: item.country || "",
      }))
      .filter((item) => item.domain),
    anchors: (anchors.result?.items || [])
      .map((item) => ({
        anchor: item.anchor || "",
        domains: finite(item.referring_domains),
        backlinks: finite(item.backlinks),
      }))
      .filter((item) => item.anchor),
    order: "volume",
    version: DOMAIN_SNAPSHOT_VERSION,
    note: missing
      ? overview.statusMessage ||
        ranked.statusMessage ||
        links.statusMessage ||
        "Search numbers could not be read for this website."
      : "These Google figures are US estimates from a search-data provider. They are not Search Console clicks, and Google may still be showing an older copy of a page. A search can appear here even when it names another business.",
  };
}
