"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { startFreeSeoReport, withWebsiteProtocol } from "@/lib/free-report/start";

export function FrontSeoSearch() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const nextUrl = withWebsiteProtocol(url);
    if (!nextUrl) {
      setError("Enter a website, for example yourbusiness.com.");
      return;
    }
    try {
      const parsed = new URL(nextUrl);
      if (!parsed.hostname.includes(".")) throw new Error();
    } catch {
      setError("Enter a valid website, for example yourbusiness.com.");
      return;
    }
    setError("");
    setPending(true);
    const next = await startFreeSeoReport(nextUrl);
    router.push(next);
  }

  return (
    <section className="border-b border-white/10 bg-[var(--ss-near-black)] text-white">
      <div className="ss-container py-8 sm:py-12">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5EEAD4]">
          Free SEO analysis
        </p>
        <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
          Paste your website. Get the SEO report.
        </h2>
        <p className="mt-3 max-w-2xl text-base text-white/70">
          Log in once with your email. Each email gets one free report for one website, one time.
        </p>
        <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="front-seo-url">
            Website to analyze
          </label>
          <Input
            id="front-seo-url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="yourbusiness.com"
            inputMode="url"
            autoComplete="url"
            className="!h-14 w-full rounded-xl border-white/20 bg-white px-4 text-base text-[var(--ss-near-black)] placeholder:text-slate-400 sm:flex-1 md:text-lg"
          />
          <Button
            type="submit"
            disabled={pending}
            className="!h-14 w-full rounded-xl bg-white px-6 text-base font-semibold text-[var(--ss-near-black)] hover:bg-white/90 sm:w-auto"
          >
            {pending ? "Opening…" : "Get SEO analysis"}
          </Button>
        </form>
        {error ? <p className="mt-3 text-sm text-[#FCA5A5]">{error}</p> : null}
      </div>
    </section>
  );
}
