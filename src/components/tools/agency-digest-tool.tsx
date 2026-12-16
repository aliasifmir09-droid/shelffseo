"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sampleAgencyDigest } from "@/lib/geo/agency-digest";
import type { ShelfSeoTool } from "@/lib/tools/catalog";
import { cn } from "@/lib/utils";

export function AgencyDigestTool({ tool }: { tool: ShelfSeoTool }) {
  const [agencyName, setAgencyName] = useState("Peakline Agency");
  const [clientDomain, setClientDomain] = useState("shop.northline.example");
  const digest = sampleAgencyDigest({ agencyName, clientDomain });
  const [queued, setQueued] = useState(false);

  return (
    <div className="digital-lattice min-h-[100svh] text-[#07111F]">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <Link href="/tools" className="text-xs text-[#4A5B73] hover:text-[#008CA3]">
          ← All tools
        </Link>
        <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#008CA3]">
          Agency portal · white-label
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
          {tool.name}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4A5B73]">{tool.summary}</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <label className="text-sm">
            <span className="text-[#4A5B73]">Agency name</span>
            <Input
              className="mt-1 rounded-md bg-white"
              value={agencyName}
              onChange={(e) => setAgencyName(e.target.value)}
            />
          </label>
          <label className="text-sm">
            <span className="text-[#4A5B73]">Client domain</span>
            <Input
              className="mt-1 rounded-md bg-white"
              value={clientDomain}
              onChange={(e) => setClientDomain(e.target.value)}
            />
          </label>
        </div>
        <p className="mt-2 text-xs text-[#4A5B73]">
          Logo: {digest.logoPlaceholder} · weekly email stays preview-only until
          you bind outbound mail under App Secrets
        </p>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {digest.wins.map((win) => (
            <li
              key={win.title}
              className="rounded-xl border border-[#C5D3E8] bg-white/90 p-4"
            >
              <Badge variant="outline" className="font-mono text-[10px]">
                {win.type}
              </Badge>
              <h2 className="mt-2 font-semibold">{win.title}</h2>
              <p className="mt-1 text-sm text-[#4A5B73]">{win.detail}</p>
            </li>
          ))}
        </ul>

        <section className="mt-8 overflow-hidden rounded-xl border border-[#C5D3E8] bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C5D3E8] px-4 py-2">
            <span className="font-mono text-[11px] text-[#4A5B73]">
              {digest.weekLabel} · HTML preview
            </span>
            <Button
              size="sm"
              className="rounded-md"
              onClick={() => setQueued(true)}
            >
              {queued ? "Digest queued (sample)" : "Queue weekly send"}
            </Button>
          </div>
          <iframe
            title="Digest preview"
            className="h-[420px] w-full bg-[#F2F6FC]"
            srcDoc={digest.htmlPreview}
          />
        </section>

        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/prospect-pitch"
            className={cn(buttonVariants({ size: "sm" }), "rounded-md")}
          >
            Prospect pitch
          </Link>
          <Link
            href="/tools/bot-revenue-attribution"
            className={cn(
              buttonVariants({ size: "sm", variant: "outline" }),
              "rounded-md",
            )}
          >
            Revenue attribution
          </Link>
        </div>
      </div>
    </div>
  );
}
