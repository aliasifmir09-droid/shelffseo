# ShelfSEO

U.S. website, SEO, and app development agency.

ShelfSEO builds SEO-ready websites, improves Google and AI search visibility, and develops mobile apps for businesses across the United States.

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
- `/growth` — connect a website, find SEO mistakes, write the fix, and watch later scans
- `/seo-fix-sprint` — fixed-scope SEO remediation
- `/websites/starter` — $1,000 U.S. Website and SEO Growth Starter
- `/usa-seo-services`, `/national-seo`, `/ecommerce-seo`, `/saas-seo`, `/b2b-seo`, `/multi-location-seo`
- `/website-development`, `/website-redesign`, `/mobile-app-development`, `/custom-software-development`
- Industries: `/industries/law-firms`, `/industries/dentists`, `/industries/ecommerce`, …
- City pages: `/seo/new-york`, `/seo/los-angeles`, `/seo/chicago`, … (major U.S. metros)
- `/sample-report` — intentional public fictional product sample of the website report layout
- `/tools` — the free scan shows website mistakes. Keyword, ranking, and competitor keyword pages send the customer to contact ShelfSEO for the solution. Payment is not taken online.
- `/tools/subscribe` — contact page for customers who want the solution. It does not take a payment.
- `/api/account/compare-scan` — logged-in customer with a saved report can scan one other public website. This returns the homepage score and page issues. It does not unlock keyword results.
- `/login` — customer login (Google or a 6-digit email code, no password)
- `/account` — customer dashboard: free check, digital SEO report, issue queue, past reports
- `/account/tool-results` — saved tool results for a subscribed website
- `/ops` — internal Ops VX command center (key-gated). Auto-ingests contacts from `/api/leads`, stores full lead details, auto-scans websites when present, and tracks Detected → Verified.
- Private app routes (`/pages`, `/dashboard`, `/workspace`, …) redirect to `/sample-report`

## Customer login

Customers open `/login` and can:

1. **Continue with Google** — needs `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET`
2. **Send code** — a 6-digit code goes to the email. The email shows the code. Enter that code on the login page. The code expires in 10 minutes.

There is no password. Password signup and password login are closed. After sign-in they land on `/account`. On a phone, the free report menu shows Report, Problems, Saved report, and Account. The dashboard and the free checker open on one website report: the site score, the problems found on the homepage and a sample of other pages, then estimated Google searches, visits, top places, referring domains, backlinks, and the top searches. Google figures are search-data estimates, shown apart from the page score. The scan reads the sitemap, checks a spread of pages, and lists broken internal links and pages that are missing titles, headings, or picture descriptions. Ranking place is not treated as a serious page problem. The Issues page lists the open page problems from the scan. When a problem is open, the serious count, the issue list, and the request button use a digital highlight so the customer can see what to fix. A scan follows a same-site redirect, so a www homepage is checked instead of a redirect page. The homepage check also flags a main address that points somewhere else, pictures with no description, and a homepage that also opens at a second address. Saved reports pick up those checks when the dashboard opens. The result lists what already passed, and the comparison puts serious problems first. A scan of one other website stays free and shows a plain homepage comparison: who scores higher on the page check, what the other site does better, what you already do better, and phone speed when Google measured it. That comparison is not a Google ranking. Keyword search, a competitor lookup, and the latest rank positions are included after login. Daily rank history stays with a package, and the customer contacts ShelfSEO for the solution. Locally, with `RESEND_API_KEY` unset, the code is printed in the dev server log as `[auth:otp:dev]`. Production email login needs Resend. A public contact form creates an ops case only. It does not write a report into that email’s customer account. Customer project lists do not include staff notes.

Five wrong login codes for the same email block that email for 30 minutes, and a new code cannot be sent until the block ends. Ten wrong tries from the same network block that network for 30 minutes. A correct login clears the count. The ops unlock key uses the same block after five wrong keys.

**Google setup (Vercel live site):** create an OAuth Client ID in [Google Cloud Console → Credentials](https://console.cloud.google.com/apis/credentials) (type: Web application). Authorized redirect URIs:

- `https://www.shelfseo.com/api/auth/google/callback`
- `https://shelfseo.com/api/auth/google/callback`

Add `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in Vercel env vars (and App Secrets for the published Cursor app), then redeploy.

**Free check rule:** one email covers one website and **4 free checks in 30 days**. After that, another check requires a **package** (`/pricing`) or **Contact**. Logged-in customers can still view past report data anytime. Keyword search, a competitor lookup, and the latest rank positions are included after login. Daily rank history stays with a package.

Staff open `/ops` with `OPS_DASHBOARD_KEY`.

## Ops command center

Open `/ops` and unlock with `OPS_DASHBOARD_KEY` (bind in App Secrets / Vercel). Every successful contact, call-back, and compare-unlock writes an ops case automatically. Cases with a website trigger a background auto-scan so issues show up without manual entry.

Locally, leave `DATABASE_URL` unset to use PGlite (`.pglite/`). On Cursor publish, `cursor-app.json` requests Postgres and `DATABASE_URL` is injected. **On Vercel**, add a Postgres `DATABASE_URL` (e.g. Neon free) so login sessions and ops cases persist across deploys. Run `npm run migrate` against Postgres when needed; `npm run build` applies migrations when `DATABASE_URL` is set.

## Lead capture

`POST /api/leads` requires consent, validates email, honeypot-filters spam, rate-limits by IP, emails ShelfSEO via Resend when secrets are bound, and auto-ingests into `/ops`. Without Resend, leads still save to the ops store + server logs in sample mode. Successful form submits route to `/thank-you`. Cross-site writes with `Sec-Fetch-Site` other than `same-origin` or `none` are refused.

When Resend is live, each lead also gets a short confirmation email (reply-to set to the lead).

## Email (Resend)

Bind these app secrets (Apps → App Secrets). Do not paste keys into chat.

| Secret | Purpose |
| --- | --- |
| `RESEND_API_KEY` | API key from [resend.com/api-keys](https://resend.com/api-keys) |
| `RESEND_FROM_EMAIL` | Verified sender, e.g. `ShelfSEO <hello@yourdomain.com>` (use `onboarding@resend.dev` only for tests) |
| `LEADS_NOTIFY_EMAIL` | Inbox(es) for new leads — default `shelfseo@gmail.com,hello@shelfseo.com` |
| `OPS_DASHBOARD_KEY` | Team unlock key for `/ops` command center |
| `GOOGLE_CLIENT_ID` | Google Cloud OAuth client ID (Continue with Google) |
| `GOOGLE_CLIENT_SECRET` | Google Cloud OAuth client secret |

Until these are set, forms still work and return `mode: "sample"`. Ops unlock needs `OPS_DASHBOARD_KEY` in production. Email-code login works locally without Google; the Google button activates once those two secrets are set. Production email codes need `RESEND_API_KEY`.

## Live free reports (Vercel)

Add these on [Vercel → shelffseo → Environment Variables](https://vercel.com/jetaeris/shelffseo/settings/environment-variables) (Production), then **Redeploy**:

| Name | Where to get it |
| --- | --- |
| `DATAFORSEO_LOGIN` | [DataForSEO → API Access](https://app.dataforseo.com/api-access) login |
| `DATAFORSEO_PASSWORD` | Same page → API password |
| `PAGESPEED_API_KEY` | [Google Cloud → PageSpeed Insights API](https://developers.google.com/speed/docs/insights/v5/get-started) key |

Check: `GET /api/free-url-test` and `GET /api/live-evidence` return `dataforseoConfigured` / `pagespeedConfigured`.

## Acquisition setup

Contact is **call-back only** (no visitor calendar booking). Leads submit a form; ShelfSEO calls them.

Set these in Vercel / `.env` when ready (see `.env.example`):

- `NEXT_PUBLIC_BUSINESS_PHONE` — real business phone only (no placeholders)
- `NEXT_PUBLIC_BUSINESS_ADDRESS` — optional HQ / service-area line
- `NEXT_PUBLIC_RESPONSE_TIME` — defaults to call-back within one business day
- `RESEND_API_KEY` / `RESEND_FROM_EMAIL` / `LEADS_NOTIFY_EMAIL` — lead email (see above)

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
