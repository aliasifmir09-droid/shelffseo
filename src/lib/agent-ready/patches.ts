import type { AgentReadyPatch } from "@/lib/agent-ready/types";
import type { CodePatch } from "@/lib/audit/types";
import { buildUcpManifestBoilerplate } from "@/lib/agent-ready/ucp-manifest";
import { meridianTrailShoe as product } from "@/lib/fixtures/storefront-product";

const storeOrigin = "https://shop.northline.example";

/** Agent-ready protocol + schema patches — commercial fields stay prop-bound. */
export const agentReadyPatches: AgentReadyPatch[] = [
  {
    filePath: "public/.well-known/ucp",
    action: "create",
    boundProps: [],
    missingDataTodos: [
      "Confirm production REST/MCP/A2A base URL before enabling live checkout.",
      "TODO: bind real PSP payment handler IDs from store config — never invent keys.",
      "TODO: publish merchant JWKS when keys exist in secrets manager.",
    ],
    beforeCode: "",
    afterCode: buildUcpManifestBoilerplate(storeOrigin),
  },
  {
    filePath: "app/products/[slug]/page.tsx",
    action: "modify",
    boundProps: [
      "product.name",
      "product.sku",
      "product.price",
      "product.currency",
      "product.availability",
    ],
    missingDataTodos: [
      "TODO: Bind verified store returnWindowDays from catalog/policy config before adding return policy schema.",
    ],
    beforeCode: `export default function ProductPage({ product }: { product: Product }) {
  return <main><h1>{product.name}</h1></main>;
}
`,
    afterCode: `export default function ProductPage({ product }: { product: Product }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: product.currency,
      availability:
        product.availability === "InStock"
          ? "https://schema.org/InStock"
          : product.availability === "PreOrder"
            ? "https://schema.org/PreOrder"
            : "https://schema.org/OutOfStock",
    },
  };
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1>{product.name}</h1>
      <p>
        {product.currency} {product.price}
      </p>
    </main>
  );
}
`,
  },
  {
    filePath: "app/policies/shipping/page.tsx",
    action: "modify",
    boundProps: ["product.shippingEstimate", "product.currency"],
    missingDataTodos: [
      "TODO: bind real shipping rate from policy CMS — do not invent.",
      "TODO: Bind verified store returnWindowDays from catalog/policy config before adding return policy schema.",
    ],
    beforeCode: `export default function ShippingPolicy() {
  return <main><h1>Shipping</h1><p>See checkout for details.</p></main>;
}
`,
    afterCode: `import { meridianTrailShoe as product } from "@/lib/fixtures/storefront-product";

export default function ShippingPolicy() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "OfferShippingDetails",
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      handlingTime: {
        "@type": "QuantitativeValue",
        minValue: 2,
        maxValue: 4,
        unitCode: "DAY",
      },
    },
    shippingRate: {
      "@type": "MonetaryAmount",
      value: null,
      currency: product.currency,
    },
  };

  return (
    <main>
      <h1>Shipping & returns</h1>
      <section>
        <h2>Shipping</h2>
        <p>Standard delivery: {product.shippingEstimate}.</p>
      </section>
      <section>
        <h2>Returns</h2>
        <p>
          Return window: not declared in catalog props — add returnWindowDays
          before agents can quote it.
        </p>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
`,
  },
  {
    filePath: "middleware.ts",
    action: "modify",
    boundProps: [],
    missingDataTodos: [
      "TODO: keep existing bot protection for unverified traffic (CDN rules).",
    ],
    beforeCode: `import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  if (request.headers.get("user-agent")?.includes("bot")) {
    return new NextResponse("Forbidden", { status: 403 });
  }
  return NextResponse.next();
}
`,
    afterCode: `import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const VERIFIED_SHOPPING_AGENTS = [
  "ChatGPT-User",
  "Claude-User",
  "PerplexityBot",
  "Google-Extended",
];

export function middleware(request: NextRequest) {
  const ua = request.headers.get("user-agent") || "";
  const isVerifiedAgent = VERIFIED_SHOPPING_AGENTS.some((token) =>
    ua.includes(token),
  );

  if (isVerifiedAgent) {
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/products/:path*", "/cart", "/checkout", "/.well-known/ucp"],
};
`,
  },
];

const PATCH_BY_CHECK: Record<string, string[]> = {
  ucp_manifest: ["public/.well-known/ucp"],
  ucp_version: ["public/.well-known/ucp"],
  ucp_services: ["public/.well-known/ucp"],
  ucp_capabilities: ["public/.well-known/ucp"],
  ucp_signing_keys: ["public/.well-known/ucp"],
  acp_handlers: ["public/.well-known/ucp"],
  payment_handlers: ["public/.well-known/ucp"],
  checkout_discoverable: ["public/.well-known/ucp"],
  product_json_ld_grounding: ["app/products/[slug]/page.tsx"],
  catalog_prop_alignment: ["app/products/[slug]/page.tsx"],
  shipping_terms: ["app/policies/shipping/page.tsx"],
  return_policy: ["app/policies/shipping/page.tsx"],
  agent_bot_access: ["middleware.ts"],
};

export function patchesForFailedChecks(
  failedIds: string[],
): AgentReadyPatch[] {
  const wanted = new Set<string>();
  for (const id of failedIds) {
    for (const path of PATCH_BY_CHECK[id] || []) wanted.add(path);
  }
  return agentReadyPatches.filter((p) => wanted.has(p.filePath));
}

/** Adapt AgentReadyPatch → workspace CodePatch for the diff viewer. */
export function toCodePatches(patches: AgentReadyPatch[]): CodePatch[] {
  return patches.map((p, i) => ({
    id: `agent-ready-${i}-${p.filePath.replace(/[^\w]+/g, "-")}`,
    filePath: p.filePath,
    title:
      p.action === "create"
        ? `Create ${p.filePath}`
        : `Modify ${p.filePath}`,
    rationale: [
      p.boundProps.length
        ? `Bound props: ${p.boundProps.join(", ")}.`
        : "No commercial props bound in this file.",
      ...p.missingDataTodos,
    ].join(" "),
    groundedFields: p.boundProps,
    before: p.beforeCode || "",
    after: p.afterCode,
    status: "pending" as const,
  }));
}

/** Demo fixture matching the canonical JSON shape merchants expect. */
export function exampleAgentReadyFixture(): {
  url: string;
  mode: "live";
  agentReadinessScore: number;
  protocolTargets: ("UCP" | "ACP")[];
  checks: import("@/lib/agent-ready/types").AgentReadinessCheck[];
  patches: AgentReadyPatch[];
} {
  return {
    url: `https://store.example.com/products/${product.slug.replace("running-", "")}`,
    mode: "live",
    agentReadinessScore: 64,
    protocolTargets: ["UCP", "ACP"],
    checks: [
      {
        id: "ucp_manifest",
        pillar: "protocol_discovery",
        status: "fail",
        severity: "high",
        summary: "Missing /.well-known/ucp discovery manifest.",
        evidence: "GET /.well-known/ucp returned 404.",
        recommendedFix:
          "Create public/.well-known/ucp declaring shopping capabilities and endpoints.",
      },
      {
        id: "product_json_ld_grounding",
        pillar: "catalog_schema",
        status: "warn",
        severity: "medium",
        summary:
          "Product JSON-LD omits shipping/return terms and SKU binding.",
        evidence:
          "Found product.name and product.price in props; missing verified returnPolicy prop.",
        recommendedFix:
          "Bind product.sku and product.price from live props; omit unverified returnPolicy or flag TODO.",
      },
      {
        id: "agent_bot_access",
        pillar: "bot_access",
        status: "pass",
        severity: "low",
        summary:
          "Public product HTML renders cleanly without blocking agent crawlers.",
        evidence: "HTTP 200 with server-rendered product title and price.",
        recommendedFix: "No change required.",
      },
    ],
    patches: [
      agentReadyPatches[0],
      {
        ...agentReadyPatches[1],
        boundProps: [
          "product.name",
          "product.sku",
          "product.price",
          "product.currency",
          "product.inStock",
        ],
        afterCode: `export default function ProductPage({ product }: { product: Product }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: product.currency,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock"
    }
  };
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1>{product.name}</h1>
    </main>
  );
}
`,
      },
    ],
  };
}
