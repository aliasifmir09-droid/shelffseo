# ShelfSEO

SEO, websites, and AI visibility for businesses across the United States.

ShelfSEO helps U.S. businesses improve Google visibility, appear in AI answers, build professional websites, and develop the digital products they need to grow.

**NYC-based team serving businesses nationwide.** HQ: New York, NY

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

- `/` — nationwide homepage with Local / Nationwide / Corporate paths
- `/contact` — Website & SEO form + Corporate growth form
- `/audit` — free website/SEO check with report lead gate
- `/seo-fix-sprint` — fixed-scope SEO remediation
- `/websites/starter` — $1,000 U.S. Website and SEO Growth Starter
- `/usa-seo-services`, `/national-seo`, `/ai-search-visibility`, `/ecommerce-seo`, `/saas-seo`, `/b2b-seo`, `/multi-location-seo`
- `/website-development`, `/website-redesign`, `/mobile-app-development`, `/custom-software-development`
- Industries: `/industries/law-firms`, `/industries/dentists`, `/industries/ecommerce`, …
- City pages: `/seo/new-york`, `/seo/los-angeles`, `/seo/chicago`, … (major U.S. metros)
- `/dashboard` — sample customer dashboard with location and market selectors (noindex)

## Lead capture

`POST /api/leads` logs inquiries in sample mode until CRM or email secrets are bound. Cross-site writes with `Sec-Fetch-Site` other than `same-origin` or `none` are refused.

## Acquisition setup

Set these in Vercel / `.env` when ready (see `.env.example`):

- `NEXT_PUBLIC_CALENDAR_URL` — Calendly, Cal.com, or HubSpot Meetings
- `NEXT_PUBLIC_BUSINESS_PHONE` — real business phone only (no placeholders)
- `NEXT_PUBLIC_BUSINESS_ADDRESS` — optional HQ / service-area line

## Notes

- Starting prices are ranges; final quotes depend on scope.
- No fake logos, awards, reviews, or guaranteed rankings.
- Case studies are sample-labeled until real clients approve publication.
- Dashboard findings are labeled sample until a live project crawl is connected.
- Next growth stage: connect booking → publish real phone → close first clients → replace sample proof.
