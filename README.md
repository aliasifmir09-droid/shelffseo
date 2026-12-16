# ShelfSEO

NYC-based SEO and AI visibility agency serving businesses nationwide. ShelfSEO helps companies across the United States improve Google visibility, AI visibility, websites, and digital growth.

**HQ:** New York, NY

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
- `/contact` — Website & SEO form + Corporate growth form (always visible)
- `/audit` — free website/SEO check with report lead gate
- `/seo-fix-sprint` — fixed-scope SEO remediation offer
- `/websites/starter` — $1,000 Website Starter
- `/national-seo`, `/enterprise-seo`, `/ecommerce-seo`, `/saas-seo`, `/b2b-seo`
- Industry pages: `/seo-for-law-firms`, `/seo-for-dentists`, `/seo-for-contractors`, …
- City pages: `/seo/new-york`, `/seo/los-angeles`, `/seo/chicago`, `/seo/miami`, `/seo/boston`, `/seo/washington-dc`
- `/dashboard` — sample customer dashboard (noindex)
- `/corporate-dashboard` — sample executive dashboard (noindex)

## Lead capture

`POST /api/leads` logs inquiries in sample mode until CRM or email secrets are bound. Cross-site writes with `Sec-Fetch-Site` other than `same-origin` or `none` are refused.

Contact and landing pages use full lead forms — visitors should not need to email manually. Phone numbers are omitted until a real business line is provided (no 555 placeholders).

## Notes

- Starting prices are ranges; final quotes depend on scope.
- No fake logos, awards, reviews, or guaranteed rankings.
- Dashboard findings are labeled sample until a live project crawl is connected.
- Local and corporate CTAs stay on separate paths.
