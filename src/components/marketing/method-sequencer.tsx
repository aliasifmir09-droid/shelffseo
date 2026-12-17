"use client";

import { useEffect, useState } from "react";

const steps = [
  { id: "01", label: "Detect", detail: "Crawl blockers + intent gaps" },
  { id: "02", label: "Prioritize", detail: "Highest-impact work first" },
  { id: "03", label: "Design", detail: "Pages built to convert" },
  { id: "04", label: "Build", detail: "Ship production changes" },
  { id: "05", label: "Optimize", detail: "Google + AI surfaces" },
  { id: "06", label: "Verify", detail: "Prove what improved" },
];

/**
 * Live Detected → Verified sequencer — cycles the active step so the method
 * feels like a running system, not a static checklist.
 */
export function MethodSequencer() {
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);
    const onChange = () => setReduced(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const tick = window.setInterval(() => {
      setActive((current) => (current + 1) % steps.length);
    }, 1600);
    return () => window.clearInterval(tick);
  }, [reduced]);

  return (
    <section className="ss-method-seq relative overflow-hidden border-b border-white/5 text-white">
      <div className="ss-method-seq-grid absolute inset-0" aria-hidden />
      <div className="ss-method-seq-beam absolute inset-x-0 top-0 h-px" aria-hidden />
      <div className="ss-container relative py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
              The ShelfSEO method
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              <span className="sm:hidden">Find. Fix. Prove it.</span>
              <span className="hidden sm:inline">Detected work. Verified outcomes.</span>
            </h2>
            <p className="mt-3 max-w-xl text-[15px] text-white/65 sm:text-sm sm:text-white/55">
              <span className="sm:hidden">
                A clear loop you can follow — each step finishes before the next one starts.
              </span>
              <span className="hidden sm:inline">
                A live nationwide operating loop — not a static agency checklist. Each step ships, then
                the next one unlocks.
              </span>
            </p>
          </div>
          <p className="ss-method-seq-status font-mono text-[10px] uppercase tracking-[0.16em] text-[#86EFAC]">
            <i /> Active · {steps[active]?.label}
          </p>
        </div>

        <ol className="ss-method-seq-track mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {steps.map((step, index) => {
            const isActive = index === active;
            const isDone = index < active;
            return (
              <li
                key={step.id}
                className={`ss-method-seq-step ${isActive ? "is-active" : ""} ${isDone ? "is-done" : ""}`}
              >
                <div className="ss-method-seq-link" aria-hidden />
                <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#60A5FA]">
                  {step.id}
                </p>
                <p className="mt-3 text-lg font-semibold tracking-tight">{step.label}</p>
                <p className="mt-2 text-xs leading-relaxed text-white/50">{step.detail}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
