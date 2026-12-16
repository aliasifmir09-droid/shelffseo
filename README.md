# ShelfSEO

**Autonomous Google & AI Shopping Visibility Engine** — [https://shelfseo.com](https://shelfseo.com)

Paste a URL → free SEO/GEO + Agent Readiness (UCP/ACP) problems in plain English → subscribe to unlock AI fixes, reviewable code diffs, and one-click Shopify/GitHub pushes with Auto-approve OFF. Sample scans stay labeled until live API secrets are bound.

## Quick start

```bash
npm install
npm run dev -- --hostname 127.0.0.1 --port 4317
```

- **Home** → `/` landing (Autonomous Google & AI Shopping Visibility Engine)
- **Features / Pricing / Compare / Integrations** → competitor-style marketing pages
- **Solutions** → `/solutions/ecommerce`, `/solutions/agencies`, `/solutions/brands`
- **Projects / Reports / Settings** → Semrush-style product hub + left-rail options
- **Free URL test** → `/free-url-test` (SEO score + Agent Readiness)
- **Workspace** → `/workspace` (Auto-approve **OFF**; Autopilot; Site & Code Studio)
- **SEO tools** → `/tools` — full toolkit with mega-nav categories
- **Prospect pitch** → `/prospect-pitch`
- **Market audit** → `/competitive-audit`

```bash
npm run build
npm run lint
```

## Design system

- Cream background `#F5EFE2`
- Forest green accent `#1E5631`
- Brand name: **ShelfSEO** everywhere

## Live APIs (optional secrets)

When `DATAFORSEO_LOGIN`, `DATAFORSEO_PASSWORD`, and `OPENROUTER_API_KEY` are set:

- `/api/free-url-test` — live On-Page Instant (24h cache, 5/hour IP limit)
- `/api/agent-ready` — Agent Readiness JSON (UCP/ACP/schema/access) + code patches; live micromarkup when On-Page is available
- `/api/agent/run` — top-10 SERP + OpenRouter structured diffs (allowlisted models)

Without secrets, grounded **sample** mode keeps demos working. Add secrets later under [Apps → App Secrets](https://cursor.com/dashboard/apps/security/secrets).

### Agent Readiness JSON

`POST /api/agent-ready` with `{ "url": "…" }` returns:

```json
{
  "url": "https://store.example.com/products/…",
  "mode": "demo",
  "agentReadinessScore": 64,
  "protocolTargets": ["UCP", "ACP"],
  "agentCanBuy": false,
  "checks": [
    {
      "id": "ucp_manifest",
      "pillar": "protocol_discovery",
      "status": "fail",
      "severity": "high",
      "summary": "Missing /.well-known/ucp discovery manifest.",
      "evidence": "GET /.well-known/ucp returned 404.",
      "recommendedFix": "Create public/.well-known/ucp declaring shopping capabilities and endpoints."
    }
  ],
  "patches": [
    {
      "filePath": "public/.well-known/ucp",
      "action": "create",
      "boundProps": [],
      "missingDataTodos": ["Confirm production REST/MCP base URL…"],
      "beforeCode": "",
      "afterCode": "{ \"ucp\": { \"version\": \"2026-01-11\", … } }"
    }
  ]
}
```

Pillars: `protocol_discovery`, `bot_access`, `payments`, `policies`, `catalog_schema`, `checkout`. UCP patches use the `2026-01-11` shopping service shape. Missing return windows, JWKS, and payment handler IDs stay in `missingDataTodos` — never invented.

## Local Cline + DataForSEO MCP

1. Copy `docs/cline_mcp_settings.example.json` into Cline MCP settings.
2. Enable only SERP / KEYWORDS_DATA / DATAFORSEO_LABS / ONPAGE modules.
3. Keep Auto-Approve **OFF** for file edits and terminal.
4. Ensure `.clinerules/01-ecommerce-seo-geo.md` is enabled.

## Launch checklist

1. Cream/forest-green layout + ShelfSEO branding confirmed
2. Secrets bound when ready for live spend (caps on vendor dashboards)
3. Auto-approve OFF in `/workspace`
4. One live storefront test on `/api/free-url-test` + `/api/agent/run` — log cents
5. Point shelfseo.com via Vercel/Cloudflare Pages (or Squarespace forward while testing)
