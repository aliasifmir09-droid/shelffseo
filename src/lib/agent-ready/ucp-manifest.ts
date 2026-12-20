import type {
  AgentReadyPatch,
  AgentReadinessCheck,
} from "@/lib/agent-ready/types";

/**
 * Sample-mode /.well-known/ucp structural check.
 * Validates the fields an agent expects on a UCP merchant profile without
 * inventing signing keys, payment handlers, or endpoint URLs.
 *
 * Spec surface: ucp.version, services, capabilities, payment_handlers,
 * plus keys (public JWKs). Transports: REST | MCP | A2A | embedded.
 * Merchant remains Merchant of Record.
 */

export type UcpTransport = "rest" | "mcp" | "a2a" | "embedded";

export type UcpProfileCandidate = {
  ucp?: {
    version?: string;
    services?: Record<
      string,
      {
        version?: string;
        rest?: { endpoint?: string | null };
        mcp?: { endpoint?: string | null };
        a2a?: { endpoint?: string | null };
        embedded?: { enabled?: boolean };
      }
    >;
    capabilities?: {
      shopping?: boolean;
      checkout?: boolean;
      cart_handoff?: boolean;
      native_checkout?: boolean;
    };
    payment_handlers?: Array<{ id?: string | null; note?: string }>;
  };
  keys?: Array<{ kty?: string; kid?: string; n?: string; e?: string }> | null;
};

export type UcpManifestScanResult = {
  present: boolean;
  checks: AgentReadinessCheck[];
  /** Structural gaps that should drive patches */
  gaps: string[];
  patch: AgentReadyPatch;
};

const UCP_VERSION = "2026-01-11";
const SHOPPING_SERVICE = "dev.ucp.shopping";

/** Empty / missing profile — what sample mode assumes until a live fetch exists. */
export function emptyUcpCandidate(): UcpProfileCandidate {
  return {};
}

type UcpShoppingService = NonNullable<
  NonNullable<UcpProfileCandidate["ucp"]>["services"]
>[string];

function hasTransport(service: UcpShoppingService | undefined): boolean {
  if (!service) return false;
  return Boolean(
    service.rest?.endpoint ||
      service.mcp?.endpoint ||
      service.a2a?.endpoint ||
      service.embedded?.enabled,
  );
}

/**
 * Inspect a parsed /.well-known/ucp body (or {} when missing) and emit
 * readiness checks + a create/modify patch. Never fills real keys or PSP IDs.
 */
export function scanUcpManifest(input: {
  hostname: string;
  originHint: string;
  profile: UcpProfileCandidate | null;
  live?: boolean;
  httpStatus?: number | null;
}): UcpManifestScanResult {
  const profile = input.profile || emptyUcpCandidate();
  const present = Boolean(profile.ucp && typeof profile.ucp === "object");
  const ucp = profile.ucp;
  const gaps: string[] = [];
  const checks: AgentReadinessCheck[] = [];

  if (!present) {
    gaps.push("missing_ucp_root");
    checks.push({
      id: "ucp_manifest",
      pillar: "protocol_discovery",
      status: "fail",
      severity: "high",
      summary: "Missing /.well-known/ucp discovery manifest.",
      evidence: input.live
        ? `GET https://${input.hostname}/.well-known/ucp returned ${input.httpStatus ?? "no response"} or an empty body.`
        : `GET https://${input.hostname}/.well-known/ucp returned 404 or empty body (sample mode).`,
      recommendedFix:
        "Create public/.well-known/ucp declaring shopping capabilities and endpoints.",
    });
  } else {
    checks.push({
      id: "ucp_manifest",
      pillar: "protocol_discovery",
      status: "pass",
      severity: "low",
      summary: "/.well-known/ucp root object present.",
      evidence: "Parsed JSON with ucp key.",
      recommendedFix: "No change required.",
    });
  }

  const versionOk = Boolean(ucp?.version);
  if (!versionOk) gaps.push("missing_version");
  checks.push({
    id: "ucp_version",
    pillar: "protocol_discovery",
    status: versionOk ? "pass" : "fail",
    severity: "high",
    summary: versionOk
      ? `UCP version declared (${ucp?.version}).`
      : "ucp.version missing — agents cannot negotiate protocol revision.",
    evidence: versionOk
      ? `ucp.version = ${ucp?.version}`
      : "Expected ucp.version (e.g. 2026-01-11).",
    recommendedFix: versionOk
      ? "No change required."
      : `Set ucp.version to "${UCP_VERSION}" (or your supported revision).`,
  });

  const shopping = ucp?.services?.[SHOPPING_SERVICE];
  const servicesOk = Boolean(shopping);
  const transportOk = servicesOk && hasTransport(shopping);
  if (!servicesOk) gaps.push("missing_shopping_service");
  if (servicesOk && !transportOk) gaps.push("missing_transport");

  checks.push({
    id: "ucp_services",
    pillar: "protocol_discovery",
    status: servicesOk && transportOk ? "pass" : "fail",
    severity: "high",
    summary:
      servicesOk && transportOk
        ? "Shopping service declares at least one transport (REST/MCP/A2A/embedded)."
        : "dev.ucp.shopping service or transport endpoint missing.",
    evidence: servicesOk
      ? `services["${SHOPPING_SERVICE}"] present; transport=${transportOk ? "declared" : "missing"}`
      : `Expected services["${SHOPPING_SERVICE}"] with rest|mcp|a2a|embedded.`,
    recommendedFix:
      "Declare shopping service transports from verified store config — leave endpoint null + TODO if unknown.",
  });

  const caps = ucp?.capabilities;
  const capsOk = Boolean(
    caps &&
      (caps.shopping ||
        caps.checkout ||
        caps.cart_handoff ||
        caps.native_checkout),
  );
  if (!capsOk) gaps.push("missing_capabilities");
  checks.push({
    id: "ucp_capabilities",
    pillar: "checkout",
    status: capsOk ? "pass" : "warn",
    severity: "medium",
    summary: capsOk
      ? "UCP capabilities declare shopping/checkout/cart handoff surface."
      : "ucp.capabilities missing — agents cannot tell native checkout vs cart handoff.",
    evidence: capsOk
      ? `capabilities=${JSON.stringify(caps)}`
      : "Expected capabilities.shopping / checkout / cart_handoff / native_checkout.",
    recommendedFix:
      "Declare capabilities that match real storefront flows; merchant stays Merchant of Record.",
  });

  const handlers = ucp?.payment_handlers;
  const handlersListed = Array.isArray(handlers) && handlers.length > 0;
  const handlersBound =
    handlersListed &&
    handlers!.some((h) => typeof h.id === "string" && h.id.length > 0);
  if (!handlersBound) gaps.push("missing_payment_handlers");
  checks.push({
    id: "payment_handlers",
    pillar: "payments",
    status: handlersBound ? "pass" : "fail",
    severity: "high",
    summary: handlersBound
      ? "payment_handlers declare bound PSP handler IDs."
      : "Payment handlers not declared — never invent PSP IDs.",
    evidence: handlersListed
      ? `payment_handlers length=${handlers!.length}; bound=${handlersBound}`
      : "payment_handlers[] empty or absent.",
    recommendedFix:
      "Bind payment_handlers to real PSP handler IDs from store config; keep TODO stubs until provisioned.",
  });

  const keys = profile.keys;
  const keysOk = Array.isArray(keys) && keys.length > 0;
  if (!keysOk) gaps.push("missing_keys");
  checks.push({
    id: "ucp_signing_keys",
    pillar: "protocol_discovery",
    status: keysOk ? "pass" : "fail",
    severity: "high",
    summary: keysOk
      ? "Public JWK verification keys present."
      : "Signing keys / JWKs not declared — agents cannot verify merchant assertions.",
    evidence: keysOk
      ? `keys length=${keys!.length}`
      : "keys absent or empty — leave null + TODO; never invent key material.",
    recommendedFix:
      "Publish merchant JWKs when keys exist in secrets manager; omit until then.",
  });

  const needsCreate = !present;
  const patch: AgentReadyPatch = {
    filePath: "public/.well-known/ucp",
    action: needsCreate ? "create" : "modify",
    boundProps: [],
    missingDataTodos: [
      "Confirm production REST/MCP/A2A base URL before enabling live checkout.",
      "TODO: bind real PSP payment handler IDs from store config — never invent keys.",
      "TODO: publish merchant JWKS when keys exist in secrets manager.",
    ],
    beforeCode: present
      ? `${JSON.stringify(profile, null, 2)}\n`
      : "",
    afterCode: buildUcpManifestBoilerplate(input.originHint),
  };

  return { present, checks, gaps, patch };
}

/** Reviewable boilerplate — endpoints/handlers/keys stay TODO, not invented. */
export function buildUcpManifestBoilerplate(originHint: string): string {
  const origin = originHint.replace(/\/$/, "") || "https://store.example.com";
  return `{
  "ucp": {
    "version": "${UCP_VERSION}",
    "services": {
      "${SHOPPING_SERVICE}": {
        "version": "${UCP_VERSION}",
        "rest": {
          "endpoint": null
        },
        "mcp": {
          "endpoint": null
        },
        "a2a": {
          "endpoint": null
        },
        "embedded": {
          "enabled": false
        }
      }
    },
    "capabilities": {
      "shopping": true,
      "checkout": true,
      "cart_handoff": true,
      "native_checkout": false
    },
    "payment_handlers": [
      {
        "id": null,
        "note": "TODO: bind to real PSP handler ID from store config — merchant remains Merchant of Record"
      }
    ]
  },
  "keys": null,
  "_shelfseo": {
    "origin_hint": "${origin}",
    "note": "Fill rest/mcp/a2a endpoints from verified store config only. Never invent signing keys."
  }
}
`;
}

/** Sample-mode scan: treat profile as missing for arbitrary storefront URLs. */
export function sampleUcpManifestScan(url: string): UcpManifestScanResult {
  let hostname = "store.example.com";
  let origin = "https://store.example.com";
  try {
    const parsed = new URL(url);
    hostname = parsed.hostname;
    origin = parsed.origin;
  } catch {
    // keep defaults
  }
  return scanUcpManifest({
    hostname,
    originHint: origin,
    profile: null,
  });
}
