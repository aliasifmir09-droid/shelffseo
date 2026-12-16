import type { CodePatch } from "@/lib/audit/types";
import { samplePatches } from "@/lib/fixtures/audit-sample";
import { meridianTrailShoe } from "@/lib/fixtures/storefront-product";

export type AgentArtifact = {
  id: string;
  kind: "typescript" | "python";
  path: string;
  title: string;
  language: "tsx" | "py";
  before: string;
  after: string;
  status: "pending" | "approved" | "rejected";
  groundedFields: string[];
};

export type AgentRunResult = {
  id: string;
  prompt: string;
  mode: "auto" | "plan";
  source: "sample" | "openrouter";
  plan: string[];
  artifacts: AgentArtifact[];
  patches: CodePatch[];
  message: string;
};

function detectIntent(prompt: string) {
  const p = prompt.toLowerCase();
  return {
    schema: /schema|json-ld|jsonld|structured/.test(p),
    meta: /meta|title|description|metadata/.test(p),
    links: /internal.?link|collection|nav/.test(p),
    python: /python|script|crawl|validate|selenium|beautifulsoup|pandas/.test(p),
    urlTest: /url|http|audit|test/.test(p),
    all: /fix everything|full|all fixes|auto/.test(p),
  };
}

const pythonValidator = `#!/usr/bin/env python3
"""ShelfSEO helper — validate Product JSON-LD against ground-truth props.
Never invent price/SKU/inventory; load them from your storefront export.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

REQUIRED_OFFER = ("price", "priceCurrency", "availability")
REQUIRED_PRODUCT = ("name", "sku", "brand", "offers")


def load_props(path: str) -> dict:
    data = json.loads(Path(path).read_text())
    assert "price" in data and "sku" in data, "props missing commercial fields"
    return data


def validate_jsonld(blob: dict, props: dict) -> list[str]:
    errors: list[str] = []
    if blob.get("@type") != "Product":
        errors.append("@type must be Product")
    for key in REQUIRED_PRODUCT:
        if key not in blob:
            errors.append(f"missing Product.{key}")
    offers = blob.get("offers") or {}
    for key in REQUIRED_OFFER:
        if key not in offers:
            errors.append(f"missing Offer.{key}")
    if offers.get("price") != props.get("price"):
        errors.append("Offer.price must equal props.price (zero hallucination)")
    if blob.get("sku") != props.get("sku"):
        errors.append("sku must equal props.sku")
    return errors


def main() -> int:
    if len(sys.argv) != 3:
        print("usage: validate_product_jsonld.py props.json jsonld.json")
        return 2
    props = load_props(sys.argv[1])
    blob = json.loads(Path(sys.argv[2]).read_text())
    errors = validate_jsonld(blob, props)
    if errors:
        print("FAIL")
        for e in errors:
            print("-", e)
        return 1
    print("OK — grounded against", props.get("sku"))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
`;

const pythonUrlAudit = `#!/usr/bin/env python3
"""Offline checklist runner for ShelfSEO free URL tests.
Fetches are intentionally omitted here — production uses DataForSEO OnPage
so your app server never SSRFs arbitrary customer URLs.
"""
from __future__ import annotations

import argparse
import json
from urllib.parse import urlparse


CHECKS = [
    "title_has_commercial_keyword",
    "product_jsonld_present",
    "offer_price_matches_props",
    "internal_links_from_taxonomy",
    "images_have_alt",
    "ai_citation_ready_specs",
]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("url")
    parser.add_argument("--props", help="optional ground-truth JSON")
    args = parser.parse_args()
    host = urlparse(args.url).hostname or ""
    report = {
        "url": args.url,
        "hostname": host,
        "checks": {c: "pending_live_dataforseo" for c in CHECKS},
        "note": "Wire DataForSEO on_page/instant_pages for live HTML signals.",
    }
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
`;

export async function runAgentPrompt(input: {
  prompt: string;
  autoApply?: boolean;
}): Promise<AgentRunResult> {
  const prompt = input.prompt.trim();
  const intent = detectIntent(prompt);
  const auto = Boolean(input.autoApply);
  const status: CodePatch["status"] = auto ? "approved" : "pending";

  const selected: CodePatch[] = [];
  const withStatus = (p: CodePatch): CodePatch => ({ ...p, status });
  if (intent.all || (!intent.schema && !intent.meta && !intent.links)) {
    selected.push(...samplePatches.map(withStatus));
  } else {
    if (intent.schema) {
      const p = samplePatches.find((x) => x.id === "patch-jsonld");
      if (p) selected.push(withStatus(p));
    }
    if (intent.meta) {
      const p = samplePatches.find((x) => x.id === "patch-metadata");
      if (p) selected.push(withStatus(p));
    }
    if (intent.links) {
      const p = samplePatches.find((x) => x.id === "patch-internal-links");
      if (p) selected.push(withStatus(p));
    }
  }

  const artifacts: AgentArtifact[] = selected.map((p) => ({
    id: `ts-${p.id}`,
    kind: "typescript" as const,
    path: p.filePath,
    title: p.title,
    language: "tsx" as const,
    before: p.before,
    after: p.after,
    status,
    groundedFields: p.groundedFields,
  }));

  if (intent.python || intent.all || intent.urlTest || intent.schema) {
    artifacts.push({
      id: "py-validate-jsonld",
      kind: "python",
      path: "scripts/validate_product_jsonld.py",
      title: "Python JSON-LD ground-truth validator",
      language: "py",
      before: "",
      after: pythonValidator,
      status,
      groundedFields: ["product.price", "product.sku"],
    });
  }

  if (intent.python || intent.urlTest || intent.all) {
    artifacts.push({
      id: "py-url-audit",
      kind: "python",
      path: "scripts/url_audit_checklist.py",
      title: "Python URL audit checklist (DataForSEO-ready)",
      language: "py",
      before: "",
      after: pythonUrlAudit,
      status,
      groundedFields: [],
    });
  }

  const plan = [
    "Parse prompt intent (schema / metadata / links / Python)",
    `Bind commercial fields to ${meridianTrailShoe.sku} props only`,
    `Generate ${artifacts.filter((a) => a.kind === "typescript").length} TS storefront patch(es)`,
    `Generate ${artifacts.filter((a) => a.kind === "python").length} Python helper(s)`,
    auto
      ? "Auto mode: mark artifacts approved for export"
      : "Plan mode: wait for human approve/reject",
  ];

  return {
    id: `agent_${Date.now().toString(36)}`,
    prompt,
    mode: auto ? "auto" : "plan",
    source: process.env.OPENROUTER_API_KEY ? "openrouter" : "sample",
    plan,
    artifacts,
    patches: selected,
    message: auto
      ? "Auto agent approved grounded TypeScript + Python artifacts. Review diffs before shipping to production repos."
      : "Plan ready. Approve patches in the workspace, or re-run with Auto agent enabled.",
  };
}
