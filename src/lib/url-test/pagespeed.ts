/** PageSpeed Insights / Core Web Vitals — live when reachable, demo fallback otherwise. */

export type CwvRating = "good" | "needs-improvement" | "poor" | "unknown";

export type PerformanceEvidence = {
  mode: "live" | "demo";
  strategy: "mobile";
  performanceScore: number | null;
  lcpMs: number | null;
  lcpRating: CwvRating;
  inpMs: number | null;
  inpRating: CwvRating;
  cls: number | null;
  clsRating: CwvRating;
  summary: string;
  source: "pagespeed" | "sample";
};

function ratingFromThreshold(
  value: number | null,
  good: number,
  poor: number,
  higherIsWorse = true,
): CwvRating {
  if (value === null || Number.isNaN(value)) return "unknown";
  if (higherIsWorse) {
    if (value <= good) return "good";
    if (value <= poor) return "needs-improvement";
    return "poor";
  }
  if (value >= good) return "good";
  if (value >= poor) return "needs-improvement";
  return "poor";
}

function metricMs(metrics: Record<string, { numericValue?: number }> | undefined, key: string): number | null {
  const v = metrics?.[key]?.numericValue;
  return typeof v === "number" ? Math.round(v) : null;
}

export function unavailablePerformanceEvidence(
  hostname: string,
  reason: string,
): PerformanceEvidence {
  return {
    mode: "demo",
    strategy: "mobile",
    performanceScore: null,
    lcpMs: null,
    lcpRating: "unknown",
    inpMs: null,
    inpRating: "unknown",
    cls: null,
    clsRating: "unknown",
    summary: `PageSpeed did not return live measurements for ${hostname}. ${reason}`,
    source: "sample",
  };
}

export function samplePerformanceEvidence(hostname: string): PerformanceEvidence {
  // Deterministic-ish demo so the same host looks stable.
  const seed = hostname.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const performanceScore = 55 + (seed % 28);
  const lcpMs = 2200 + (seed % 1800);
  const inpMs = 120 + (seed % 220);
  const cls = Number(((seed % 25) / 100).toFixed(2));
  return {
    mode: "demo",
    strategy: "mobile",
    performanceScore,
    lcpMs,
    lcpRating: ratingFromThreshold(lcpMs, 2500, 4000),
    inpMs,
    inpRating: ratingFromThreshold(inpMs, 200, 500),
    cls,
    clsRating: ratingFromThreshold(cls, 0.1, 0.25),
    summary: `Sample Core Web Vitals for ${hostname} (live PageSpeed activates when the URL is publicly reachable).`,
    source: "sample",
  };
}

export async function fetchPagespeedEvidence(
  pageUrl: string,
): Promise<PerformanceEvidence> {
  const hostname = (() => {
    try {
      return new URL(pageUrl).hostname;
    } catch {
      return "website";
    }
  })();

  const endpoint = new URL(
    "https://www.googleapis.com/pagespeedonline/v5/runPagespeed",
  );
  endpoint.searchParams.set("url", pageUrl);
  endpoint.searchParams.set("category", "performance");
  endpoint.searchParams.set("strategy", "mobile");
  const key =
    process.env.PAGESPEED_API_KEY?.trim() ||
    process.env.GOOGLE_PSI_API_KEY?.trim();
  if (key) endpoint.searchParams.set("key", key);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20_000);
  try {
    let res = await fetch(endpoint.toString(), {
      method: "GET",
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });
    // A rejected key should not block a keyless retry. Shared quota may still fail.
    if (!res.ok && key && (res.status === 400 || res.status === 401 || res.status === 403)) {
      endpoint.searchParams.delete("key");
      res = await fetch(endpoint.toString(), {
        method: "GET",
        signal: controller.signal,
        headers: { Accept: "application/json" },
      });
    }
    if (!res.ok) {
      return unavailablePerformanceEvidence(
        hostname,
        `Google PageSpeed returned HTTP ${res.status}.`,
      );
    }
    const json = (await res.json()) as {
      lighthouseResult?: {
        categories?: { performance?: { score?: number } };
        audits?: Record<string, { numericValue?: number }>;
      };
      loadingExperience?: {
        metrics?: Record<
          string,
          { percentile?: number; category?: string }
        >;
      };
    };

    const lh = json.lighthouseResult;
    const audits = lh?.audits || {};
    const scoreRaw = lh?.categories?.performance?.score;
    const performanceScore =
      typeof scoreRaw === "number" ? Math.round(scoreRaw * 100) : null;

    // Prefer lab metrics from Lighthouse; overlay CrUX labels when present.
    const lcpMs =
      metricMs(audits, "largest-contentful-paint") ??
      (typeof json.loadingExperience?.metrics?.LARGEST_CONTENTFUL_PAINT_MS
        ?.percentile === "number"
        ? json.loadingExperience.metrics.LARGEST_CONTENTFUL_PAINT_MS.percentile
        : null);
    const inpMs =
      metricMs(audits, "interaction-to-next-paint") ??
      metricMs(audits, "experimental-interaction-to-next-paint") ??
      (typeof json.loadingExperience?.metrics?.INTERACTION_TO_NEXT_PAINT
        ?.percentile === "number"
        ? json.loadingExperience.metrics.INTERACTION_TO_NEXT_PAINT.percentile
        : null);
    const clsRaw = audits["cumulative-layout-shift"]?.numericValue;
    const cls =
      typeof clsRaw === "number"
        ? Number(clsRaw.toFixed(3))
        : typeof json.loadingExperience?.metrics?.CUMULATIVE_LAYOUT_SHIFT_SCORE
              ?.percentile === "number"
          ? Number(
              (
                json.loadingExperience.metrics.CUMULATIVE_LAYOUT_SHIFT_SCORE
                  .percentile / 100
              ).toFixed(3),
            )
          : null;

    if (performanceScore === null && lcpMs === null) {
      return unavailablePerformanceEvidence(
        hostname,
        "The PageSpeed response did not include a performance score or LCP.",
      );
    }

    return {
      mode: "live",
      strategy: "mobile",
      performanceScore,
      lcpMs,
      lcpRating: ratingFromThreshold(lcpMs, 2500, 4000),
      inpMs,
      inpRating: ratingFromThreshold(inpMs, 200, 500),
      cls,
      clsRating: ratingFromThreshold(cls, 0.1, 0.25),
      summary: `Live mobile PageSpeed for ${hostname}${key ? "" : " (no API key — shared quota)"}.`,
      source: "pagespeed",
    };
  } catch {
    return unavailablePerformanceEvidence(
      hostname,
      "The PageSpeed request timed out or failed.",
    );
  } finally {
    clearTimeout(timer);
  }
}
