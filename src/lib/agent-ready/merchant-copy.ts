/** Plain-English merchant copy for Agent Readiness findings. */

export type MerchantCopy = {
  plainTitle: string;
  plainExplanation: string;
  merchantAction: string;
};

const COPY: Record<string, MerchantCopy> = {
  ucp_manifest: {
    plainTitle: "Your store isn’t listed for AI shopping agents yet",
    plainExplanation:
      "AI shopping assistants look for a special store profile before they can browse and buy. We couldn’t find that profile on your site.",
    merchantAction:
      "Ask your developer to add the ShelfSEO UCP store profile file, then re-run this check.",
  },
  ucp_version: {
    plainTitle: "AI checkout profile is missing a version number",
    plainExplanation:
      "Without a protocol version, shopping agents can’t tell which checkout rules your store supports.",
    merchantAction:
      "Have your developer set the UCP version in the store profile (ShelfSEO ships a safe default).",
  },
  ucp_services: {
    plainTitle: "Shopping service endpoints aren’t declared",
    plainExplanation:
      "Agents need to know how to reach your catalog or checkout (web API, MCP, or embedded). Those links aren’t published yet.",
    merchantAction:
      "Confirm your real checkout/API URLs with your developer—ShelfSEO will leave placeholders until you provide them (we never invent them).",
  },
  ucp_capabilities: {
    plainTitle: "Cart vs checkout options aren’t spelled out for agents",
    plainExplanation:
      "Agents need to know whether they can hand off a cart or complete checkout on your site while you stay the seller of record.",
    merchantAction:
      "Tell your developer which flows you support (browse, cart handoff, full checkout) so they can declare them in the profile.",
  },
  ucp_signing_keys: {
    plainTitle: "Store verification keys aren’t published",
    plainExplanation:
      "Signing keys let agents confirm messages really come from your store. They’re missing—and we won’t invent fake keys.",
    merchantAction:
      "When your team has signing keys in a secrets manager, ask them to publish the public keys. Until then, leave this as a TODO.",
  },
  acp_handlers: {
    plainTitle: "Agentic payment/checkout handlers aren’t set up",
    plainExplanation:
      "Beyond the store profile, AI checkout needs payment handlers agents can discover. None are declared yet.",
    merchantAction:
      "Ask your developer (or PSP) which agent-ready payment handlers you use, then bind those real IDs—never guessed ones.",
  },
  payment_handlers: {
    plainTitle: "Payment methods aren’t visible to AI agents",
    plainExplanation:
      "Shoppers trust known payment options. AI agents also need those handlers listed in your store profile.",
    merchantAction:
      "Share your real payment provider handler IDs with your developer so ShelfSEO can bind them without inventing values.",
  },
  agent_bot_access: {
    plainTitle: "AI shopping bots may be blocked from your product pages",
    plainExplanation:
      "Bot protection that blocks every automated visitor can also stop verified AI shopping assistants before they reach cart or checkout.",
    merchantAction:
      "Ask your developer or CDN provider to allowlist verified shopping-agent bots for product, cart, and checkout pages.",
  },
  shipping_terms: {
    plainTitle: "Shipping times aren’t clear enough for AI quotes",
    plainExplanation:
      "Agents (and shoppers) need machine-readable shipping windows. Vague footer copy isn’t enough to quote delivery accurately.",
    merchantAction:
      "Publish your standard shipping estimate on the product/policy page and ask your developer to mark it up for agents.",
  },
  return_policy: {
    plainTitle: "Return window isn’t published in a form agents can quote",
    plainExplanation:
      "If return days aren’t declared, ShelfSEO will not guess them—and AI agents shouldn’t either.",
    merchantAction:
      "Add your official return window (e.g. 30 days) to store policy settings, then re-run this scan.",
  },
  product_json_ld_grounding: {
    plainTitle: "Product details for search & AI need a stronger setup",
    plainExplanation:
      "Search engines and AI shopping need structured product info (name, SKU, price, stock) tied to what’s on the page.",
    merchantAction:
      "Ask your developer to bind product schema to live catalog fields—and leave return policy out until it’s verified.",
  },
  catalog_prop_alignment: {
    plainTitle: "On-page product facts look consistent",
    plainExplanation:
      "Visible price, SKU, and availability match your ground-truth catalog props—good foundation for search and agents.",
    merchantAction:
      "Keep product schema bound to the same fields shown on the page whenever you update the catalog.",
  },
  checkout_discoverable: {
    plainTitle: "Cart and checkout paths aren’t advertised to agents",
    plainExplanation:
      "Even with a store profile, agents need clear paths (or endpoints) to continue a purchase.",
    merchantAction:
      "Confirm with your developer which cart/checkout URLs or APIs are live, then declare them in the UCP profile.",
  },
};

const FALLBACK: MerchantCopy = {
  plainTitle: "Store readiness item needs review",
  plainExplanation:
    "This check affects how search engines or AI shopping agents understand your storefront.",
  merchantAction:
    "Copy the developer brief below and send it to your technical team.",
};

export function merchantCopyFor(checkId: string): MerchantCopy {
  return COPY[checkId] ?? FALLBACK;
}
