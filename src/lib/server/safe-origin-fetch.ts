import dns from "node:dns/promises";
import http from "node:http";
import https from "node:https";
import net from "node:net";
import zlib from "node:zlib";

const ALLOWED_PATHS = new Set([
  "/robots.txt",
  "/sitemap.xml",
  "/sitemap_index.xml",
  "/llms.txt",
  "/.well-known/ucp",
  "/.well-known/apple-app-site-association",
  "/.well-known/assetlinks.json",
  "/apple-app-site-association",
]);

const MAX_BYTES = 256_000;
const TIMEOUT_MS = 8_000;
const MAX_REDIRECTS = 3;

function isBlockedIp(ip: string): boolean {
  if (net.isIP(ip) === 0) return true;
  const lower = ip.toLowerCase();
  if (lower === "::1" || lower === "0.0.0.0") return true;
  if (lower.startsWith("fc") || lower.startsWith("fd") || lower.startsWith("fe80")) {
    return true;
  }
  if (ip.includes(":")) {
    // Block IPv4-mapped private ranges coarsely
    if (lower.includes(".")) {
      const mapped = lower.split(":").pop() || "";
      return isBlockedIp(mapped);
    }
    return false;
  }
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n))) return true;
  const [a, b] = parts;
  if (a === 10) return true;
  if (a === 127) return true;
  if (a === 0) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
  if (a >= 224) return true; // multicast / reserved
  return false;
}

async function assertPublicHostname(hostname: string): Promise<void> {
  const host = hostname.toLowerCase();
  if (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host === "metadata.google.internal"
  ) {
    throw new Error("Blocked hostname");
  }
  if (net.isIP(host)) {
    if (isBlockedIp(host)) throw new Error("Blocked IP");
    return;
  }
  const records = await dns.lookup(host, { all: true, verbatim: true });
  if (!records.length) throw new Error("DNS lookup failed");
  for (const record of records) {
    if (isBlockedIp(record.address)) {
      throw new Error("Blocked resolved IP");
    }
  }
}

/** www and the bare domain are the same site. Other hosts stay blocked. */
export function sameSiteHost(left: string, right: string): boolean {
  const normalize = (host: string) =>
    host.toLowerCase().replace(/\.$/, "").replace(/^www\./, "");
  return normalize(left) === normalize(right);
}

function assertAllowedUrl(raw: string, expectedHost: string): URL {
  const url = new URL(raw);
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("Only http/https allowed");
  }
  if (url.username || url.password) throw new Error("Credentials not allowed");
  if (url.port && url.port !== "80" && url.port !== "443") {
    throw new Error("Non-standard ports blocked");
  }
  if (!sameSiteHost(url.hostname, expectedHost)) {
    throw new Error("Cross-host redirect blocked");
  }
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const normalized =
    path === "/" ? url.pathname : path.endsWith("/") ? path.slice(0, -1) : path;
  // Allow exact allowlist paths (with or without trailing slash already normalized)
  const candidate = normalized.toLowerCase();
  const ok = [...ALLOWED_PATHS].some(
    (p) => candidate === p || candidate === `${p}/`,
  );
  if (!ok) throw new Error("Path not allowlisted");
  return url;
}

export type SafeFetchResult = {
  ok: boolean;
  status: number;
  finalUrl: string;
  contentType: string;
  bodyText: string;
  truncated: boolean;
  headers: Record<string, string>;
};

function collectResponseHeaders(res: Response): Record<string, string> {
  const out: Record<string, string> = {};
  res.headers.forEach((value, key) => {
    out[key.toLowerCase()] = value;
  });
  return out;
}

/** Fetch only the public address that was already checked for this hostname. */
async function pinnedFetch(
  rawUrl: string,
  init: { method: "GET" | "HEAD"; signal: AbortSignal; headers: Record<string, string> },
): Promise<Response> {
  const url = new URL(rawUrl);
  const records = await dns.lookup(url.hostname, { all: true, verbatim: true });
  if (!records.length) throw new Error("DNS lookup failed");
  for (const record of records) {
    if (isBlockedIp(record.address)) throw new Error("Blocked resolved IP");
  }
  const pinned = records[0];
  const transport = url.protocol === "https:" ? https : http;

  return await new Promise<Response>((resolve, reject) => {
    const request = transport.request(
      {
        protocol: url.protocol,
        hostname: url.hostname,
        servername: url.hostname,
        port: url.port || (url.protocol === "https:" ? 443 : 80),
        path: `${url.pathname}${url.search}`,
        method: init.method,
        headers: init.headers,
        lookup: (_hostname, options, callback) => {
          const family = pinned.family === 6 ? 6 : 4;
          if (options.all) {
            callback(null, [{ address: pinned.address, family }]);
            return;
          }
          callback(null, pinned.address, family);
        },
      },
      (response) => {
        const chunks: Buffer[] = [];
        let received = 0;
        let truncated = false;
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          const headers = new Headers();
          for (const [key, value] of Object.entries(response.headers)) {
            if (typeof value === "string") headers.set(key, value);
            else if (Array.isArray(value)) headers.set(key, value.join(", "));
          }
          try {
            const raw = Buffer.concat(chunks);
            const encodingHeader = response.headers["content-encoding"];
            const encoding = (
              Array.isArray(encodingHeader) ? encodingHeader[0] : encodingHeader || ""
            ).toLowerCase();
            const body =
              truncated && encoding
                ? raw
                : encoding === "gzip" || encoding === "x-gzip"
                  ? zlib.gunzipSync(raw)
                  : encoding === "deflate"
                    ? zlib.inflateSync(raw)
                    : encoding === "br"
                      ? zlib.brotliDecompressSync(raw)
                      : raw;
            if (encoding && !truncated) {
              headers.delete("content-encoding");
              headers.delete("content-length");
            }
            resolve(
              new Response(body, {
                status: response.statusCode || 502,
                headers,
              }),
            );
          } catch (error) {
            reject(error);
          }
        };
        response.on("data", (chunk) => {
          if (truncated) return;
          received += chunk.length;
          if (received > 2_000_000) {
            truncated = true;
            const keep = chunk.length - (received - 2_000_000);
            if (keep > 0) chunks.push(Buffer.from(chunk.subarray(0, keep)));
            response.destroy();
            finish();
            return;
          }
          chunks.push(Buffer.from(chunk));
        });
        response.on("end", finish);
        response.on("close", finish);
      },
    );
    const abort = () => request.destroy(new Error("The request timed out."));
    if (init.signal.aborted) abort();
    else init.signal.addEventListener("abort", abort, { once: true });
    request.on("error", reject);
    request.end();
  });
}

/**
 * SSRF-safe GET for a small allowlist of discovery paths on the submitted host only.
 * Resolves DNS, blocks private/link-local/metadata IPs, caps redirects/body/time.
 */
export async function safeOriginPathFetch(input: {
  pageUrl: string;
  path: string;
}): Promise<SafeFetchResult> {
  const page = new URL(input.pageUrl);
  if (page.protocol !== "http:" && page.protocol !== "https:") {
    throw new Error("Invalid page URL");
  }
  const expectedHost = page.hostname;
  await assertPublicHostname(expectedHost);

  let current = new URL(input.path, `${page.protocol}//${expectedHost}`);
  assertAllowedUrl(current.toString(), expectedHost);

  for (let i = 0; i <= MAX_REDIRECTS; i += 1) {
    await assertPublicHostname(current.hostname);
    assertAllowedUrl(current.toString(), expectedHost);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await pinnedFetch(current.toString(), {
        method: "GET",
        signal: controller.signal,
        headers: {
          "User-Agent": "ShelfSEO-LiveEvidence/1.0 (+https://www.shelfseo.com)",
          Accept: "text/plain,text/*,application/xml,application/json,*/*",
        },
      });

      if ([301, 302, 303, 307, 308].includes(res.status)) {
        const loc = res.headers.get("location");
        if (!loc) {
          return {
            ok: false,
            status: res.status,
            finalUrl: current.toString(),
            contentType: res.headers.get("content-type") || "",
            bodyText: "",
            truncated: false,
            headers: collectResponseHeaders(res),
          };
        }
        const next = new URL(loc, current);
        current = next;
        continue;
      }

      const contentType = res.headers.get("content-type") || "";
      const buf = new Uint8Array(await res.arrayBuffer());
      const truncated = buf.byteLength > MAX_BYTES;
      const slice = truncated ? buf.slice(0, MAX_BYTES) : buf;
      const bodyText = new TextDecoder("utf-8", { fatal: false }).decode(slice);

      return {
        ok: res.ok,
        status: res.status,
        finalUrl: current.toString(),
        contentType,
        bodyText,
        truncated,
        headers: collectResponseHeaders(res),
      };
    } finally {
      clearTimeout(timer);
    }
  }

  throw new Error("Too many redirects");
}

function assertSameHostUrl(raw: string, expectedHost: string): URL {
  const url = new URL(raw);
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("Only http/https allowed");
  }
  if (url.username || url.password) throw new Error("Credentials not allowed");
  if (url.port && url.port !== "80" && url.port !== "443") {
    throw new Error("Non-standard ports blocked");
  }
  if (!sameSiteHost(url.hostname, expectedHost)) {
    throw new Error("Cross-host blocked");
  }
  return url;
}

/**
 * SSRF-safe GET of a same-host URL (any path). Used for page HTML parse.
 * Blocks private DNS, cross-host redirects, credentials, and caps body size.
 */
export async function safeSameHostFetch(input: {
  pageUrl: string;
  targetUrl?: string;
  method?: "GET" | "HEAD";
  maxBytes?: number;
}): Promise<SafeFetchResult> {
  const page = new URL(input.pageUrl);
  if (page.protocol !== "http:" && page.protocol !== "https:") {
    throw new Error("Invalid page URL");
  }
  const expectedHost = page.hostname;
  await assertPublicHostname(expectedHost);

  let current = new URL(input.targetUrl || page.toString());
  assertSameHostUrl(current.toString(), expectedHost);

  const method = input.method || "GET";
  const maxBytes = input.maxBytes ?? MAX_BYTES;

  for (let i = 0; i <= MAX_REDIRECTS; i += 1) {
    await assertPublicHostname(current.hostname);
    assertSameHostUrl(current.toString(), expectedHost);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await pinnedFetch(current.toString(), {
        method,
        signal: controller.signal,
        headers: {
          "User-Agent": "ShelfSEO-PageAssets/1.0 (+https://www.shelfseo.com)",
          Accept: "text/html,application/xhtml+xml,text/*,*/*",
        },
      });

      if ([301, 302, 303, 307, 308].includes(res.status)) {
        const loc = res.headers.get("location");
        if (!loc) {
          return {
            ok: false,
            status: res.status,
            finalUrl: current.toString(),
            contentType: res.headers.get("content-type") || "",
            bodyText: "",
            truncated: false,
            headers: collectResponseHeaders(res),
          };
        }
        current = new URL(loc, current);
        continue;
      }

      if (method === "HEAD") {
        return {
          ok: res.ok || res.status === 405,
          status: res.status,
          finalUrl: current.toString(),
          contentType: res.headers.get("content-type") || "",
          bodyText: "",
          truncated: false,
          headers: collectResponseHeaders(res),
        };
      }

      const contentType = res.headers.get("content-type") || "";
      const buf = new Uint8Array(await res.arrayBuffer());
      const truncated = buf.byteLength > maxBytes;
      const slice = truncated ? buf.slice(0, maxBytes) : buf;
      const bodyText = new TextDecoder("utf-8", { fatal: false }).decode(slice);

      return {
        ok: res.ok,
        status: res.status,
        finalUrl: current.toString(),
        contentType,
        bodyText,
        truncated,
        headers: collectResponseHeaders(res),
      };
    } finally {
      clearTimeout(timer);
    }
  }

  throw new Error("Too many redirects");
}

/**
 * SSRF-safe GET of any user-submitted public https URL (e.g. Merchant/ACP feed).
 * Blocks private DNS, credentials, non-http(s), and caps body size.
 */
export async function safePublicHttpsFetch(input: {
  url: string;
  maxBytes?: number;
}): Promise<SafeFetchResult> {
  let current = new URL(input.url);
  if (current.protocol !== "https:" && current.protocol !== "http:") {
    throw new Error("Only http/https allowed");
  }
  if (current.username || current.password) throw new Error("Credentials not allowed");
  if (current.port && current.port !== "80" && current.port !== "443") {
    throw new Error("Non-standard ports blocked");
  }
  await assertPublicHostname(current.hostname);

  const maxBytes = input.maxBytes ?? 512_000;

  for (let i = 0; i <= MAX_REDIRECTS; i += 1) {
    await assertPublicHostname(current.hostname);
    if (current.protocol !== "https:" && current.protocol !== "http:") {
      throw new Error("Only http/https allowed");
    }
    if (current.username || current.password) throw new Error("Credentials not allowed");

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await pinnedFetch(current.toString(), {
        method: "GET",
        signal: controller.signal,
        headers: {
          "User-Agent": "ShelfSEO-FeedParse/1.0 (+https://www.shelfseo.com)",
          Accept: "application/json,text/csv,text/tab-separated-values,text/plain,*/*",
        },
      });

      if ([301, 302, 303, 307, 308].includes(res.status)) {
        const loc = res.headers.get("location");
        if (!loc) {
          return {
            ok: false,
            status: res.status,
            finalUrl: current.toString(),
            contentType: res.headers.get("content-type") || "",
            bodyText: "",
            truncated: false,
            headers: collectResponseHeaders(res),
          };
        }
        current = new URL(loc, current);
        continue;
      }

      const contentType = res.headers.get("content-type") || "";
      const buf = new Uint8Array(await res.arrayBuffer());
      const truncated = buf.byteLength > maxBytes;
      const slice = truncated ? buf.slice(0, maxBytes) : buf;
      const bodyText = new TextDecoder("utf-8", { fatal: false }).decode(slice);

      return {
        ok: res.ok,
        status: res.status,
        finalUrl: current.toString(),
        contentType,
        bodyText,
        truncated,
        headers: collectResponseHeaders(res),
      };
    } finally {
      clearTimeout(timer);
    }
  }

  throw new Error("Too many redirects");
}

export function isFictionalOrDemoHost(hostname: string): boolean {
  const h = hostname.toLowerCase();
  return (
    h.endsWith(".example") ||
    h === "example.com" ||
    h.endsWith(".example.com") ||
    h === "localhost" ||
    h.includes("northline") ||
    h.includes("lumina-digital")
  );
}
