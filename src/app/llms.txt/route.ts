/** Indexable AI-oriented site map for answer engines. */
export function GET() {
  const body = `# ShelfSEO

> ShelfSEO is an SEO company and website agency based in New York City (Jackson Heights, Queens). We help businesses rank in NYC, across New York, and nationwide with SEO-ready websites, Google rankings, local SEO, and AI search visibility.

ShelfSEO is for local businesses, professional services, growing brands, and corporate teams that need measurable organic growth — not a keyword tip blog.

## Company

- Homepage: https://www.shelfseo.com/
- Locations (NYC · New York · Nationwide): https://www.shelfseo.com/locations
- About: https://www.shelfseo.com/about
- Contact: https://www.shelfseo.com/contact
- Phone: (917) 460-5550
- Address: 37-68 74th St, Jackson Heights, NY 11372

## SEO company pages

- NYC SEO company: https://www.shelfseo.com/nyc-seo-agency
- New York SEO company: https://www.shelfseo.com/seo/new-york
- Nationwide SEO: https://www.shelfseo.com/national-seo
- USA SEO services: https://www.shelfseo.com/usa-seo-services
- SEO services hub: https://www.shelfseo.com/seo
- Local SEO: https://www.shelfseo.com/seo/local-seo
- AI search visibility: https://www.shelfseo.com/ai-search-visibility
- Free SEO report (primary): https://www.shelfseo.com/free-seo-report
- Free SEO checker: https://www.shelfseo.com/free-seo-checker
- How to read a free SEO report: https://www.shelfseo.com/learn/free-seo-report
- Website SEO audit checklist: https://www.shelfseo.com/learn/website-seo-audit
- SEO score explained: https://www.shelfseo.com/learn/seo-score-explained
- Prioritize SEO errors: https://www.shelfseo.com/learn/fix-seo-errors
- Free website SEO test checklist: https://www.shelfseo.com/learn/free-website-seo-test
- Free SEO checker comparison: https://www.shelfseo.com/learn/free-seo-checker-comparison
- SEO toolkit (90+ tools): https://www.shelfseo.com/tools
- Call for solution: (917) 460-5550
- Sample report: https://www.shelfseo.com/sample-report
- SEO audit: https://www.shelfseo.com/audit

## Websites

- Websites: https://www.shelfseo.com/websites
- Starter from $1,000: https://www.shelfseo.com/websites/starter
- Portfolio: https://www.shelfseo.com/portfolio
- Web design agency: https://www.shelfseo.com/web-design-agency
- Website design NYC: https://www.shelfseo.com/website-design-nyc
- Website design cost: https://www.shelfseo.com/website-design-cost

## High-intent commercial pages

- Index: https://www.shelfseo.com/commercial-seo-websites
- Hire SEO agency: https://www.shelfseo.com/hire-seo-agency
- SEO company NYC: https://www.shelfseo.com/seo-company-nyc
- Local SEO NYC: https://www.shelfseo.com/local-seo-nyc
- Google Business Profile: https://www.shelfseo.com/google-business-profile
- Shopify SEO: https://www.shelfseo.com/shopify-seo
- WordPress website: https://www.shelfseo.com/wordpress-website
- Contact (we'll call you): https://www.shelfseo.com/contact

## Optional

- Sitemap: https://www.shelfseo.com/sitemap.xml
- Robots: https://www.shelfseo.com/robots.txt
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
