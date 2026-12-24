"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  toolCategories,
  tools,
  type ToolCategoryId,
} from "@/lib/tools/catalog";
import { isPaidResearchTool } from "@/lib/tools/paid-research";

export function CustomerDashTools({
  category,
  site,
  unlocked = false,
}: {
  category?: ToolCategoryId | "all";
  site?: string;
  unlocked?: boolean;
}) {
  const [query, setQuery] = useState("");
  const active = category && category !== "all" ? category : "all";

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((tool) => {
      if (active !== "all" && tool.category !== active) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.summary.toLowerCase().includes(q) ||
        tool.suiteEquivalent.toLowerCase().includes(q)
      );
    });
  }, [active, query]);

  const groups =
    active === "all"
      ? toolCategories
      : toolCategories.filter((item) => item.id === active);

  return (
    <section className="ss-dash-tools" aria-label="SEO tools">
      <div className="ss-dash-tools-head">
        <div>
          <p className="ss-dash-crumb">Toolkit</p>
          <h2>
            {active === "all"
              ? `${tools.length} digital tools`
              : toolCategories.find((item) => item.id === active)?.title}
          </h2>
          <p className="ss-dash-muted">
            The free scan covers your website and one other site. Keyword,
            ranking, and competitor keyword results stay locked until payment is
            confirmed.
            {site ? ` Working site: ${site}.` : " Add a website, then open any tool."}
          </p>
        </div>
        <label className="ss-dash-tools-search">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools"
            aria-label="Search tools"
          />
        </label>
      </div>

      {groups.map((group) => {
        const items = visible.filter((tool) => tool.category === group.id);
        if (!items.length) return null;
        return (
          <div key={group.id} className="ss-dash-tools-group">
            <div className="ss-dash-panel-head">
              <h3>{group.title}</h3>
              <span>{items.length} tools</span>
            </div>
            <div className="ss-dash-tools-grid">
              {items.map((tool) => {
                const locked = isPaidResearchTool(tool) && !unlocked;
                return (
                <Link
                  key={tool.slug}
                  href={
                    site
                      ? `/tools/${tool.slug}?site=${encodeURIComponent(site)}`
                      : `/tools/${tool.slug}`
                  }
                  className={locked ? "ss-dash-tool-card is-locked" : "ss-dash-tool-card"}
                >
                  <strong>{tool.name}</strong>
                  <em>{tool.suiteEquivalent === "—" || tool.suiteEquivalent.startsWith("—")
                    ? "ShelfSEO exclusive"
                    : `Like ${tool.suiteEquivalent}`}</em>
                  <p>{tool.summary}</p>
                  <span>{locked ? "Locked · pay to unlock" : "Open tool"}</span>
                </Link>
                );
              })}
            </div>
          </div>
        );
      })}

      {visible.length === 0 ? (
        <p className="ss-dash-muted">No tools match that search.</p>
      ) : null}
    </section>
  );
}

export function recommendedToolsForIssues(
  titles: string[],
): { slug: string; name: string }[] {
  const hay = titles.join(" ").toLowerCase();
  const picks = [
    { slug: "site-audit", name: "Site Audit", hit: true },
    { slug: "on-page-checker", name: "On-Page SEO Checker", hit: /title|meta|h1|schema/.test(hay) },
    { slug: "core-web-vitals", name: "Core Web Vitals", hit: /lcp|inp|cls|speed|paint/.test(hay) },
    { slug: "ai-visibility", name: "AI Visibility", hit: /ai|geo|citation/.test(hay) },
    { slug: "keyword-overview", name: "Keyword Overview", hit: true },
    { slug: "gbp-checklist", name: "GBP Checklist", hit: /local|gbp|review/.test(hay) },
  ];
  return picks.filter((item) => item.hit).slice(0, 4);
}
