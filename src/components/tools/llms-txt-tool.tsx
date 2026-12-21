"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  buildAxpProductSummary,
  buildLlmsJsonl,
  buildLlmsTxt,
} from "@/lib/agentic/llms-txt";
import type { ShelfSeoTool } from "@/lib/tools/catalog";
import { cn } from "@/lib/utils";

export function LlmsTxtTool({ tool }: { tool: ShelfSeoTool }) {
  const llms = buildLlmsTxt();
  const jsonl = buildLlmsJsonl();
  const axp = buildAxpProductSummary();
  const [copied, setCopied] = useState<"llms" | "jsonl" | "axp" | null>(null);

  async function copy(kind: "llms" | "jsonl" | "axp", text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  }

  return (
    <div className="space-y-4 text-[#0B1220]">
      <div className="space-y-4">
        <Link
          href="/tools"
          className="text-xs text-[#4A5B73] hover:text-[#008CA3]"
        >
          ← All tools
        </Link>
        <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#008CA3]">
          ShelfSEO exclusive · AXP
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
          {tool.name}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4A5B73]">{tool.summary}</p>
        <Badge variant="outline" className="mt-3 font-mono text-[10px]">
          sample · props-bound · never invent GTIN/price/returns
        </Badge>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <section className="overflow-hidden rounded-xl border border-[#C5D3E8] bg-white/95">
            <div className="flex items-center justify-between border-b border-[#C5D3E8] px-4 py-2">
              <span className="font-mono text-[11px] text-[#4A5B73]">
                public/llms.txt
              </span>
              <Button
                size="sm"
                variant="outline"
                className="h-7 rounded-md text-xs"
                onClick={() => copy("llms", llms)}
              >
                {copied === "llms" ? "Copied" : "Copy"}
              </Button>
            </div>
            <pre className="max-h-[420px] overflow-auto p-4 font-mono text-[11px] leading-relaxed text-[#07111F]">
              {llms}
            </pre>
          </section>

          <section className="overflow-hidden rounded-xl border border-[#C5D3E8] bg-white/95">
            <div className="flex items-center justify-between border-b border-[#C5D3E8] px-4 py-2">
              <span className="font-mono text-[11px] text-[#4A5B73]">
                public/llms.jsonl
              </span>
              <Button
                size="sm"
                variant="outline"
                className="h-7 rounded-md text-xs"
                onClick={() => copy("jsonl", jsonl)}
              >
                {copied === "jsonl" ? "Copied" : "Copy"}
              </Button>
            </div>
            <pre className="max-h-[420px] overflow-auto p-4 font-mono text-[11px] leading-relaxed text-[#07111F]">
              {jsonl}
            </pre>
          </section>

          <section className="overflow-hidden rounded-xl border border-[#C5D3E8] bg-white/95">
            <div className="flex items-center justify-between border-b border-[#C5D3E8] px-4 py-2">
              <span className="font-mono text-[11px] text-[#4A5B73]">
                AXP product summary (JSON)
              </span>
              <Button
                size="sm"
                variant="outline"
                className="h-7 rounded-md text-xs"
                onClick={() => copy("axp", axp)}
              >
                {copied === "axp" ? "Copied" : "Copy"}
              </Button>
            </div>
            <pre className="max-h-[420px] overflow-auto p-4 font-mono text-[11px] leading-relaxed text-[#07111F]">
              {axp}
            </pre>
          </section>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/tools/diff-pusher"
            className={cn(buttonVariants({ size: "sm" }), "rounded-md")}
          >
            Push as GitHub PR
          </Link>
          <Link
            href="/free-seo-checker"
            className={cn(
              buttonVariants({ size: "sm", variant: "outline" }),
              "rounded-md",
            )}
          >
            Free report + feed URL
          </Link>
        </div>
      </div>
    </div>
  );
}
