# ShelfSEO

Nationwide U.S. SEO agency — max reach on Google and AI search, with verified results.

ShelfSEO helps U.S. businesses improve Google rankings, AI answer visibility, organic traffic, websites, and digital growth systems.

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
- `/usa-seo-services`, `/national-seo`, `/ecommerce-seo`, `/saas-seo`, `/b2b-seo`, `/multi-location-seo`
- `/website-development`, `/website-redesign`, `/mobile-app-development`, `/custom-software-development`
- Industries: `/industries/law-firms`, `/industries/dentists`, `/industries/ecommerce`, …
- City pages: `/seo/new-york`, `/seo/los-angeles`, `/seo/chicago`, … (major U.S. metros)
- `/sample-report` — intentional public fictional product sample (Detected → Verified)
- Private app routes (`/pages`, `/dashboard`, `/workspace`, …) redirect to `/sample-report`

## Lead capture

`POST /api/leads` requires consent, validates email, honeypot-filters spam, and logs inquiries in sample mode until CRM or email secrets are bound. Successful form submits route to `/thank-you`. Cross-site writes with `Sec-Fetch-Site` other than `same-origin` or `none` are refused.

## Acquisition setup

Set these in Vercel / `.env` when ready (see `.env.example`):

- `NEXT_PUBLIC_CALENDAR_URL` / `NEXT_PUBLIC_CALENDAR_EMBED` — Calendly, Cal.com, or HubSpot Meetings (15 / 30 / 45 min event types)
- `NEXT_PUBLIC_BUSINESS_PHONE` — real business phone only (no placeholders)
- `NEXT_PUBLIC_BUSINESS_ADDRESS` — optional HQ / service-area line
- `NEXT_PUBLIC_RESPONSE_TIME` — defaults to one business day

## Brand logo

Visibility-shelf mark (layered shelves + rising growth bar):

- `/brand/logo.svg` — full-color symbol (favicon / OG)
- `/brand/logo-horizontal.svg` — symbol + ShelfSEO wordmark
- `/brand/logo-white.svg` — white for dark backgrounds
- `/brand/logo-black.svg` — black for contracts
- `/brand/logo-mono.svg` — one-color navy tile for print

Wordmark: **Shelf** in navy `#0B1220`, **SEO** in electric blue `#2563EB`.

## Notes

- Starting prices are ranges; final quotes depend on scope.
- No fake logos, awards, reviews, or guaranteed rankings.
- Case studies are sample-labeled until real clients approve publication.
- Sitemap is a curated commercial registry; robots.txt disallows private app routes.
- Next growth stage: connect booking → publish real phone → wire CRM email → close first clients → replace sample proof.
