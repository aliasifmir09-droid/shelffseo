import { safePublicHttpsFetch } from "@/lib/server/safe-origin-fetch";
import type { LiveEvidenceIssue } from "@/lib/url-test/live-evidence";

export type FeedProduct = {
  id: string;
  title: string;
  price: string | null;
  currency: string | null;
  availability: string | null;
  gtin: string | null;
  link: string | null;
  updatedAt: string | null;
};

export type PageOfferFacts = {
  name: string | null;
  price: string | null;
  currency: string | null;
  availability: string | null;
  sku: string | null;
  gtin: string | null;
};

export type MerchantFeedReport = {
  mode: "live" | "demo";
  feedUrl: string | null;
  format: "acp-json" | "merchant-tsv" | "merchant-csv" | "unknown" | "none";
  productCount: number;
  products: FeedProduct[];
  pageOffer: PageOfferFacts | null;
  parity: {
    priceMatch: boolean | null;
    availabilityMatch: boolean | null;
    notes: string[];
  };
  issues: LiveEvidenceIssue[];
  passed: { id: string; title: string; detail: string }[];
  score: number;
};

function normalizePrice(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const cleaned = String(raw).replace(/[^0-9.]/g, "");
  if (!cleaned) return null;
  const n = Number.parseFloat(cleaned);
  if (Number.isNaN(n)) return null;
  return n.toFixed(2);
}

function normalizeAvailability(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const s = String(raw).toLowerCase();
  if (s.includes("instock") || s.includes("in stock") || s === "in_stock") {
    return "instock";
  }
  if (s.includes("outofstock") || s.includes("out of stock") || s === "out_of_stock") {
    return "outofstock";
  }
  if (s.includes("preorder") || s.includes("pre_order")) return "preorder";
  return s.replace(/\s+/g, "");
}

export function extractPageOfferFacts(html: string): PageOfferFacts | null {
  const scriptRe =
    /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m: RegExpExecArray | null;
  let found: PageOfferFacts | null = null;

  const walk = (node: unknown): void => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) {
      node.forEach(walk);
      return;
    }
    const obj = node as Record<string, unknown>;
    const type = obj["@type"];
    const types = Array.isArray(type) ? type : type ? [type] : [];
    const isProduct = types.some(
      (t) => typeof t === "string" && /product/i.test(t),
    );
    if (isProduct) {
      const offers = obj.offers as Record<string, unknown> | undefined;
      const offer = Array.isArray(offers) ? offers[0] : offers;
      found = {
        name: typeof obj.name === "string" ? obj.name : null,
        price:
          offer && typeof offer.price === "string"
            ? offer.price
            : offer && typeof offer.price === "number"
              ? String(offer.price)
              : null,
        currency:
          offer && typeof offer.priceCurrency === "string"
            ? offer.priceCurrency
            : null,
        availability:
          offer && typeof offer.availability === "string"
            ? offer.availability
            : null,
        sku: typeof obj.sku === "string" ? obj.sku : null,
        gtin:
          typeof obj.gtin === "string"
            ? obj.gtin
            : typeof obj.gtin13 === "string"
              ? obj.gtin13
              : null,
      };
    }
    if (obj["@graph"]) walk(obj["@graph"]);
    for (const v of Object.values(obj)) {
      if (v && typeof v === "object") walk(v);
    }
  };

  while ((m = scriptRe.exec(html))) {
    try {
      walk(JSON.parse(m[1].trim()));
      if (found) return found;
    } catch {
      /* skip */
    }
  }
  return found;
}

function parseAcpJson(body: string): FeedProduct[] {
  try {
    const data = JSON.parse(body) as unknown;
    const items: unknown[] = Array.isArray(data)
      ? data
      : data &&
          typeof data === "object" &&
          Array.isArray((data as { products?: unknown[] }).products)
        ? ((data as { products: unknown[] }).products)
        : data &&
            typeof data === "object" &&
            Array.isArray((data as { items?: unknown[] }).items)
          ? ((data as { items: unknown[] }).items)
          : [data];

    const out: FeedProduct[] = [];
    for (const item of items) {
      if (!item || typeof item !== "object") continue;
      const p = item as Record<string, unknown>;
      const variants = Array.isArray(p.variants) ? p.variants : null;
      const firstVar =
        variants && variants[0] && typeof variants[0] === "object"
          ? (variants[0] as Record<string, unknown>)
          : null;
      const priceObj =
        (firstVar?.price as Record<string, unknown> | undefined) ||
        (p.price as Record<string, unknown> | undefined);
      let price: string | null = null;
      let currency: string | null = null;
      if (priceObj && typeof priceObj.amount === "number") {
        price = (priceObj.amount / 100).toFixed(2);
        currency =
          typeof priceObj.currency === "string" ? priceObj.currency : null;
      } else if (typeof p.price === "string" || typeof p.price === "number") {
        price = String(p.price);
      }
      const id = String(
        p.id || p.sku || firstVar?.id || `item-${out.length + 1}`,
      );
      out.push({
        id,
        title: String(p.title || p.name || id),
        price,
        currency,
        availability: String(
          firstVar?.availability || p.availability || "",
        ) || null,
        gtin: String(p.gtin || firstVar?.gtin || "") || null,
        link: String(p.url || p.link || "") || null,
        updatedAt: String(p.updated_at || p.updatedAt || "") || null,
      });
      if (out.length >= 25) break;
    }
    return out;
  } catch {
    return [];
  }
}

function parseDelimitedFeed(body: string, delimiter: string): FeedProduct[] {
  const lines = body.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return [];
  const headers = lines[0].split(delimiter).map((h) => h.trim().toLowerCase());
  const idx = (name: string) => headers.indexOf(name);
  const idI = idx("id") >= 0 ? idx("id") : idx("item_id");
  const titleI = idx("title");
  const priceI = idx("price");
  const availI = idx("availability");
  const gtinI = idx("gtin");
  const linkI = idx("link");
  const out: FeedProduct[] = [];
  for (const line of lines.slice(1)) {
    const cols = line.split(delimiter);
    if (!cols.length) continue;
    const priceRaw = priceI >= 0 ? cols[priceI] : "";
    const priceParts = priceRaw.trim().split(/\s+/);
    out.push({
      id: (idI >= 0 ? cols[idI] : `row-${out.length + 1}`) || `row-${out.length + 1}`,
      title: (titleI >= 0 ? cols[titleI] : "") || "Untitled",
      price: priceParts[0] || null,
      currency: priceParts[1] || null,
      availability: availI >= 0 ? cols[availI] || null : null,
      gtin: gtinI >= 0 ? cols[gtinI] || null : null,
      link: linkI >= 0 ? cols[linkI] || null : null,
      updatedAt: null,
    });
    if (out.length >= 25) break;
  }
  return out;
}

function scoreAndIssues(
  products: FeedProduct[],
  pageOffer: PageOfferFacts | null,
  format: MerchantFeedReport["format"],
): Pick<
  MerchantFeedReport,
  "issues" | "passed" | "parity" | "score"
> {
  const issues: LiveEvidenceIssue[] = [];
  const passed: MerchantFeedReport["passed"] = [];
  const notes: string[] = [];

  if (!products.length) {
    issues.push({
      id: "feed_file_empty",
      title: "Feed URL returned no parseable products",
      detail: `Format detected: ${format}.`,
      rankingImpact:
        "Without a readable product feed, ChatGPT Shopping / Merchant agents skip catalog coverage.",
      fix: "Provide ACP JSON or Google Merchant TSV/CSV with id, title, price, availability.",
      severity: "error",
      status: "fail",
    });
  } else {
    passed.push({
      id: "feed_file_pass",
      title: "Product feed parsed",
      detail: `${products.length} products · format ${format}`,
    });
  }

  const missingGtin = products.filter((p) => !p.gtin).length;
  if (products.length && missingGtin === products.length) {
    issues.push({
      id: "feed_file_gtin",
      title: "No GTINs in feed sample",
      detail: "First products lack gtin — weak Merchant / ChatGPT matching.",
      rankingImpact: "Missing identifiers reduce product matching confidence.",
      fix: "Import real GTINs — never invent barcodes.",
      severity: "warning",
      status: "warn",
    });
  }

  const missingUpdated = products.filter((p) => !p.updatedAt).length;
  if (products.length && missingUpdated === products.length && format === "acp-json") {
    issues.push({
      id: "feed_file_freshness",
      title: "No updated_at on ACP products",
      detail: "Freshness timestamps missing in feed objects.",
      rankingImpact: "Stale feeds fail agent checkout trust.",
      fix: "Emit updated_at on each product/variant.",
      severity: "warning",
      status: "warn",
    });
  }

  let priceMatch: boolean | null = null;
  let availabilityMatch: boolean | null = null;

  if (products.length && pageOffer) {
    const feed = products[0];
    const fp = normalizePrice(feed.price);
    const pp = normalizePrice(pageOffer.price);
    if (fp && pp) {
      priceMatch = fp === pp;
      notes.push(
        priceMatch
          ? `Price match: ${fp}`
          : `Price mismatch feed ${fp} vs page ${pp}`,
      );
      if (!priceMatch) {
        issues.push({
          id: "feed_page_price_parity",
          title: "Feed vs page price mismatch",
          detail: `Feed ${fp} · page schema ${pp}`,
          rankingImpact:
            "Agents drop products when feed and PDP disagree on price.",
          fix: "Bind feed and Product Offer.price to the same catalog source.",
          severity: "error",
          status: "fail",
        });
      } else {
        passed.push({
          id: "feed_page_price_pass",
          title: "Feed ↔ page price parity",
          detail: fp,
        });
      }
    } else {
      notes.push("Could not compare prices (missing on feed or page schema).");
    }

    const fa = normalizeAvailability(feed.availability);
    const pa = normalizeAvailability(pageOffer.availability);
    if (fa && pa) {
      availabilityMatch = fa === pa;
      notes.push(
        availabilityMatch
          ? `Availability match: ${fa}`
          : `Availability mismatch feed ${fa} vs page ${pa}`,
      );
      if (!availabilityMatch) {
        issues.push({
          id: "feed_page_stock_parity",
          title: "Feed vs page availability mismatch",
          detail: `Feed ${fa} · page ${pa}`,
          rankingImpact:
            "Stock mismatches cause failed agent purchases.",
          fix: "Lock Offer.availability and feed availability to live inventory.",
          severity: "error",
          status: "fail",
        });
      } else {
        passed.push({
          id: "feed_page_stock_pass",
          title: "Feed ↔ page availability parity",
          detail: fa,
        });
      }
    }
  } else if (products.length && !pageOffer) {
    notes.push("Page has no Product/Offer JSON-LD to compare against the feed.");
    issues.push({
      id: "feed_page_schema_missing",
      title: "Cannot run parity — page missing Product schema",
      detail: "Feed parsed, but page JSON-LD Offer not found.",
      rankingImpact: "Agents need matching facts on page and in feed.",
      fix: "Add Product + Offer JSON-LD on the PDP, then re-run with the same feed URL.",
      severity: "warning",
      status: "warn",
    });
  }

  const fails = issues.filter((i) => i.status === "fail").length;
  const warns = issues.filter((i) => i.status === "warn").length;
  const score = products.length
    ? Math.max(28, 100 - fails * 18 - warns * 8)
    : 28;

  return {
    issues,
    passed,
    parity: { priceMatch, availabilityMatch, notes },
    score,
  };
}

export function sampleMerchantFeedReport(pageUrl: string): MerchantFeedReport {
  const products: FeedProduct[] = [
    {
      id: "SKU-DEMO-1",
      title: "Sample trail shoe",
      price: "129.00",
      currency: "USD",
      availability: "in_stock",
      gtin: null,
      link: pageUrl,
      updatedAt: null,
    },
  ];
  const pageOffer: PageOfferFacts = {
    name: "Sample trail shoe",
    price: "139.00",
    currency: "USD",
    availability: "https://schema.org/InStock",
    sku: "SKU-DEMO-1",
    gtin: null,
  };
  const scored = scoreAndIssues(products, pageOffer, "acp-json");
  return {
    mode: "demo",
    feedUrl: null,
    format: "acp-json",
    productCount: products.length,
    products,
    pageOffer,
    ...scored,
  };
}

export async function collectMerchantFeed(input: {
  pageUrl: string;
  feedUrl?: string | null;
  pageHtml?: string | null;
}): Promise<MerchantFeedReport> {
  const pageOffer = input.pageHtml
    ? extractPageOfferFacts(input.pageHtml)
    : null;

  const feedUrl = input.feedUrl?.trim() || null;
  if (!feedUrl) {
    return {
      mode: "live",
      feedUrl: null,
      format: "none",
      productCount: 0,
      products: [],
      pageOffer,
      parity: {
        priceMatch: null,
        availabilityMatch: null,
        notes: [
          "Paste a public Merchant TSV/CSV or ACP JSON feed URL to run live parity.",
        ],
      },
      issues: [
        {
          id: "feed_file_missing",
          title: "No merchant/ACP feed URL provided",
          detail:
            "Optional: add your Google Merchant or ACP product feed URL for live parse + parity.",
          rankingImpact:
            "Without a feed file, ChatGPT Shopping / Merchant coverage stays unknown.",
          fix: "Host a public HTTPS feed and paste the URL into the free report.",
          severity: "notice",
          status: "warn",
        },
      ],
      passed: pageOffer
        ? [
            {
              id: "page_offer_present",
              title: "Page Product/Offer schema found",
              detail: `${pageOffer.name || "Product"} · ${pageOffer.price || "?"} ${pageOffer.currency || ""}`,
            },
          ]
        : [],
      score: pageOffer ? 55 : 40,
    };
  }

  try {
    const fetched = await safePublicHttpsFetch({ url: feedUrl });
    if (!fetched.ok || !fetched.bodyText.trim()) {
      return {
        mode: "live",
        feedUrl,
        format: "unknown",
        productCount: 0,
        products: [],
        pageOffer,
        parity: {
          priceMatch: null,
          availabilityMatch: null,
          notes: [`Feed fetch HTTP ${fetched.status}`],
        },
        issues: [
          {
            id: "feed_file_unreachable",
            title: "Feed URL unreachable",
            detail: `HTTP ${fetched.status} for ${fetched.finalUrl}`,
            rankingImpact: "Agents cannot ingest an unreachable feed.",
            fix: "Publish the feed over public HTTPS without auth walls.",
            severity: "error",
            status: "fail",
          },
        ],
        passed: [],
        score: 28,
      };
    }

    const body = fetched.bodyText.trim();
    let format: MerchantFeedReport["format"] = "unknown";
    let products: FeedProduct[] = [];

    if (body.startsWith("{") || body.startsWith("[")) {
      products = parseAcpJson(body);
      format = products.length ? "acp-json" : "unknown";
    } else if (body.includes("\t") || /^id\t/i.test(body)) {
      products = parseDelimitedFeed(body, "\t");
      format = products.length ? "merchant-tsv" : "unknown";
    } else if (body.includes(",") && /title/i.test(body.split("\n")[0] || "")) {
      products = parseDelimitedFeed(body, ",");
      format = products.length ? "merchant-csv" : "unknown";
    }

    const scored = scoreAndIssues(products, pageOffer, format);
    return {
      mode: "live",
      feedUrl: fetched.finalUrl,
      format,
      productCount: products.length,
      products,
      pageOffer,
      ...scored,
    };
  } catch (err) {
    return {
      mode: "live",
      feedUrl,
      format: "unknown",
      productCount: 0,
      products: [],
      pageOffer,
      parity: {
        priceMatch: null,
        availabilityMatch: null,
        notes: [err instanceof Error ? err.message : "Feed fetch failed"],
      },
      issues: [
        {
          id: "feed_file_blocked",
          title: "Feed URL blocked or failed SSRF-safe fetch",
          detail: err instanceof Error ? err.message : "Fetch failed",
          rankingImpact: "Private or invalid feed hosts cannot be audited.",
          fix: "Use a public HTTPS feed on a non-private host.",
          severity: "error",
          status: "fail",
        },
      ],
      passed: [],
      score: 28,
    };
  }
}
