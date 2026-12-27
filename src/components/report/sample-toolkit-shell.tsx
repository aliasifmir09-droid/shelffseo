"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { SampleReportBoard } from "@/components/report/sample-report-board";

type ToolId =
  | "overview"
  | "audit"
  | "tracking"
  | "rankings"
  | "pages"
  | "compare"
  | "gap"
  | "links-gap"
  | "keyword-overview"
  | "magic"
  | "backlinks";

const TOOL_GROUPS: { label: string; items: { id: ToolId; label: string }[] }[] = [
  { label: "SEO", items: [{ id: "overview", label: "Domain Overview" }] },
  { label: "On page", items: [{ id: "audit", label: "Site Audit" }] },
  { label: "Tracking", items: [{ id: "tracking", label: "Position Tracking" }] },
  {
    label: "Competitive Analysis",
    items: [
      { id: "rankings", label: "Organic Rankings" },
      { id: "pages", label: "Top Pages" },
      { id: "compare", label: "Compare Domains" },
      { id: "gap", label: "Keyword Gap" },
      { id: "links-gap", label: "Backlink Gap" },
    ],
  },
  {
    label: "Keywords",
    items: [
      { id: "keyword-overview", label: "Keyword Overview" },
      { id: "magic", label: "Keyword Magic Tool" },
    ],
  },
  { label: "Backlinks", items: [{ id: "backlinks", label: "Backlink Analytics" }] },
];

const KEYWORDS = [
  { keyword: "sample retail shop", position: 3, volume: 210, cpc: 1.4, page: "/" },
  { keyword: "sample sale collection", position: 8, volume: 140, cpc: 0.9, page: "/collections/sale" },
  { keyword: "sample contact", position: 9, volume: 36, cpc: 0.2, page: "/" },
  { keyword: "sample gift wrap", position: 11, volume: 80, cpc: 0.7, page: "/" },
  { keyword: "sample store hours", position: 14, volume: 90, cpc: 0.4, page: "/" },
  { keyword: "sample return policy", position: 16, volume: 60, cpc: 0.3, page: "/", noindex: true },
  { keyword: "sample shipping cost", position: 19, volume: 55, cpc: 0.5, page: "/" },
  { keyword: "sample size chart", position: 22, volume: 48, cpc: 0.4, page: "/collections/sale" },
  { keyword: "sample product guide", position: 27, volume: 70, cpc: 0.6, page: "/products/missing", failed: true },
  { keyword: "sample wholesale", position: 31, volume: 40, cpc: 1.1, page: "/" },
];

function Flag({ row }: { row: (typeof KEYWORDS)[number] }) {
  return (
    <>
      {row.failed ? <strong className="ss-rank-flag is-bad">Ranking page is a 404</strong> : null}
      {row.noindex ? <strong className="ss-rank-flag is-warn">Page is marked noindex</strong> : null}
    </>
  );
}

function SampleNote({ children }: { children: string }) {
  return <p className="ss-sample-tool-note">{children}</p>;
}

function LoginHint() {
  return (
    <p className="ss-sample-tool-login">
      This public sample uses invented figures.{" "}
      <Link href="/free-seo-checker">Check your website</Link> to open a real report after email login.
    </p>
  );
}

export function SampleToolkitShell() {
  const [tool, setTool] = useState<ToolId>("overview");
  const stageRef = useRef<HTMLDivElement>(null);
  const active = TOOL_GROUPS.flatMap((group) => group.items).find((item) => item.id === tool);

  function openTool(next: ToolId) {
    setTool(next);
    requestAnimationFrame(() => {
      stageRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
    });
  }

  return (
    <div className="ss-sample-shell">
      <aside className="ss-sample-rail" aria-label="Sample research tools">
        <p className="ss-sample-rail-kicker">Research tools</p>
        <p className="ss-sample-rail-site">sample.example</p>
        {TOOL_GROUPS.map((group) => (
          <div key={group.label} className="ss-sample-rail-group">
            <p>{group.label}</p>
            {group.items.map((item) => (
              <button
                key={item.id}
                type="button"
                className={item.id === tool ? "is-active" : undefined}
                onClick={() => openTool(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        ))}
      </aside>

      <div className="ss-sample-stage" ref={stageRef}>
        <div className="ss-sample-stage-bar">
          <div>
            <p>SEO toolkit · fictional sample</p>
            <strong>{active?.label || "Domain Overview"}</strong>
          </div>
          <span>United States · Google estimates</span>
        </div>

        {tool === "overview" ? <SampleReportBoard /> : null}

        {tool === "audit" ? (
          <section className="ss-sample-tool" aria-label="Site Audit">
            <h2>Site Audit</h2>
            <SampleNote>
              Live page check for the fictional sample. Score 72. Three pages opened, one page returned 404.
            </SampleNote>
            <div className="ss-sample-metrics">
              <div><span>Site score</span><strong>72</strong></div>
              <div><span>Pages checked</span><strong>3</strong></div>
              <div><span>Sitemap pages</span><strong>24</strong></div>
              <div><span>Problems</span><strong>3</strong></div>
            </div>
            <ul className="ss-sample-issues">
              <li>
                <strong>Some listed pages do not open</strong>
                <span>1 of 3 checked pages failed to open: /products/missing.</span>
                <em>Do this: restore the page, or point the link at a page that loads.</em>
              </li>
              <li>
                <strong>Some pages have more than one main heading</strong>
                <span>/collections/sale has more than one main heading.</span>
                <em>Do this: keep one main heading and turn the extras into normal headings.</em>
              </li>
              <li>
                <strong>Some pictures have no description</strong>
                <span>3 pictures on /collections/sale have no description.</span>
                <em>Do this: add a short description to each picture that has none.</em>
              </li>
            </ul>
            <LoginHint />
          </section>
        ) : null}

        {tool === "tracking" || tool === "rankings" ? (
          <section className="ss-sample-tool" aria-label={tool === "tracking" ? "Position Tracking" : "Organic Rankings"}>
            <h2>{tool === "tracking" ? "Position Tracking" : "Organic Rankings"}</h2>
            <SampleNote>
              {tool === "tracking"
                ? "Positions from the latest fictional check. A free login does not store a daily rank."
                : "Searches the fictional sample ranks for, closest to Google’s first page first. Showing 10 of 46."}
            </SampleNote>
            <table className="ss-sample-table">
              <thead>
                <tr>
                  <th>Keyword</th>
                  <th>Pos.</th>
                  <th>Volume</th>
                  <th>CPC</th>
                  <th>Page</th>
                </tr>
              </thead>
              <tbody>
                {KEYWORDS.map((row) => (
                  <tr key={row.keyword}>
                    <td>
                      {row.keyword}
                      <Flag row={row} />
                    </td>
                    <td>{row.position}</td>
                    <td>{row.volume}</td>
                    <td>${row.cpc.toFixed(2)}</td>
                    <td>{row.page}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <LoginHint />
          </section>
        ) : null}

        {tool === "pages" ? (
          <section className="ss-sample-tool" aria-label="Top Pages">
            <h2>Top Pages</h2>
            <SampleNote>
              Pages from the fictional sample, with invented visit estimates. The missing product page is a 404.
            </SampleNote>
            <table className="ss-sample-table">
              <thead>
                <tr>
                  <th>Page</th>
                  <th>Keywords</th>
                  <th>Est. visits</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>/</td>
                  <td>7</td>
                  <td>68</td>
                  <td>200</td>
                </tr>
                <tr>
                  <td>/collections/sale</td>
                  <td>2</td>
                  <td>28</td>
                  <td>200</td>
                </tr>
                <tr>
                  <td>
                    /products/missing
                    <strong className="ss-rank-flag is-bad">Ranking page is a 404</strong>
                  </td>
                  <td>1</td>
                  <td>0</td>
                  <td>404</td>
                </tr>
              </tbody>
            </table>
            <LoginHint />
          </section>
        ) : null}

        {tool === "compare" ? (
          <section className="ss-sample-tool" aria-label="Compare Domains">
            <h2>Compare Domains</h2>
            <SampleNote>
              Fictional comparison of sample.example and rival.example. A free login can run 8 competitor lookups a day.
            </SampleNote>
            <div className="ss-sample-metrics">
              <div><span>sample.example keywords</span><strong>46</strong></div>
              <div><span>rival.example keywords</span><strong>61</strong></div>
              <div><span>sample.example visits</span><strong>120</strong></div>
              <div><span>rival.example visits</span><strong>180</strong></div>
            </div>
            <table className="ss-sample-table">
              <thead>
                <tr>
                  <th>Their search</th>
                  <th>Pos.</th>
                  <th>Volume</th>
                  <th>Page</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>sample winter coats</td><td>4</td><td>160</td><td>/coats</td></tr>
                <tr><td>sample gift boxes</td><td>7</td><td>95</td><td>/gifts</td></tr>
                <tr><td>sample retail shop</td><td>6</td><td>210</td><td>/</td></tr>
                <tr><td>sample sale collection</td><td>4</td><td>140</td><td>/sale</td></tr>
                <tr><td>sample store pickup</td><td>9</td><td>70</td><td>/pickup</td></tr>
              </tbody>
            </table>
            <LoginHint />
          </section>
        ) : null}

        {tool === "gap" ? (
          <section className="ss-sample-tool" aria-label="Keyword Gap">
            <h2>Keyword Gap</h2>
            <SampleNote>
              Fictional gap against rival.example. Missing searches are ones they rank for and the sample does not.
            </SampleNote>
            <h3>They rank, you do not</h3>
            <table className="ss-sample-table">
              <thead>
                <tr>
                  <th>Keyword</th>
                  <th>Their position</th>
                  <th>Volume</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>sample winter coats</td><td>4</td><td>160</td></tr>
                <tr><td>sample gift boxes</td><td>7</td><td>95</td></tr>
                <tr><td>sample store pickup</td><td>9</td><td>70</td></tr>
              </tbody>
            </table>
            <h3>Both websites rank</h3>
            <table className="ss-sample-table">
              <thead>
                <tr>
                  <th>Keyword</th>
                  <th>You</th>
                  <th>Them</th>
                  <th>Volume</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>sample retail shop</td><td>3</td><td>6</td><td>210</td></tr>
                <tr><td>sample sale collection</td><td>8</td><td>4</td><td>140</td></tr>
              </tbody>
            </table>
            <LoginHint />
          </section>
        ) : null}

        {tool === "links-gap" ? (
          <section className="ss-sample-tool" aria-label="Backlink Gap">
            <h2>Backlink Gap</h2>
            <SampleNote>
              Fictional sites that link to rival.example and were not found linking to sample.example.
            </SampleNote>
            <table className="ss-sample-table">
              <thead>
                <tr>
                  <th>Linking site</th>
                  <th>Backlinks</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>rival-links.example</td><td>6</td></tr>
                <tr><td>shopweek.example</td><td>3</td></tr>
                <tr><td>giftpress.example</td><td>2</td></tr>
                <tr><td>citymarket.example</td><td>1</td></tr>
              </tbody>
            </table>
            <LoginHint />
          </section>
        ) : null}

        {tool === "keyword-overview" ? (
          <section className="ss-sample-tool" aria-label="Keyword Overview">
            <h2>Keyword Overview</h2>
            <SampleNote>
              Fictional overview for “sample retail shop”. A free login can run 10 keyword searches a day.
            </SampleNote>
            <div className="ss-sample-metrics">
              <div><span>Volume</span><strong>210</strong></div>
              <div><span>CPC</span><strong>$1.40</strong></div>
              <div><span>Sample position</span><strong>3</strong></div>
              <div><span>Ranking page</span><strong>/</strong></div>
            </div>
            <LoginHint />
          </section>
        ) : null}

        {tool === "magic" ? (
          <section className="ss-sample-tool" aria-label="Keyword Magic Tool">
            <h2>Keyword Magic Tool</h2>
            <SampleNote>
              Fictional related searches for “sample retail”. A free login can run 10 keyword searches a day.
            </SampleNote>
            <table className="ss-sample-table">
              <thead>
                <tr>
                  <th>Keyword</th>
                  <th>Volume</th>
                  <th>CPC</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>sample retail shop</td><td>210</td><td>$1.40</td></tr>
                <tr><td>sample retail near me</td><td>90</td><td>$0.80</td></tr>
                <tr><td>local sample store</td><td>70</td><td>$0.55</td></tr>
                <tr><td>sample retail hours</td><td>36</td><td>$0.20</td></tr>
                <tr><td>sample gift wrap</td><td>80</td><td>$0.70</td></tr>
                <tr><td>sample sale collection</td><td>140</td><td>$0.90</td></tr>
              </tbody>
            </table>
            <LoginHint />
          </section>
        ) : null}

        {tool === "backlinks" ? (
          <section className="ss-sample-tool" aria-label="Backlink Analytics">
            <h2>Backlink Analytics</h2>
            <SampleNote>
              Fictional sample: 14 inbound links from 6 websites. Showing 8 linking sites.
            </SampleNote>
            <div className="ss-sample-split">
              <table className="ss-sample-table">
                <thead>
                  <tr>
                    <th>Domain</th>
                    <th>Country</th>
                    <th>Backlinks</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>directory.example</td><td>US</td><td>5</td></tr>
                  <tr><td>localguide.example</td><td>US</td><td>4</td></tr>
                  <tr><td>shopnotes.example</td><td>CA</td><td>3</td></tr>
                  <tr><td>citylist.example</td><td>US</td><td>2</td></tr>
                  <tr><td>giftfinder.example</td><td>US</td><td>2</td></tr>
                  <tr><td>marketweek.example</td><td>GB</td><td>1</td></tr>
                  <tr><td>neighbor.example</td><td>US</td><td>1</td></tr>
                  <tr><td>reviewlane.example</td><td>US</td><td>1</td></tr>
                </tbody>
              </table>
              <table className="ss-sample-table">
                <thead>
                  <tr>
                    <th>Anchor</th>
                    <th>Domains</th>
                    <th>Backlinks</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>sample retail</td><td>3</td><td>6</td></tr>
                  <tr><td>sample.example</td><td>2</td><td>4</td></tr>
                  <tr><td>visit sample shop</td><td>1</td><td>2</td></tr>
                  <tr><td>sample sale</td><td>1</td><td>1</td></tr>
                  <tr><td>local sample store</td><td>1</td><td>1</td></tr>
                  <tr><td>sample.example/collections/sale</td><td>1</td><td>1</td></tr>
                  <tr><td>shop sample gifts</td><td>1</td><td>1</td></tr>
                  <tr><td>sample retail hours</td><td>1</td><td>1</td></tr>
                </tbody>
              </table>
            </div>
            <LoginHint />
          </section>
        ) : null}
      </div>
    </div>
  );
}
