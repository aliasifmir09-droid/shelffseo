# ShelfSEO

NYC-based digital growth company website for SEO, websites, ecommerce, mobile apps, custom software, AI solutions, and ongoing maintenance.

**Build better. Rank higher. Grow faster.**

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- Server-rendered marketing pages with service catalogs

## Local development

```bash
npm install
npm run dev -- -H 127.0.0.1 -p 3847
```

Open [http://127.0.0.1:3847](http://127.0.0.1:3847).

## Key routes

- `/` — marketing homepage
- `/services`, `/seo`, `/websites`, `/ecommerce`, `/mobile-apps`, `/software-development`, `/ai-solutions`
- `/industries`, `/pricing`, `/work`, `/resources`, `/contact`
- `/audit` — free audit intake
- `/dashboard` — sample customer dashboard (noindex)
- `/start-project` — project lead form

## Lead capture

`POST /api/leads` stores inquiries in sample/log mode until CRM or email secrets are bound. Cross-site writes with `Sec-Fetch-Site` other than `same-origin` or `none` are refused.

## Notes

- Starting prices are ranges; final quotes depend on scope.
- No fake logos, awards, reviews, or guaranteed rankings.
- Dashboard findings are labeled sample until a live project crawl is connected.
