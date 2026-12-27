"use client";

import { CUSTOMER_REPORT_CAP_NOTE } from "@/lib/account/report-cap";
import { WebsiteReport } from "@/components/report/website-report";

export function SampleReportBoard() {
  return (
    <WebsiteReport
      host="sample.example"
      checkedLabel="Fictional sample"
      summary="This sample uses invented site findings and invented Google figures so you can see the report layout. It is not a live customer report."
      score={72}
      phoneSpeed={null}
      pagesChecked={3}
      linksChecked={8}
      sitemapPages={24}
      checkedPages={[
        {
          url: "https://sample.example/",
          status: 200,
          title: "Sample Retail Co.",
          h1Count: 1,
          missingAlt: 0,
        },
        {
          url: "https://sample.example/collections/sale",
          status: 200,
          title: "Sale",
          h1Count: 2,
          missingAlt: 3,
        },
        {
          url: "https://sample.example/products/missing",
          status: 404,
          title: null,
          h1Count: 0,
          missingAlt: 0,
        },
      ]}
      pagePreview={{
        title: "Sample Retail Co.",
        description: "A fictional homepage description used only to show the report layout.",
        displayUrl: "sample.example",
      }}
      capNote={CUSTOMER_REPORT_CAP_NOTE}
      problems={[
        {
          id: "sample-broken",
          title: "Some listed pages do not open",
          detail: "1 of 3 checked pages failed to open: https://sample.example/products/missing.",
          serious: true,
          fix: "Open each listed address and restore the page, or point the link at a page that loads.",
        },
        {
          id: "sample-h1",
          title: "Some pages have more than one main heading",
          detail: "1 checked page has more than one main heading: https://sample.example/collections/sale.",
          serious: false,
          fix: "Keep one main heading on the page and turn the extra headings into normal section headings.",
        },
        {
          id: "sample-alt",
          title: "Some pictures on other pages have no description",
          detail: "3 pictures on 1 checked page have no description: https://sample.example/collections/sale.",
          serious: false,
          fix: "Add a short description to each picture that has none.",
        },
      ]}
      passed={["The site has a sitemap", "The homepage opens at one address"]}
      snapshot={{
        hostname: "sample.example",
        fetchedAt: "2026-12-26T00:00:00.000Z",
        organicKeywords: 46,
        estimatedTraffic: 120,
        top3: 2,
        top10: 9,
        page2: 11,
        afterPage2: 26,
        paidKeywords: 0,
        paidTraffic: 0,
        referringDomains: 6,
        referringPages: 11,
        backlinks: 14,
        trafficChange: 8,
        keywordsChange: -8,
        history: [
          { month: "2026-07", organicKeywords: 39, estimatedTraffic: 86 },
          { month: "2026-08", organicKeywords: 41, estimatedTraffic: 94 },
          { month: "2026-09", organicKeywords: 44, estimatedTraffic: 101 },
          { month: "2026-10", organicKeywords: 46, estimatedTraffic: 108 },
          { month: "2026-11", organicKeywords: 50, estimatedTraffic: 111 },
          { month: "2026-12", organicKeywords: 46, estimatedTraffic: 120 },
        ],
        closestKeywords: [
          { keyword: "sample retail shop", position: 3, volume: 210, cpc: 1.4, url: "https://sample.example/", liveUrl: "https://sample.example/" },
          { keyword: "sample sale collection", position: 8, volume: 140, cpc: 0.9, url: "https://sample.example/collections/sale", liveUrl: "https://sample.example/collections/sale" },
          { keyword: "sample contact", position: 9, volume: 36, cpc: 0.2, url: "https://sample.example/", liveUrl: "https://sample.example/" },
          { keyword: "sample gift wrap", position: 11, volume: 80, cpc: 0.7, url: "https://sample.example/", liveUrl: "https://sample.example/" },
          { keyword: "sample store hours", position: 14, volume: 90, cpc: 0.4, url: "https://sample.example/", liveUrl: "https://sample.example/" },
          { keyword: "sample return policy", position: 16, volume: 60, cpc: 0.3, url: "https://sample.example/", liveUrl: "https://sample.example/", noindex: true },
          { keyword: "sample shipping cost", position: 19, volume: 55, cpc: 0.5, url: "https://sample.example/", liveUrl: "https://sample.example/" },
          { keyword: "sample size chart", position: 22, volume: 48, cpc: 0.4, url: "https://sample.example/collections/sale", liveUrl: "https://sample.example/collections/sale" },
          { keyword: "sample product guide", position: 27, volume: 70, cpc: 0.6, url: "https://sample.example/products/missing", liveUrl: "https://sample.example/products/missing" },
          { keyword: "sample wholesale", position: 31, volume: 40, cpc: 1.1, url: "https://sample.example/", liveUrl: "https://sample.example/" },
        ],
        keywords: [
          { keyword: "sample retail shop", position: 3, volume: 210, cpc: 1.4, url: "https://sample.example/", liveUrl: "https://sample.example/" },
          { keyword: "sample sale collection", position: 8, volume: 140, cpc: 0.9, url: "https://sample.example/collections/sale", liveUrl: "https://sample.example/collections/sale" },
          { keyword: "sample store hours", position: 14, volume: 90, cpc: 0.4, url: "https://sample.example/", liveUrl: "https://sample.example/" },
          { keyword: "sample gift wrap", position: 11, volume: 80, cpc: 0.7, url: "https://sample.example/", liveUrl: "https://sample.example/" },
          { keyword: "sample product guide", position: 27, volume: 70, cpc: 0.6, url: "https://sample.example/products/missing", liveUrl: "https://sample.example/products/missing" },
          { keyword: "sample return policy", position: 16, volume: 60, cpc: 0.3, url: "https://sample.example/", liveUrl: "https://sample.example/", noindex: true },
          { keyword: "sample shipping cost", position: 19, volume: 55, cpc: 0.5, url: "https://sample.example/", liveUrl: "https://sample.example/" },
          { keyword: "sample size chart", position: 22, volume: 48, cpc: 0.4, url: "https://sample.example/collections/sale", liveUrl: "https://sample.example/collections/sale" },
          { keyword: "sample wholesale", position: 31, volume: 40, cpc: 1.1, url: "https://sample.example/", liveUrl: "https://sample.example/" },
          { keyword: "sample contact", position: 9, volume: 36, cpc: 0.2, url: "https://sample.example/", liveUrl: "https://sample.example/" },
        ],
        anchors: [
          { anchor: "sample retail", domains: 3, backlinks: 6 },
          { anchor: "sample.example", domains: 2, backlinks: 4 },
          { anchor: "visit sample shop", domains: 1, backlinks: 2 },
          { anchor: "sample sale", domains: 1, backlinks: 1 },
          { anchor: "local sample store", domains: 1, backlinks: 1 },
          { anchor: "sample.example/collections/sale", domains: 1, backlinks: 1 },
          { anchor: "shop sample gifts", domains: 1, backlinks: 1 },
          { anchor: "sample retail hours", domains: 1, backlinks: 1 },
        ],
        referringDomainRows: [
          { domain: "directory.example", backlinks: 5, country: "US" },
          { domain: "localguide.example", backlinks: 4, country: "US" },
          { domain: "shopnotes.example", backlinks: 3, country: "CA" },
          { domain: "citylist.example", backlinks: 2, country: "US" },
          { domain: "giftfinder.example", backlinks: 2, country: "US" },
          { domain: "marketweek.example", backlinks: 1, country: "GB" },
          { domain: "neighbor.example", backlinks: 1, country: "US" },
          { domain: "reviewlane.example", backlinks: 1, country: "US" },
        ],
        order: "volume",
        version: 5,
        note: "These sample Google figures are invented for the layout. A live report uses US estimates from a search-data provider. They are not Search Console clicks.",
      }}
      snapshotPending={false}
      snapshotError=""
    />
  );
}
