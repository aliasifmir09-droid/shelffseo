function cleanSecret(value: string | undefined) {
  return (value || "").trim().replace(/^["']|["']$/g, "");
}

export function hasDataForSeoSecrets(): boolean {
  return Boolean(
    cleanSecret(process.env.DATAFORSEO_LOGIN) &&
      cleanSecret(process.env.DATAFORSEO_PASSWORD),
  );
}

function failedStatus(status: number) {
  if (status === 401) {
    return "DataForSEO rejected the API login. Use the API login and API password from DataForSEO API Access, not the dashboard password.";
  }
  return `DataForSEO request failed (${status})`;
}

export async function checkDataForSeoAuth(): Promise<
  "accepted" | "rejected" | "missing"
> {
  if (!hasDataForSeoSecrets()) return "missing";
  const response = await fetch("https://api.dataforseo.com/v3/appendix/user_data", {
    headers: { Authorization: getDataForSeoAuthHeader() },
    cache: "no-store",
  });
  if (!response.ok) return "rejected";
  const json = (await response.json()) as { status_code?: number };
  return json.status_code === 20000 ? "accepted" : "rejected";
}

export async function postDataForSeo<T>(
  path: string,
  task: Record<string, unknown>,
): Promise<{ result: T | null; costUsd: number; statusMessage: string }> {
  const response = await fetch(`https://api.dataforseo.com/v3/${path}`, {
    method: "POST",
    headers: {
      Authorization: getDataForSeoAuthHeader(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify([task]),
  });
  if (!response.ok) {
    return {
      result: null,
      costUsd: 0,
      statusMessage: failedStatus(response.status),
    };
  }
  const json = (await response.json()) as {
    tasks?: Array<{
      cost?: number;
      status_code?: number;
      status_message?: string;
      result?: T[] | null;
    }>;
  };
  const taskResult = json.tasks?.[0];
  const ok = taskResult?.status_code === 20000;
  return {
    result: ok ? (taskResult?.result?.[0] ?? null) : null,
    costUsd: taskResult?.cost ?? 0,
    statusMessage: taskResult?.status_message || (ok ? "Ok" : "No result"),
  };
}

export function getDataForSeoAuthHeader(): string {
  const login = cleanSecret(process.env.DATAFORSEO_LOGIN);
  const password = cleanSecret(process.env.DATAFORSEO_PASSWORD);
  if (!login || !password) {
    throw new Error("Missing DATAFORSEO_LOGIN or DATAFORSEO_PASSWORD");
  }
  return `Basic ${Buffer.from(`${login}:${password}`).toString("base64")}`;
}

export type DataForSeoOnPageItem = {
  status_code?: number;
  onpage_score?: number;
  meta?: {
    title?: string;
    title_length?: number;
    description?: string;
    description_length?: number;
    canonical?: string;
    htags?: { h1?: string[]; h2?: string[] };
  };
  checks?: Record<string, boolean | undefined>;
};

export type DataForSeoOnPageResult = {
  item: DataForSeoOnPageItem;
  costUsd: number;
  cached: boolean;
};

export async function fetchOnPageInstant(
  normalizedUrl: string,
): Promise<DataForSeoOnPageResult> {
  const dfsRes = await fetch(
    "https://api.dataforseo.com/v3/on_page/instant_pages",
    {
      method: "POST",
      headers: {
        Authorization: getDataForSeoAuthHeader(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        {
          url: normalizedUrl,
          enable_javascript: false,
          load_resources: false,
        },
      ]),
    },
  );

  if (!dfsRes.ok) {
    throw new Error("DataForSEO On-Page request failed");
  }

  const dfsData = (await dfsRes.json()) as {
    tasks?: Array<{
      cost?: number;
      status_message?: string;
      result?: Array<{ items?: DataForSeoOnPageItem[] }>;
    }>;
  };
  const task = dfsData?.tasks?.[0];
  const item = task?.result?.[0]?.items?.[0];
  if (!item) {
    throw new Error(task?.status_message || "No crawl data returned for URL.");
  }

  return {
    item,
    costUsd: task?.cost ?? 0,
    cached: false,
  };
}

export type SerpOrganic = {
  position: number;
  title: string;
  url: string;
  description: string;
};

export async function fetchTopOrganicSerp(
  keyword: string,
): Promise<{ items: SerpOrganic[]; costUsd: number }> {
  const serpRes = await fetch(
    "https://api.dataforseo.com/v3/serp/google/organic/live/regular",
    {
      method: "POST",
      headers: {
        Authorization: getDataForSeoAuthHeader(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        {
          keyword,
          location_code: 2840,
          language_code: "en",
          depth: 10,
        },
      ]),
    },
  );

  if (!serpRes.ok) {
    return { items: [], costUsd: 0 };
  }

  const serpJson = (await serpRes.json()) as {
    tasks?: Array<{
      cost?: number;
      result?: Array<{
        items?: Array<{
          type?: string;
          rank_absolute?: number;
          title?: string;
          url?: string;
          description?: string;
        }>;
      }>;
    }>;
  };
  const serpTask = serpJson?.tasks?.[0];
  const items = (serpTask?.result?.[0]?.items || [])
    .filter((item) => item.type === "organic")
    .slice(0, 10)
    .map((item) => ({
      position: item.rank_absolute ?? 0,
      title: item.title || "",
      url: item.url || "",
      description: item.description || "",
    }));

  return { items, costUsd: serpTask?.cost ?? 0 };
}
