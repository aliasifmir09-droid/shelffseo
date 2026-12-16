import type {
  AgentCheckPillar,
  AgentCheckSeverity,
} from "@/lib/agent-ready/types";

/** Static checklist — scanner fills status / evidence / recommendedFix per URL. */
export type AgentChecklistItem = {
  id: string;
  pillar: AgentCheckPillar;
  severity: AgentCheckSeverity;
  requirement: string;
  recommendedFix: string;
};

export const agentReadinessChecklist: AgentChecklistItem[] = [
  {
    id: "ucp_manifest",
    pillar: "protocol_discovery",
    severity: "high",
    requirement: "/.well-known/ucp discovery manifest present with shopping services.",
    recommendedFix:
      "Create public/.well-known/ucp declaring shopping capabilities and endpoints.",
  },
  {
    id: "acp_handlers",
    pillar: "protocol_discovery",
    severity: "medium",
    requirement: "Agentic Commerce Protocol payment / checkout handlers discoverable.",
    recommendedFix:
      "Declare ACP-compatible payment handlers from live PSP config — flag missing IDs, never invent.",
  },
  {
    id: "agent_bot_access",
    pillar: "bot_access",
    severity: "critical",
    requirement:
      "Verified AI shopping agents reach product / cart / checkout without bot walls.",
    recommendedFix:
      "Allowlist verified agent UAs for PDP, cart, checkout, and /.well-known/ucp.",
  },
  {
    id: "payment_handlers",
    pillar: "payments",
    severity: "high",
    requirement: "Payment handlers declared in protocol profile from store config.",
    recommendedFix:
      "Bind payment_handlers to real PSP handler IDs; leave TODO until provisioned.",
  },
  {
    id: "shipping_terms",
    pillar: "policies",
    severity: "high",
    requirement: "Shipping windows/rates exposed in machine-readable markup.",
    recommendedFix:
      "Expose OfferShippingDetails bound to product.shippingEstimate; flag unbound rates.",
  },
  {
    id: "return_policy",
    pillar: "policies",
    severity: "high",
    requirement: "Return window machine-readable — agents must not guess days.",
    recommendedFix:
      "Bind verified store returnWindowDays from catalog/policy config before adding return policy schema.",
  },
  {
    id: "product_json_ld_grounding",
    pillar: "catalog_schema",
    severity: "medium",
    requirement:
      "Product JSON-LD binds name, SKU, price, currency, availability from live props.",
    recommendedFix:
      "Bind product.sku and product.price from live props; omit unverified returnPolicy or flag TODO.",
  },
  {
    id: "catalog_prop_alignment",
    pillar: "catalog_schema",
    severity: "critical",
    requirement: "Structured data matches visible catalog props without contradictions.",
    recommendedFix:
      "Bind schema fields to the same product props rendered on the page.",
  },
  {
    id: "checkout_discoverable",
    pillar: "checkout",
    severity: "medium",
    requirement: "Cart/checkout paths declared so agents can continue purchase.",
    recommendedFix:
      "Declare REST/MCP shopping endpoints in /.well-known/ucp before enabling live checkout.",
  },
];

export function checklistById(id: string) {
  return agentReadinessChecklist.find((c) => c.id === id);
}
