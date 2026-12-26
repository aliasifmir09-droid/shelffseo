"use client";

import { WebsiteReport } from "@/components/report/website-report";

export function SampleReportBoard() {
  return (
    <WebsiteReport
      host="sample.example"
      checkedLabel="Fictional sample"
      summary="This sample uses invented site findings so you can see the report layout. It is not a live customer report, and it does not invent Google visit numbers."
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
      problems={[
        {
          id: "sample-broken",
          title: "Some listed pages do not open",
          detail: "1 of 3 checked pages failed to open: https://sample.example/products/missing.",
          serious: true,
        },
        {
          id: "sample-h1",
          title: "Some pages have more than one main heading",
          detail: "1 checked page has more than one main heading: https://sample.example/collections/sale.",
          serious: false,
        },
        {
          id: "sample-alt",
          title: "Some pictures on other pages have no description",
          detail: "3 pictures on 1 checked page have no description: https://sample.example/collections/sale.",
          serious: false,
        },
      ]}
      passed={["The site has a sitemap", "The homepage opens at one address"]}
      snapshot={null}
      snapshotPending={false}
      snapshotError="A live report shows estimated Google searches, visits, places, and links for the website you submit. This sample leaves those figures blank."
    />
  );
}
