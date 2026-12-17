import {
  isFictionalOrDemoHost,
  safeOriginPathFetch,
  safeSameHostFetch,
} from "@/lib/server/safe-origin-fetch";
import type { LiveEvidenceIssue } from "@/lib/url-test/live-evidence";
import {
  buildPageSignalsFromHtml,
  samplePageSignals,
  type PageSignalsReport,
} from "@/lib/url-test/page-signals";
import {
  buildPageSnapshot,
  samplePageSnapshot,
  type PageSnapshot,
} from "@/lib/url-test/page-snapshot";
import {
  buildAiSiteProfile,
  sampleAiSiteProfile,
  type AiSiteProfile,
} from "@/lib/url-test/ai-site-profile";

export type LinkProbe = {
  url: string;
  status: number | null;
  ok: boolean;
  kind: "internal" | "external";
};

export type ImageProbe = {
  src: string;
  alt: string | null;
  loading: string | null;
  width: number | null;
  height: number | null;
  missingAlt: boolean;
  lazyLikelyLcp: boolean;
  missingDimensions: boolean;
};

export type PageAssetsReport = {
  mode: "live" | "demo";
  linksChecked: number;
  brokenInternal: LinkProbe[];
  images: ImageProbe[];
  missingAltCount: number;
  lazyLcpRiskCount: number;
  missingDimensionsCount: number;
  signals: PageSignalsReport;
  snapshot: PageSnapshot;
  aiProfile: AiSiteProfile;
  issues: LiveEvidenceIssue[];
  passed: { id: string; title: string; detail: string }[];
};

async function probeDeepLinks(pageUrl: string): Promise<string[]> {
  const found: string[] = [];
  for (const path of [
    "/.well-known/apple-app-site-association",
    "/apple-app-site-association",
    "/.well-known/assetlinks.json",
  ]) {
    try {
      const res = await safeOriginPathFetch({ pageUrl, path });
      if (res.ok && res.bodyText.trim().length > 2) {
        found.push(path);
      }
    } catch {
      /* skip */
    }
  }
  return found;
}

const MAX_LINKS = 20;
const MAX_IMAGES = 30;

function hashSeed(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function extractAttrs(tag: string): Record<string, string> {
  const out: Record<string, string> = {};
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(tag))) {
    out[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? "";
  }
  return out;
}

export function parsePageAssetsHtml(
  html: string,
  pageUrl: string,
): { links: string[]; images: ImageProbe[] } {
  const base = new URL(pageUrl);
  const links: string[] = [];
  const images: ImageProbe[] = [];

  const aRe = /<a\b[^>]*>/gi;
  let am: RegExpExecArray | null;
  while ((am = aRe.exec(html))) {
    const attrs = extractAttrs(am[0]);
    const href = (attrs.href || "").trim();
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) {
      continue;
    }
    try {
      const abs = new URL(href, base).toString();
      links.push(abs);
    } catch {
      /* skip */
    }
  }

  const imgRe = /<img\b[^>]*>/gi;
  let im: RegExpExecArray | null;
  while ((im = imgRe.exec(html))) {
    const attrs = extractAttrs(im[0]);
    const src = (attrs.src || attrs["data-src"] || "").trim();
    if (!src || src.startsWith("data:")) continue;
    let abs = src;
    try {
      abs = new URL(src, base).toString();
    } catch {
      /* keep raw */
    }
    const altRaw = Object.prototype.hasOwnProperty.call(attrs, "alt")
      ? attrs.alt
      : null;
    const width = attrs.width ? Number.parseInt(attrs.width, 10) : null;
    const height = attrs.height ? Number.parseInt(attrs.height, 10) : null;
    const loading = attrs.loading || null;
    const missingAlt = altRaw === null || altRaw.trim() === "";
    const lazyLikelyLcp =
      (loading || "").toLowerCase() === "lazy" && images.length === 0;
    const missingDimensions =
      width == null ||
      height == null ||
      Number.isNaN(width) ||
      Number.isNaN(height);

    images.push({
      src: abs,
      alt: altRaw,
      loading,
      width: Number.isNaN(width as number) ? null : width,
      height: Number.isNaN(height as number) ? null : height,
      missingAlt,
      lazyLikelyLcp,
      missingDimensions,
    });
    if (images.length >= MAX_IMAGES) break;
  }

  return { links: [...new Set(links)], images };
}

export function samplePageAssets(pageUrl: string): PageAssetsReport {
  const hostname = (() => {
    try {
      return new URL(pageUrl).hostname;
    } catch {
      return "website";
    }
  })();
  const seed = hashSeed(hostname);
  const brokenCount = 1 + (seed % 2);
  const missingAlt = 2 + (seed % 3);
  const brokenInternal: LinkProbe[] = Array.from({ length: brokenCount }, (_, i) => ({
    url: `https://${hostname}/legacy-page-${i + 1}`,
    status: 404,
    ok: false,
    kind: "internal" as const,
  }));
  const images: ImageProbe[] = Array.from({ length: missingAlt + 1 }, (_, i) => ({
    src: `https://${hostname}/img/hero-${i + 1}.jpg`,
    alt: i === 0 ? null : i < missingAlt ? "" : "Product photo",
    loading: i === 0 ? "lazy" : null,
    width: i === 0 ? null : 800,
    height: i === 0 ? null : 600,
    missingAlt: i < missingAlt,
    lazyLikelyLcp: i === 0,
    missingDimensions: i === 0,
  }));

  const issues: LiveEvidenceIssue[] = [
    {
      id: "live_broken_links",
      title: `${brokenInternal.length} broken internal link${brokenInternal.length === 1 ? "" : "s"} (sample)`,
      detail: brokenInternal.map((l) => l.url).join(" · "),
      rankingImpact:
        "Broken internal links waste crawl budget and frustrate visitors.",
      fix: "Fix or remove 404 internal links; re-run after deploy.",
      severity: "error",
      status: "fail",
    },
    {
      id: "live_image_alt",
      title: `${missingAlt} images missing alt text (sample)`,
      detail: "Sample image inventory flags empty or missing alt attributes.",
      rankingImpact:
        "Missing alt hurts accessibility and image search understanding.",
      fix: "Add descriptive alt text bound to real product/page context.",
      severity: "warning",
      status: "warn",
    },
    {
      id: "live_image_lazy_lcp",
      title: "Likely LCP image uses loading=lazy (sample)",
      detail: "First image is marked lazy — a common LCP mistake.",
      rankingImpact: "Lazy-loading the LCP candidate delays paint.",
      fix: "Remove loading=lazy from the hero/LCP image; set priority fetch.",
      severity: "warning",
      status: "warn",
    },
  ];

  const signals = samplePageSignals(pageUrl);
  const snapshot = samplePageSnapshot(pageUrl);
  const aiProfile = sampleAiSiteProfile(pageUrl);
  return {
    mode: "demo",
    linksChecked: 12 + (seed % 5),
    brokenInternal,
    images,
    missingAltCount: missingAlt,
    lazyLcpRiskCount: 1,
    missingDimensionsCount: 1,
    signals,
    snapshot,
    aiProfile,
    issues: [...issues, ...signals.issues, ...aiProfile.issues],
    passed: [...signals.passed, ...aiProfile.passed],
  };
}

export async function collectPageAssets(
  pageUrl: string,
): Promise<PageAssetsReport> {
  let parsed: URL;
  try {
    parsed = new URL(pageUrl);
  } catch {
    return samplePageAssets(pageUrl);
  }

  if (isFictionalOrDemoHost(parsed.hostname)) {
    return samplePageAssets(parsed.toString());
  }

  try {
    const page = await safeSameHostFetch({
      pageUrl: parsed.toString(),
      method: "GET",
      maxBytes: 400_000,
    });
    if (!page.ok || !page.bodyText) {
      return samplePageAssets(parsed.toString());
    }

    const { links, images } = parsePageAssetsHtml(
      page.bodyText,
      parsed.toString(),
    );
    const sameHost = links.filter((href) => {
      try {
        return new URL(href).hostname === parsed.hostname;
      } catch {
        return false;
      }
    });

    const toCheck = sameHost
      .filter((href) => href !== parsed.toString() && href !== page.finalUrl)
      .slice(0, MAX_LINKS);

    const probes: LinkProbe[] = [];
    for (const href of toCheck) {
      try {
        const head = await safeSameHostFetch({
          pageUrl: parsed.toString(),
          targetUrl: href,
          method: "HEAD",
        });
        // Some hosts reject HEAD — fall back once with GET capped
        let status = head.status;
        let ok = head.ok && status < 400;
        if (status === 405 || status === 501) {
          const get = await safeSameHostFetch({
            pageUrl: parsed.toString(),
            targetUrl: href,
            method: "GET",
            maxBytes: 2_048,
          });
          status = get.status;
          ok = get.ok && status < 400;
        }
        probes.push({
          url: href,
          status,
          ok,
          kind: "internal",
        });
      } catch {
        probes.push({
          url: href,
          status: null,
          ok: false,
          kind: "internal",
        });
      }
    }

    const brokenInternal = probes.filter((p) => !p.ok);
    const missingAltCount = images.filter((i) => i.missingAlt).length;
    const lazyLcpRiskCount = images.filter((i) => i.lazyLikelyLcp).length;
    const missingDimensionsCount = images.filter(
      (i) => i.missingDimensions,
    ).length;

    const issues: LiveEvidenceIssue[] = [];
    const passed: PageAssetsReport["passed"] = [];

    if (brokenInternal.length) {
      issues.push({
        id: "live_broken_links",
        title: `${brokenInternal.length} broken internal link${brokenInternal.length === 1 ? "" : "s"}`,
        detail: brokenInternal
          .slice(0, 5)
          .map((l) => `${l.url} (${l.status ?? "fail"})`)
          .join(" · "),
        rankingImpact:
          "Broken internal links waste crawl budget and frustrate visitors.",
        fix: "Repair or remove 404s; update menus and footer links.",
        severity: brokenInternal.length >= 3 ? "error" : "warning",
        status: brokenInternal.length >= 3 ? "fail" : "warn",
      });
    } else if (probes.length) {
      passed.push({
        id: "live_links_pass",
        title: "Internal links checked OK",
        detail: `${probes.length} same-host links returned OK.`,
      });
    }

    if (missingAltCount) {
      issues.push({
        id: "live_image_alt",
        title: `${missingAltCount} image${missingAltCount === 1 ? "" : "s"} missing alt text`,
        detail: images
          .filter((i) => i.missingAlt)
          .slice(0, 4)
          .map((i) => i.src)
          .join(" · "),
        rankingImpact:
          "Missing alt hurts accessibility and image understanding in search.",
        fix: "Add descriptive alt text; empty alt only for pure decoration.",
        severity: missingAltCount >= 3 ? "error" : "warning",
        status: missingAltCount >= 3 ? "fail" : "warn",
      });
    } else if (images.length) {
      passed.push({
        id: "live_image_alt_pass",
        title: "Images include alt text",
        detail: `${images.length} images scanned.`,
      });
    }

    if (lazyLcpRiskCount) {
      issues.push({
        id: "live_image_lazy_lcp",
        title: "Likely LCP image uses loading=lazy",
        detail: images
          .filter((i) => i.lazyLikelyLcp)
          .map((i) => i.src)
          .join(" · "),
        rankingImpact: "Lazy-loading the LCP candidate delays paint.",
        fix: "Remove loading=lazy from the first/hero image; use fetchpriority=high when appropriate.",
        severity: "warning",
        status: "warn",
      });
    }

    if (missingDimensionsCount >= 2) {
      issues.push({
        id: "live_image_dimensions",
        title: `${missingDimensionsCount} images missing width/height`,
        detail: "Missing dimensions often cause CLS when images load.",
        rankingImpact: "Layout shift from late-sized images hurts CLS.",
        fix: "Set width and height (or aspect-ratio) on content images.",
        severity: "warning",
        status: "warn",
      });
    }

    const signals = buildPageSignalsFromHtml({
      html: page.bodyText,
      pageUrl: parsed.toString(),
      headers: page.headers || {},
      mode: "live",
    });
    const snapshot = buildPageSnapshot({
      html: page.bodyText,
      pageUrl: parsed.toString(),
      mode: "live",
    });
    const deepLinkHints = await probeDeepLinks(parsed.toString());
    const aiProfile = buildAiSiteProfile({
      html: page.bodyText,
      pageUrl: parsed.toString(),
      mode: "live",
      deepLinkHints,
    });
    issues.push(...signals.issues, ...aiProfile.issues);
    passed.push(...signals.passed, ...aiProfile.passed);

    return {
      mode: "live",
      linksChecked: probes.length,
      brokenInternal,
      images,
      missingAltCount,
      lazyLcpRiskCount,
      missingDimensionsCount,
      signals,
      snapshot,
      aiProfile,
      issues,
      passed,
    };
  } catch {
    return samplePageAssets(parsed.toString());
  }
}
