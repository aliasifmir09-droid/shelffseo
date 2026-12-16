# ShelfSEO

**Fixable Google & AI visibility for ecommerce teams** — [https://www.shelfseo.com](https://www.shelfseo.com)

ShelfSEO finds what prevents your store from appearing in Google, AI answers, and agentic shopping results, then turns findings into reviewable Shopify/GitHub fixes (Auto-approve OFF).

## Public vs product

| Route | Purpose | Indexing |
| --- | --- | --- |
| `/` | Marketing homepage (promise, Find→Fix→Prove, CTA) | Index |
| `/free-url-test` | Primary CTA — free URL scan | Index |
| `/features`, `/pricing`, `/tools`, `/methodology`, `/solutions/*`, `/compare`, `/integrations`, `/security`, `/privacy` | Public marketing | Index |
| `/overview` | Execution dashboard control center | **noindex** |
| `/visibility`, `/audit`, `/fixes`, `/research`, `/content`, `/commerce`, `/reports`, `/workspace`, `/settings` | Product app (sample data labeled) | **noindex** + robots disallow |
| `/projects` | Redirects to `/overview` | **noindex** |

**Product promise:** Find the visibility problem → explain impact → ship a reviewable fix → prove the result. Headline metric: verified visibility improvements shipped per workspace.

## Quick start

```bash
npm install
npm run dev -- --hostname 127.0.0.1 --port 4317
```

```bash
npm run build
npm run lint
```

## Live APIs (optional secrets)

When `DATAFORSEO_LOGIN`, `DATAFORSEO_PASSWORD`, and `OPENROUTER_API_KEY` are set:

- `/api/free-url-test` — live On-Page Instant (24h cache, 5/hour IP limit)
- `/api/agent-ready` — Agent Readiness JSON + code patches
- `/api/agent/run` — SERP + OpenRouter structured diffs

Without secrets, labeled **sample** mode keeps demos working.

## Technical SEO (launch P0)

- `robots.txt` — Allow `/`, disallow app routes, sitemap URL
- `sitemap.xml` — public marketing URLs only (www host)
- Per-route canonicals via `src/lib/seo/site.ts` (`SITE_HOST = https://www.shelfseo.com`)
- JSON-LD on the homepage (Organization, SoftwareApplication, WebSite)
- Real `not-found` page for unknown routes
