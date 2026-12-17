"use client";

import {
  serpDescriptionDisplay,
  serpTitleDisplay,
  type PagePreview,
} from "@/lib/url-test/page-preview";

export function SerpSocialPreview({ preview }: { preview: PagePreview }) {
  const shareTitle = preview.ogTitle || preview.title;
  const shareDescription = preview.ogDescription || preview.description;

  return (
    <div className="ss-report-panel border-b border-white/10 px-5 py-6 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5EEAD4]">
            SERP & social preview
          </p>
          <p className="mt-1 max-w-2xl text-sm text-white/60">
            How title and description may appear in Google, plus Open Graph /
            share-card readiness.
          </p>
        </div>
        <span
          className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
            preview.source === "live"
              ? "border-[#22C55E]/40 bg-[#22C55E]/15 text-[#86EFAC]"
              : "border-white/15 bg-white/5 text-white/55"
          }`}
        >
          {preview.source === "live" ? "Live meta" : "Sample preview"}
        </span>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-white/12 bg-white/[0.04] p-4">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
            Google-style SERP
          </p>
          <div className="mt-3 rounded-lg border border-white/10 bg-white px-3 py-3 font-sans">
            <p className="truncate text-sm text-[#202124]">
              {preview.displayUrl}
            </p>
            <p className="mt-1 text-xl leading-snug text-[#1a0dab]">
              {serpTitleDisplay(preview)}
            </p>
            <p className="mt-1 text-sm leading-snug text-[#4d5156]">
              {serpDescriptionDisplay(preview)}
            </p>
          </div>
          <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-white/55">
            <span
              className={`rounded border px-2 py-0.5 ${
                preview.titleOk
                  ? "border-[#22C55E]/35 bg-[#22C55E]/10 text-[#86EFAC]"
                  : "border-amber-300/35 bg-amber-400/10 text-amber-100"
              }`}
            >
              Title {preview.titleChars} chars
            </span>
            <span
              className={`rounded border px-2 py-0.5 ${
                preview.descriptionOk
                  ? "border-[#22C55E]/35 bg-[#22C55E]/10 text-[#86EFAC]"
                  : "border-amber-300/35 bg-amber-400/10 text-amber-100"
              }`}
            >
              Description {preview.descriptionChars} chars
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-white/12 bg-white/[0.04] p-4">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
            Share card (Open Graph)
          </p>
          <div className="mt-3 overflow-hidden rounded-lg border border-white/12 bg-white">
            <div
              className={`flex h-28 items-center justify-center text-xs ${
                preview.ogImage
                  ? "bg-[#E8EEF7] text-[#4A5B73]"
                  : "bg-[#F1F5F9] text-[#6B7C94]"
              }`}
            >
              {preview.ogImage ? "og:image present" : "No og:image"}
            </div>
            <div className="space-y-1 border-t border-[#E6EDF7] px-3 py-2.5">
              <p className="text-[10px] uppercase tracking-wide text-[#6B7C94]">
                {preview.displayUrl.replace(/^https?:\/\//, "").split("/")[0]}
              </p>
              <p className="line-clamp-2 text-sm font-semibold text-[#0B1220]">
                {shareTitle}
              </p>
              <p className="line-clamp-2 text-xs text-[#4A5B73]">
                {shareDescription}
              </p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
            <span
              className={`rounded border px-2 py-0.5 ${
                preview.ogComplete
                  ? "border-[#22C55E]/35 bg-[#22C55E]/10 text-[#86EFAC]"
                  : "border-amber-300/35 bg-amber-400/10 text-amber-100"
              }`}
            >
              OG {preview.ogComplete ? "complete" : "incomplete"}
            </span>
            <span className="rounded border border-white/15 bg-white/5 px-2 py-0.5 text-white/55">
              twitter:card {preview.twitterCard || "missing"}
            </span>
          </div>
        </div>
      </div>

      {preview.notes.length ? (
        <ul className="mt-4 space-y-1 text-xs text-white/55">
          {preview.notes.map((note) => (
            <li key={note}>• {note}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
