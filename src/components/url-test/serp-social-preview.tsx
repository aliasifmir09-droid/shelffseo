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
    <div className="border-b border-[#E6EDF7] bg-white px-5 py-5 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#008CA3]">
            SERP & social preview
          </p>
          <p className="mt-1 max-w-2xl text-sm text-[#4A5B73]">
            How title and description may appear in Google, plus Open Graph /
            share-card readiness — standard on modern free SEO checkers.
          </p>
        </div>
        <span
          className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold ${
            preview.source === "live"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-[#D7E0EE] bg-[#F8FAFD] text-[#4A5B73]"
          }`}
        >
          {preview.source === "live" ? "Live meta" : "Sample preview"}
        </span>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-[#E6EDF7] bg-[#FCFDFE] p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[#6B7C94]">
            Google-style SERP
          </p>
          <div className="mt-3 font-sans">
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
          <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-[#4A5B73]">
            <span
              className={`rounded border px-2 py-0.5 ${
                preview.titleOk
                  ? "border-emerald-200 bg-emerald-50"
                  : "border-amber-200 bg-amber-50"
              }`}
            >
              Title {preview.titleChars} chars
            </span>
            <span
              className={`rounded border px-2 py-0.5 ${
                preview.descriptionOk
                  ? "border-emerald-200 bg-emerald-50"
                  : "border-amber-200 bg-amber-50"
              }`}
            >
              Description {preview.descriptionChars} chars
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-[#E6EDF7] bg-[#FCFDFE] p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[#6B7C94]">
            Share card (Open Graph)
          </p>
          <div className="mt-3 overflow-hidden rounded-md border border-[#D7E0EE] bg-white">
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
                  ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                  : "border-amber-200 bg-amber-50 text-amber-950"
              }`}
            >
              OG {preview.ogComplete ? "complete" : "incomplete"}
            </span>
            <span className="rounded border border-[#D7E0EE] bg-white px-2 py-0.5 text-[#4A5B73]">
              twitter:card {preview.twitterCard || "missing"}
            </span>
          </div>
        </div>
      </div>

      {preview.notes.length ? (
        <ul className="mt-4 space-y-1 text-xs text-[#4A5B73]">
          {preview.notes.map((note) => (
            <li key={note}>• {note}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
