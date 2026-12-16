import type { CodeDiffFile } from "@/components/workspace/cursor-style-builder-studio";
import type { CodePatch } from "@/lib/audit/types";
import { meridianTrailShoe } from "@/lib/fixtures/storefront-product";

function languageFromPath(path: string): string {
  if (path.endsWith(".tsx") || path.endsWith(".ts")) return "tsx";
  if (path.endsWith(".py")) return "python";
  if (path.endsWith(".json") || path.includes("ucp")) return "json";
  if (path.endsWith(".html")) return "html";
  return "text";
}

/** Map workspace audit patches into studio before/after files. */
export function patchesToStudioFiles(patches: CodePatch[]): CodeDiffFile[] {
  return patches.map((p) => ({
    path: p.filePath,
    language: languageFromPath(p.filePath),
    beforeCode: p.before || "// (empty)",
    afterCode: p.after,
    todos: p.groundedFields.length
      ? []
      : ["Confirm live catalog/policy props before production."],
  }));
}

/** Grounded sample studio files when no audit patches exist yet. */
export function buildStudioSampleFiles(prompt: string): CodeDiffFile[] {
  const short =
    prompt.length > 64 ? `${prompt.slice(0, 61).trim()}…` : prompt.trim();
  const p = meridianTrailShoe;

  return [
    {
      path: "app/products/[slug]/page.tsx",
      language: "tsx",
      beforeCode: `export default function ProductPage() {\n  return (\n    <main>\n      <h1>${p.name}</h1>\n      <p>Price on request</p>\n    </main>\n  );\n}`,
      afterCode: `import { product } from "@/lib/catalog";\n\nexport default function ProductPage() {\n  return (\n    <main className="mx-auto max-w-5xl px-6 py-16">\n      <p className="text-sm uppercase tracking-wide text-emerald-400">\n        ${p.brand}\n      </p>\n      <h1 className="mt-2 text-4xl font-bold">{product.name}</h1>\n      <p className="mt-4 text-lg">\n        {product.currency} {product.price.toFixed(2)} · SKU {product.sku}\n      </p>\n      {/* Prompt: ${short} */}\n    </main>\n  );\n}`,
      todos: [
        "Bind name/price/sku only from live catalog props — never invent inventory.",
      ],
    },
    {
      path: "components/product-json-ld.tsx",
      language: "tsx",
      beforeCode: `// No Product schema on PDP`,
      afterCode: `export function ProductJsonLd({ product }: { product: CatalogProduct }) {\n  const data = {\n    "@context": "https://schema.org",\n    "@type": "Product",\n    name: product.name,\n    sku: product.sku,\n    offers: {\n      "@type": "Offer",\n      price: product.price,\n      priceCurrency: product.currency,\n      availability: "https://schema.org/InStock",\n    },\n  };\n  return (\n    <script\n      type="application/ld+json"\n      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}\n    />\n  );\n}`,
      todos: [
        "Bind returnWindowDays from policy CMS before adding MerchantReturnPolicy.",
      ],
    },
    {
      path: "public/.well-known/ucp",
      language: "json",
      beforeCode: "",
      afterCode: `{\n  "ucp": {\n    "version": "2026-01-11",\n    "services": {\n      "shopping": {\n        "version": "2026-01-11",\n        "rest": { "endpoint": null },\n        "mcp": { "endpoint": null }\n      }\n    }\n  }\n}`,
      todos: [
        "Confirm REST/MCP/A2A base URL and real PSP handler IDs — never invent keys.",
      ],
    },
    {
      path: "scripts/validate_schema_props.py",
      language: "python",
      beforeCode: `# TODO: schema validator`,
      afterCode: `"""Validate Product JSON-LD against ground-truth catalog export."""\nimport json\nimport sys\n\nREQUIRED = ("name", "sku", "offers")\n\ndef main(path: str) -> int:\n    data = json.load(open(path))\n    missing = [k for k in REQUIRED if k not in data]\n    if missing:\n        print("FAIL", missing)\n        return 1\n    print("OK", data.get("sku"))\n    return 0\n\nif __name__ == "__main__":\n    sys.exit(main(sys.argv[1]))\n`,
      todos: [],
    },
  ];
}
