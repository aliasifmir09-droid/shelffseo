"use client";

import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { AuditResult } from "@/lib/audit/types";

function severityColor(severity: string) {
  if (severity === "critical") return "border-red-300 bg-red-50 text-red-900";
  if (severity === "high") return "border-amber-300 bg-amber-50 text-amber-950";
  return "border-border bg-muted text-foreground";
}

export function InsightsPanel({ audit }: { audit: AuditResult | null }) {
  if (!audit) {
    return (
      <div className="flex h-full flex-col justify-center gap-2 p-6 text-sm text-muted-foreground">
        <p className="font-medium text-foreground">Live SEO & GEO intelligence</p>
        <p>
          Run the Meridian product-page audit to load keyword demand, SERP
          layout, AI citations, and on-page issues.
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="border-b border-border px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-sm font-semibold tracking-tight">
            {audit.productName}
          </h2>
          <Badge variant="outline" className="font-mono text-[10px]">
            {audit.source === "sample" ? "sample data" : "DataForSEO"}
          </Badge>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Target · {audit.targetKeyword} · ~{audit.estimatedCostCents}¢ query
          cost
        </p>
      </div>

      <Tabs defaultValue="keywords" className="flex min-h-0 flex-1 flex-col">
        <TabsList className="mx-3 mt-3 grid w-auto grid-cols-4">
          <TabsTrigger value="keywords">Keywords</TabsTrigger>
          <TabsTrigger value="serp">SERP</TabsTrigger>
          <TabsTrigger value="geo">GEO</TabsTrigger>
          <TabsTrigger value="issues">Issues</TabsTrigger>
        </TabsList>

        <TabsContent
          value="keywords"
          className="min-h-0 flex-1 overflow-y-auto px-4 pb-4"
        >
          <ul className="space-y-3 pt-2">
            {audit.keywords.map((kw) => (
              <li key={kw.keyword} className="border-b border-border/60 pb-3">
                <p className="text-sm font-medium">{kw.keyword}</p>
                <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                  vol {kw.volume.toLocaleString()} · KD {kw.difficulty} ·{" "}
                  {kw.intent} · CPC ${kw.cpc.toFixed(2)}
                </p>
              </li>
            ))}
          </ul>
        </TabsContent>

        <TabsContent
          value="serp"
          className="min-h-0 flex-1 overflow-y-auto px-4 pb-4"
        >
          <ul className="space-y-3 pt-2">
            {audit.serp.map((row) => (
              <li key={`${row.position}-${row.title}`} className="pb-3">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="font-mono text-[10px]">
                    {row.type === "ai_overview"
                      ? "AI"
                      : row.position > 0
                        ? `#${row.position}`
                        : row.type}
                  </Badge>
                  <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
                    {row.type.replaceAll("_", " ")}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium leading-snug">
                  {row.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {row.description}
                </p>
              </li>
            ))}
          </ul>
        </TabsContent>

        <TabsContent
          value="geo"
          className="min-h-0 flex-1 overflow-y-auto px-4 pb-4"
        >
          <ul className="space-y-3 pt-2">
            {audit.geo.map((row) => (
              <li
                key={row.engine}
                className="rounded-md border border-border/80 bg-card/60 p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium">{row.engine}</p>
                  <Badge
                    variant="outline"
                    className={
                      row.cited
                        ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                        : "border-amber-300 bg-amber-50 text-amber-950"
                    }
                  >
                    {row.cited ? "Cited" : "Not cited"}
                  </Badge>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {row.snippet}
                </p>
                {row.competitorCited ? (
                  <p className="mt-2 font-mono text-[11px] text-primary">
                    Competitor cited: {row.competitorCited}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </TabsContent>

        <TabsContent
          value="issues"
          className="min-h-0 flex-1 overflow-y-auto px-4 pb-4"
        >
          <ul className="space-y-3 pt-2">
            {audit.issues.map((issue) => (
              <li key={issue.id} className="pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    className={severityColor(issue.severity)}
                  >
                    {issue.severity}
                  </Badge>
                  <span className="text-sm font-medium">{issue.title}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {issue.detail}
                </p>
                <p className="mt-1 font-mono text-[11px] text-primary">
                  {issue.fileHint}
                </p>
              </li>
            ))}
          </ul>
        </TabsContent>
      </Tabs>
    </div>
  );
}
