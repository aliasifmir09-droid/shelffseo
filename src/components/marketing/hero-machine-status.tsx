"use client";

import { useEffect, useMemo, useState } from "react";

type HeroMachineStatusProps = {
  label: string;
  lines: string[];
  slogan: string;
};

/**
 * Homepage-style machine words — lines + slogan change per page.
 */
export function HeroMachineStatus({ label, lines, slogan }: HeroMachineStatusProps) {
  const statusLines = useMemo(
    () => (lines.length ? lines : ["SEO, websites, and apps"]),
    [lines],
  );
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

  // Reset when page slogan/lines change (client navigation).
  useEffect(() => {
    setLineIndex(0);
    setTyped("");
  }, [slogan, statusLines]);

  useEffect(() => {
    const full = statusLines[lineIndex] ?? statusLines[0] ?? "";

    if (reduced) {
      setTyped(full);
      const next = window.setTimeout(() => {
        setLineIndex((i) => (i + 1) % statusLines.length);
      }, 2200);
      return () => window.clearTimeout(next);
    }

    setTyped("");
    let i = 0;
    const typeTimer = window.setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) window.clearInterval(typeTimer);
    }, 26);

    const hold = Math.max(1500, full.length * 26 + 950);
    const next = window.setTimeout(() => {
      setLineIndex((idx) => (idx + 1) % statusLines.length);
    }, hold);

    return () => {
      window.clearInterval(typeTimer);
      window.clearTimeout(next);
    };
  }, [lineIndex, reduced, statusLines]);

  const logLines = statusLines.slice(0, 3);

  return (
    <div className="ss-hero-machine" aria-live="polite" aria-atomic="true">
      <div className="ss-hero-machine-bar">
        <span className="ss-hero-machine-dot" />
        <span className="ss-hero-machine-label">{label}</span>
        <span className="ss-hero-machine-meta">NYC · Nationwide</span>
      </div>
      <div className="ss-hero-machine-slogan" title={slogan}>
        {slogan}
      </div>
      <div className="ss-hero-machine-line">
        <span className="ss-hero-machine-prompt">&gt;</span>
        <span className="ss-hero-machine-text">{typed}</span>
        <span className="ss-hero-machine-caret" aria-hidden />
      </div>
      <div className="ss-hero-machine-log" aria-hidden>
        {logLines.map((line, index) => (
          <div
            key={`${line}-${index}`}
            className={
              statusLines[lineIndex] === line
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
