"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sampleProspectPitch } from "@/lib/agentic/prospect-pitch";
import { cn } from "@/lib/utils";

export function ProspectPitchPage() {
  const [domain, setDomain] = useState("prospect-store.example");
  const [scanned, setScanned] = useState(domain);
  const pitch = useMemo(() => sampleProspectPitch(scanned), [scanned]);
  const [copied, setCopied] = useState(false);

  function runPitch() {
    const cleaned = domain.trim().replace(/^https?:\/\//, "") || scanned;
    setScanned(cleaned);
  }

  async function copyShare() {
    const url = `https://shelfseo.com/prospect-pitch?d=${encodeURIComponent(pitch.domain)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-5 text-[#0B1220]">
        <div className="rounded-2xl border border-[#E8EAF2] bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.04)] sm:p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#008CA3]">
          Agency magnet · Free prospect pitch
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">
          Before vs After — close the GEO deal
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4A5B73]">
          Instant shareable audit + live diff preview for any prospect domain.
          Shows Semrush-class gaps plus ShelfSEO exclusives Semrush, Ahrefs,
          Profound, Otterly, and Scrunch leave on the table. Sample labeled
          until live secrets.
        </p>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center">
          <Input
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="prospect-store.com"
            className="max-w-md rounded-md bg-white"
          />
          <Button className="rounded-md" onClick={runPitch}>
            Run pitch
          </Button>
          <Button
            variant="outline"
            className="rounded-md"
            onClick={copyShare}
          >
            {copied ? "Link copied" : "Copy share link"}
          </Button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Badge variant="outline" className="font-mono text-[10px]">
            {pitch.domain}
          </Badge>
          <Badge variant="outline" className="font-mono text-[10px]">
            sample · {pitch.shareSlug}
          </Badge>
        </div>
        </div>

        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold">
          {pitch.headline}
        </h2>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {pitch.metrics.map((m) => (
            <article
              key={m.label}
              className="rounded-xl border border-[#C5D3E8] bg-white/90 p-4"
            >
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#4A5B73]">
                {m.label}
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-mono text-sm text-[#4A5B73] line-through">
                  {m.before}
                </span>
                <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#008CA3]">
                  {m.after}
                </span>
              </div>
            </article>
          ))}
        </div>

        <ul className="mt-8 space-y-3">
          {pitch.findings.map((f) => (
            <li
              key={f.title}
              className="rounded-xl border border-[#C5D3E8] bg-white/90 p-4"
            >
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold">{f.title}</h3>
                {f.exclusive ? (
                  <Badge className="bg-[#07111F] text-[10px] text-white">
                    ShelfSEO exclusive
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-[10px]">
                    Suite parity
                  </Badge>
                )}
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <p className="text-sm text-[#4A5B73]">
                  <span className="font-semibold text-[#07111F]">Before: </span>
                  {f.before}
                </p>
                <p className="text-sm text-[#4A5B73]">
                  <span className="font-semibold text-[#008CA3]">After: </span>
                  {f.after}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <section className="mt-10 overflow-hidden rounded-xl border border-[#C5D3E8] bg-[#07111F] text-[#E8EEF8]">
          <div className="border-b border-white/10 px-4 py-2 font-mono text-[11px] text-[#8BA3C4]">
            Live diff preview · {pitch.diffPreview.filePath}
          </div>
          <div className="grid gap-0 md:grid-cols-2">
            <pre className="overflow-auto border-b border-white/10 p-4 font-mono text-[11px] leading-relaxed text-red-200 md:border-b-0 md:border-r md:border-white/10">
              {pitch.diffPreview.before}
            </pre>
            <pre className="overflow-auto p-4 font-mono text-[11px] leading-relaxed text-emerald-200">
              {pitch.diffPreview.after}
            </pre>
          </div>
        </section>

        <div className="mt-8 flex flex-wrap gap-2">
          <Link
            href="/free-url-test?scan=1"
            className={cn(buttonVariants({ size: "sm" }), "rounded-md")}
          >
            Free URL test
          </Link>
          <Link
            href="/tools/diff-pusher"
            className={cn(
              buttonVariants({ size: "sm", variant: "outline" }),
              "rounded-md border-[#C5D3E8] bg-white",
            )}
          >
            One-click Shopify / GitHub
          </Link>
          <Link
            href="/workspace"
            className={cn(
              buttonVariants({ size: "sm", variant: "outline" }),
              "rounded-md border-[#C5D3E8] bg-white",
            )}
          >
            Unlock Autopilot
          </Link>
        </div>
    </div>
  );
}
