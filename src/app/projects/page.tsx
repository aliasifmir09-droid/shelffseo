import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "@/components/site/app-shell";
import { DEMO_PLATFORM } from "@/lib/fixtures/demo-platform";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "ShelfSEO Projects — Semrush-style project hub for each storefront domain.",
};

const quickAccess = [
  {
    title: "ShelfSEO One",
    blurb: "Google + AI shopping visibility in one workflow",
    href: "/features",
    tag: "For you",
  },
  {
    title: "AI Visibility",
    blurb: "Track how AI engines cite and recommend your brand",
    href: "/tools#geo",
  },
  {
    title: "Traffic & market",
    blurb: "Competitive research, keywords, and rank tracking",
    href: "/tools#traffic",
  },
  {
    title: "Agent Readiness",
    blurb: "UCP/ACP checks so agents can discover and buy",
    href: "/tools/agent-readiness",
  },
];

const sampleProjects = [
  {
    domain: DEMO_PLATFORM.host,
    brand: DEMO_PLATFORM.brand,
    favicon: "L",
    aiVisibility: 41,
    aiDelta: "+8",
    mentions: 60,
    mentionsDelta: "+54",
    siteHealth: 56,
    visibility: "12%",
    organicTraffic: "128.4K",
    trafficDelta: "+18.2%",
    organicKeywords: "1.9K",
    keywordsDelta: "+9.4%",
    backlinks: "4.2K",
    backlinksDelta: "+2.1%",
  },
  {
    domain: "prospect-store.example",
    brand: "Prospect Store",
    favicon: "P",
    aiVisibility: 34,
    aiDelta: "+3",
    mentions: 28,
    mentionsDelta: "+11",
    siteHealth: 61,
    visibility: "7%",
    organicTraffic: "42.1K",
    trafficDelta: "+6.4%",
    organicKeywords: "840",
    keywordsDelta: "+4.1%",
    backlinks: "1.1K",
    backlinksDelta: "+1.2%",
  },
  {
    domain: "demo.outlet.example",
    brand: "Demo Outlet",
    favicon: "D",
    aiVisibility: 74,
    aiDelta: "+12",
    mentions: 112,
    mentionsDelta: "+22",
    siteHealth: 81,
    visibility: "29%",
    organicTraffic: "96.8K",
    trafficDelta: "+14.0%",
    organicKeywords: "2.4K",
    keywordsDelta: "+7.8%",
    backlinks: "6.8K",
    backlinksDelta: "+3.4%",
  },
];

export default function ProjectsPage() {
  return (
    <AppShell title="Projects" hideTitle>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {quickAccess.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="rounded-xl border border-[#E6EDF7] bg-white p-4 shadow-[0_1px_0_rgba(15,23,42,0.03)] transition hover:border-[#00B8D4]"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-bold text-[#0B1220]">{card.title}</p>
              {card.tag ? (
                <span className="rounded-md bg-[#E6FAFD] px-1.5 py-0.5 text-[10px] font-bold text-[#008CA3]">
                  {card.tag}
                </span>
              ) : null}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6B7C94]">
              {card.blurb}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold tracking-tight text-[#0B1220]">
          Projects
        </h1>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/prospect-pitch"
            className="rounded-md border border-[#E6EDF7] bg-white px-3 py-2 text-sm font-semibold text-[#0B1220] hover:border-[#00B8D4]"
          >
            Share
          </Link>
          <Link
            href={`/free-url-test?url=${encodeURIComponent(DEMO_PLATFORM.url)}&scan=1`}
            className="rounded-md bg-[#0B1220] px-3.5 py-2 text-sm font-semibold text-white hover:bg-[#152036]"
          >
            + Create project
          </Link>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-[#D6E8FF] bg-[#F0F7FF] px-4 py-3 text-sm text-[#334155]">
        Bring Google Search Console &amp; analytics into your projects to unlock
        live traffic and keyword columns.{" "}
        <Link href="/integrations" className="font-semibold text-[#155EEF]">
          Connect data →
        </Link>
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-[#E6EDF7] bg-white shadow-[0_1px_0_rgba(15,23,42,0.03)]">
        <table className="min-w-[980px] w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E6EDF7] bg-[#F8FAFD] text-[11px] font-bold uppercase tracking-wide text-[#6B7C94]">
              <th className="px-4 py-3 font-bold">Project</th>
              <th className="px-3 py-3 font-bold">AI Visibility</th>
              <th className="px-3 py-3 font-bold">Mentions</th>
              <th className="px-3 py-3 font-bold">Site Health</th>
              <th className="px-3 py-3 font-bold">Visibility</th>
              <th className="px-3 py-3 font-bold">Organic Traffic</th>
              <th className="px-3 py-3 font-bold">Organic Keywords</th>
              <th className="px-3 py-3 font-bold">Backlinks</th>
            </tr>
          </thead>
          <tbody>
            {sampleProjects.map((p) => (
              <tr
                key={p.domain}
                className="border-b border-[#E6EDF7] last:border-b-0 hover:bg-[#F8FAFD]/80"
              >
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#0B1220] text-xs font-bold text-[#7AD4E4]">
                      {p.favicon}
                    </span>
                    <div>
                      <p className="font-semibold text-[#0B1220]">{p.brand}</p>
                      <p className="font-mono text-[11px] text-[#6B7C94]">
                        {p.domain}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-4">
                  <p className="text-base font-bold tabular-nums text-[#0B1220]">
                    {p.aiVisibility}
                  </p>
                  <p className="text-xs font-semibold text-[#0F766E]">
                    {p.aiDelta}
                  </p>
                </td>
                <td className="px-3 py-4">
                  <p className="text-base font-bold tabular-nums">{p.mentions}</p>
                  <p className="text-xs font-semibold text-[#0F766E]">
                    {p.mentionsDelta}
                  </p>
                </td>
                <td className="px-3 py-4">
                  <p className="text-base font-bold tabular-nums">
                    {p.siteHealth}%
                  </p>
                </td>
                <td className="px-3 py-4">
                  <p className="text-base font-bold tabular-nums">
                    {p.visibility}
                  </p>
                </td>
                <td className="px-3 py-4">
                  <p className="text-base font-bold tabular-nums">
                    {p.organicTraffic}
                  </p>
                  <p className="text-xs font-semibold text-[#0F766E]">
                    {p.trafficDelta}
                  </p>
                </td>
                <td className="px-3 py-4">
                  <p className="text-base font-bold tabular-nums">
                    {p.organicKeywords}
                  </p>
                  <p className="text-xs font-semibold text-[#0F766E]">
                    {p.keywordsDelta}
                  </p>
                </td>
                <td className="px-3 py-4">
                  <p className="text-base font-bold tabular-nums">{p.backlinks}</p>
                  <p className="text-xs font-semibold text-[#0F766E]">
                    {p.backlinksDelta}
                  </p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-xs text-[#6B7C94]">
        Sample projects until live accounts are bound. Open{" "}
        <Link href="/tools" className="font-semibold text-[#008CA3]">
          toolkit
        </Link>{" "}
        or{" "}
        <Link href="/workspace" className="font-semibold text-[#008CA3]">
          workspace
        </Link>{" "}
        for any domain.
      </p>
    </AppShell>
  );
}
