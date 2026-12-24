import type { CustomerDomainSnapshot } from "@/lib/auth/reports";
import { hasDataForSeoSecrets, postDataForSeo } from "@/lib/server/dataforseo";

type DomainOverviewResult = {
  items?: Array<{
    metrics?: {
      organic?: {
        count?: number;
        etv?: number;
        pos_1?: number;
        pos_2_3?: number;
      };
    };
  }>;
};

type RankedKeywordsResult = {
  items?: Array<{
    keyword_data?: {
      keyword?: string;
      keyword_info?: { search_volume?: number };
    };
    ranked_serp_element?: {
      serp_item?: { rank_group?: number; url?: string };
    };
  }>;
};

type BacklinksSummary = {
  backlinks?: number;
  referring_domains?: number;
};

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

export function snapshotIsFresh(
  snapshot: CustomerDomainSnapshot | undefined,
  hostname: string,
) {
  if (!snapshot) return false;
  if (hostOf(snapshot.hostname) !== hostOf(hostname)) return false;
  if (snapshot.keywords.length > 0 && snapshot.order !== "position") return false;
  const age = Date.now() - new Date(snapshot.fetchedAt).getTime();
  const hasNumbers =
    snapshot.organicKeywords != null ||
    snapshot.estimatedTraffic != null ||
    snapshot.keywords.length > 0 ||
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
      referringDomains: null,
      backlinks: null,
      keywords: [],
      note: "Search numbers are not connected on this host yet. The page scan below is still the live result for this website.",
    };
  }

  const [overview, ranked, links] = await Promise.all([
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
        limit: 8,
        order_by: ["ranked_serp_element.serp_item.rank_group,asc"],
      },
    ),
    postDataForSeo<BacklinksSummary>("backlinks/summary/live", {
      target: hostname,
      include_subdomains: true,
    }),
  ]);

  const organic = overview.result?.items?.[0]?.metrics?.organic;
  const keywords = (ranked.result?.items || [])
    .map((item) => ({
      keyword: item.keyword_data?.keyword || "",
      position: finite(item.ranked_serp_element?.serp_item?.rank_group),
      volume: finite(item.keyword_data?.keyword_info?.search_volume),
      url: item.ranked_serp_element?.serp_item?.url || "",
    }))
    .filter((item) => item.keyword);

  const organicKeywords = finite(organic?.count);
  const estimatedTraffic = finite(organic?.etv);
  const top3 =
    organic?.pos_1 != null || organic?.pos_2_3 != null
      ? (organic.pos_1 || 0) + (organic.pos_2_3 || 0)
      : null;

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
    referringDomains: finite(links.result?.referring_domains),
    backlinks: finite(links.result?.backlinks),
    keywords,
    order: "position",
    note: missing
      ? overview.statusMessage ||
        ranked.statusMessage ||
        links.statusMessage ||
        "Search numbers could not be read for this website."
      : "Live US Google estimates for this website. These are not invented figures.",
  };
}
