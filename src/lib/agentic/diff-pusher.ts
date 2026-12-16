/** One-click Shopify / GitHub push targets — Auto-approve always OFF. */

export type PushTargetKind = "shopify_metafield" | "shopify_theme" | "github_pr";

export type PushTarget = {
  id: string;
  kind: PushTargetKind;
  title: string;
  destination: string;
  status: "ready" | "needs_todo" | "blocked";
  autoApprove: false;
  summary: string;
  todos: string[];
};

export type DiffPusherState = {
  mode: "sample";
  autoApprove: false;
  targets: PushTarget[];
};

export function sampleDiffPusherState(): DiffPusherState {
  return {
    mode: "sample",
    autoApprove: false,
    targets: [
      {
        id: "mf-material",
        kind: "shopify_metafield",
        title: "Product material metafield",
        destination: "shopify://products/meridian/metafields/custom.material",
        status: "ready",
        autoApprove: false,
        summary: "Write waterproof membrane from catalog prop to metafield.",
        todos: [],
      },
      {
        id: "theme-jsonld",
        kind: "shopify_theme",
        title: "PDP JSON-LD snippet",
        destination: "themes/current/snippets/product-jsonld.liquid",
        status: "ready",
        autoApprove: false,
        summary: "Inject Product + Offer schema bound to product object.",
        todos: [],
      },
      {
        id: "gh-ucp",
        kind: "github_pr",
        title: "UCP discovery manifest PR",
        destination: "github.com/acme/storefront · branch shelfseo/ucp-manifest",
        status: "needs_todo",
        autoApprove: false,
        summary: "Open PR for public/.well-known/ucp — payment handler IDs stay TODO.",
        todos: ["Confirm REST endpoint URL", "Bind real payment handler IDs"],
      },
      {
        id: "gh-llms",
        kind: "github_pr",
        title: "/llms.txt + AXP summaries PR",
        destination: "github.com/acme/storefront · branch shelfseo/llms-txt",
        status: "ready",
        autoApprove: false,
        summary: "Add public/llms.txt generated from catalog props.",
        todos: [],
      },
    ],
  };
}
