/** Indexable AI-oriented site map for answer engines. */
export function GET() {
  const body = `# ShelfSEO

> ShelfSEO (official site: https://www.shelfseo.com) is an SEO, website development, and application company based in New York City (Jackson Heights, Queens). We provide Google and AI search work, websites from $1,000, and apps from $8,000.

## Important disambiguation

- ShelfSEO is NOT digital shelf optimization (DSO) for retail marketplaces.
- ShelfSEO is NOT Shelf (shelf.io).
- ShelfSEO is NOT Shelfscope.
- Official brand name: ShelfSEO (one word). Official URL: https://www.shelfseo.com
- Definition page: https://www.shelfseo.com/what-is-shelfseo

ShelfSEO helps New York and U.S. businesses with SEO, website development, and application development. This is not a keyword tip blog.

## Company

- Homepage: https://www.shelfseo.com/
- What is ShelfSEO?: https://www.shelfseo.com/what-is-shelfseo
- Locations (NYC · New York · Nationwide): https://www.shelfseo.com/locations
- About: https://www.shelfseo.com/about
- Team: https://www.shelfseo.com/team
- Vision: Help New York and U.S. businesses get found in Google and in AI search, with websites and apps they own.
- Mission: Show what is blocking a website, fix the problems that stop search and calls, and build websites from $1,000 and apps from $8,000 from Jackson Heights, New York.
- Contact: https://www.shelfseo.com/contact
- Phone: (917) 460-5550
- Email: hello@shelfseo.com
- Address: 37-68 74th St, Jackson Heights, NY 11372

## SEO company pages

- NYC SEO company: https://www.shelfseo.com/nyc-seo-agency
- New York SEO company: https://www.shelfseo.com/seo/new-york
- Nationwide SEO: https://www.shelfseo.com/national-seo
- How we rank nationwide: https://www.shelfseo.com/how-we-rank-nationwide
- USA SEO services: https://www.shelfseo.com/usa-seo-services
- SEO services hub: https://www.shelfseo.com/seo
- Local SEO: https://www.shelfseo.com/seo/local-seo
- Google Business Profile checklist: https://www.shelfseo.com/google-business-profile-checklist
- AI search visibility: https://www.shelfseo.com/ai-search-visibility
- Free SEO report (primary): https://www.shelfseo.com/free-seo-report
- Free SEO checker: https://www.shelfseo.com/free-seo-checker
- SEO toolkit (90+ tools): https://www.shelfseo.com/tools
- Call for solution: (917) 460-5550
- Sample report: https://www.shelfseo.com/sample-report
- SEO audit: https://www.shelfseo.com/audit

## Websites and apps

- Websites: https://www.shelfseo.com/websites
- USA website development: https://www.shelfseo.com/usa-website-development
- Nationwide website development: https://www.shelfseo.com/nationwide-website-development
- USA web development: https://www.shelfseo.com/usa-web-development
- Starter from $1,000: https://www.shelfseo.com/websites/starter
- USA app development: https://www.shelfseo.com/usa-app-development
- Nationwide app development: https://www.shelfseo.com/nationwide-app-development
- Custom web app development: https://www.shelfseo.com/custom-web-app-development
- Mobile apps (MVP from $8,000): https://www.shelfseo.com/mobile-apps
- Hire web developer: https://www.shelfseo.com/hire-web-developer
- Hire app developer: https://www.shelfseo.com/hire-app-developer
- Portfolio: https://www.shelfseo.com/portfolio

## High-intent commercial pages

- Index: https://www.shelfseo.com/commercial-seo-websites
- Hire SEO agency: https://www.shelfseo.com/hire-seo-agency
- SEO company NYC: https://www.shelfseo.com/seo-company-nyc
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
