"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { companyContact } from "@/lib/content/company-contact";
import {
  estimateProject,
  formatEstimateRange,
  type EstimatorAnswers,
  type ProjectKind,
} from "@/lib/content/project-estimator";
import { cn } from "@/lib/utils";

const defaultAnswers: EstimatorAnswers = {
  kind: "website",
  pages: "5",
  needsEcommerce: false,
  needsBooking: false,
  needsSeoOngoing: false,
  appScope: "none",
  platforms: "na",
};

export function ProjectCostEstimator() {
  const [answers, setAnswers] = useState<EstimatorAnswers>(defaultAnswers);
  const result = useMemo(() => estimateProject(answers), [answers]);

  function setKind(kind: ProjectKind) {
    setAnswers((prev) => ({
      ...prev,
      kind,
      appScope: kind === "website" ? "none" : prev.appScope === "none" ? "mvp" : prev.appScope,
      platforms: kind === "website" ? "na" : prev.platforms === "na" ? "one" : prev.platforms,
      pages: kind === "app" ? "unknown" : prev.pages === "unknown" ? "5" : prev.pages,
    }));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="ss-card space-y-5 p-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--ss-teal)]">
            Free estimator
          </p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight">
            What are you building?
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              ["website", "Website"],
              ["app", "Mobile app"],
              ["both", "Website + app"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setKind(id)}
              className={`rounded-md border px-3 py-2 text-sm font-semibold ${
                answers.kind === id
                  ? "border-[var(--ss-blue)] bg-[var(--ss-blue)] text-white"
                  : "border-[var(--ss-border)] bg-white text-[var(--ss-ink)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {answers.kind !== "app" ? (
          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold">About how many pages?</legend>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["5", "Up to 5"],
                  ["15", "10–15"],
                  ["40", "20+ / corporate"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setAnswers((p) => ({ ...p, pages: id }))}
                  className={`rounded-md border px-3 py-2 text-sm ${
                    answers.pages === id
                      ? "border-[var(--ss-blue)] bg-[var(--ss-bg)] font-semibold"
                      : "border-[var(--ss-border)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>
        ) : null}

        {answers.kind !== "app" ? (
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={answers.needsEcommerce}
                onChange={(e) =>
                  setAnswers((p) => ({ ...p, needsEcommerce: e.target.checked }))
                }
              />
              Ecommerce / catalog
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={answers.needsBooking}
                onChange={(e) =>
                  setAnswers((p) => ({ ...p, needsBooking: e.target.checked }))
                }
              />
              Booking or payments on the site
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={answers.needsSeoOngoing}
                onChange={(e) =>
                  setAnswers((p) => ({
                    ...p,
                    needsSeoOngoing: e.target.checked,
                  }))
                }
              />
              Want monthly SEO after launch
            </label>
          </div>
        ) : null}

        {answers.kind !== "website" ? (
          <>
            <fieldset className="space-y-2">
              <legend className="text-sm font-semibold">App scope</legend>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ["mvp", "MVP"],
                    ["growth", "Growth"],
                    ["product", "Complex product"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setAnswers((p) => ({ ...p, appScope: id }))}
                    className={`rounded-md border px-3 py-2 text-sm ${
                      answers.appScope === id
                        ? "border-[var(--ss-blue)] bg-[var(--ss-bg)] font-semibold"
                        : "border-[var(--ss-border)]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="space-y-2">
              <legend className="text-sm font-semibold">Stores</legend>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ["one", "One platform"],
                    ["both", "iOS + Android"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setAnswers((p) => ({ ...p, platforms: id }))}
                    className={`rounded-md border px-3 py-2 text-sm ${
                      answers.platforms === id
                        ? "border-[var(--ss-blue)] bg-[var(--ss-bg)] font-semibold"
                        : "border-[var(--ss-border)]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
          </>
        ) : null}
      </div>

      <div className="ss-card border-[var(--ss-blue)] bg-white p-6">
        <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--ss-teal)]">
          Estimated range
        </p>
        <p className="mt-2 font-mono text-3xl font-bold text-[var(--ss-blue)]">
          {formatEstimateRange(result)}
        </p>
        <p className="mt-2 text-sm font-semibold text-[var(--ss-ink)]">
          Likely fit: {result.packageHint}
        </p>
        <p className="mt-1 text-xs text-[var(--ss-ink-soft)]">
          Timeline: {result.timeline}
        </p>
        <ul className="mt-4 space-y-2 text-sm text-[var(--ss-ink-soft)]">
          {result.notes.map((note) => (
            <li key={note}>• {note}</li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={result.href}
            className={cn(
              buttonVariants(),
              "rounded-md bg-[var(--ss-blue)] font-semibold text-white hover:bg-[var(--ss-blue)]/90",
            )}
          >
            View this package
          </Link>
          <a
            href={companyContact.phoneHref}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "rounded-md",
            )}
          >
            Call {companyContact.phone}
          </a>
          <Link
            href="/free-seo-checker"
            className="inline-flex items-center text-sm font-semibold text-[var(--ss-blue)]"
          >
            Or get a free SEO report →
          </Link>
        </div>
      </div>
    </div>
  );
}
