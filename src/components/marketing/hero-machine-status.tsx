"use client";

import { useEffect, useState } from "react";

const STATUS_LINES = [
  "CRAWLING SEO SIGNALS…",
  "SEARCHING KEYWORDS…",
  "ANALYZING PAGES…",
  "READING AI ANSWER SURFACES…",
  "MAPPING INTENT → PAGES…",
  "CHECKING INDEX COVERAGE…",
  "DETECTED → VERIFIED",
];

/**
 * Homepage-style machine words: typing SEO/AI status lines.
 * Used on every marketing page hero (not the Observatory homepage).
 */
export function HeroMachineStatus() {
  const [lineIndex, setLineIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);
    const onChange = () => setReduced(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const full = STATUS_LINES[lineIndex] ?? STATUS_LINES[0];

    if (reduced) {
      setTyped(full);
      const next = window.setTimeout(() => {
        setLineIndex((i) => (i + 1) % STATUS_LINES.length);
      }, 2200);
      return () => window.clearTimeout(next);
    }

    setTyped("");
    let i = 0;
    const typeTimer = window.setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) {
        window.clearInterval(typeTimer);
      }
    }, 28);

    const hold = Math.max(1400, full.length * 28 + 900);
    const next = window.setTimeout(() => {
      setLineIndex((idx) => (idx + 1) % STATUS_LINES.length);
    }, hold);

    return () => {
      window.clearInterval(typeTimer);
      window.clearTimeout(next);
    };
  }, [lineIndex, reduced]);

  return (
    <div className="ss-hero-machine" aria-live="polite" aria-atomic="true">
      <div className="ss-hero-machine-bar">
        <span className="ss-hero-machine-dot" />
        <span className="ss-hero-machine-label">ShelfSEO · SEO + AI agent</span>
        <span className="ss-hero-machine-meta">NYC · USA · LIVE</span>
      </div>
      <div className="ss-hero-machine-line">
        <span className="ss-hero-machine-prompt">&gt;</span>
        <span className="ss-hero-machine-text">{typed}</span>
        <span className="ss-hero-machine-caret" aria-hidden />
      </div>
      <div className="ss-hero-machine-log" aria-hidden>
        {STATUS_LINES.slice(0, 3).map((line, index) => (
          <div
            key={line}
            className={
              index === lineIndex % 3
                ? "ss-hero-machine-log-item is-active"
                : "ss-hero-machine-log-item"
            }
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}
