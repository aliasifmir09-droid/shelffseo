"use client";

import { useEffect, useState } from "react";

const telemetry = [
  "CRAWL · index coverage mapped",
  "SCHEMA · entity graph online",
  "RANK · query→page paths ready",
  "AI · citation surfaces monitored",
  "FIX · approved diffs deployable",
  "VERIFY · re-scan queue armed",
  "USA · nationwide delivery mode",
  "RESULT · leads + sales target locked",
];

/**
 * Homepage-only digital presence: scroll beam, pointer field, live telemetry dock.
 * Respects prefers-reduced-motion.
 */
export function DigitalPresence() {
  const [progress, setProgress] = useState(0);
  const [line, setLine] = useState(telemetry[0]);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);
    const onChange = () => setReduced(media.matches);
    media.addEventListener("change", onChange);
    setReady(true);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!ready) return;

    const onScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setProgress(Math.min(100, Math.round((window.scrollY / max) * 100)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ready]);

  useEffect(() => {
    if (!ready || reduced) return;

    const onMove = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--ss-mx", `${event.clientX}px`);
      document.documentElement.style.setProperty("--ss-my", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [ready, reduced]);

  useEffect(() => {
    if (!ready) return;
    if (reduced) {
      setLine(telemetry[0]);
      return;
    }
    let index = 0;
    const tick = window.setInterval(() => {
      index = (index + 1) % telemetry.length;
      setLine(telemetry[index]);
    }, 2200);
    return () => window.clearInterval(tick);
  }, [ready, reduced]);

  if (!ready) return null;

  return (
    <>
      <div className="ss-digital-beam" aria-hidden>
        <span style={{ width: `${progress}%` }} />
      </div>
      {!reduced ? <div className="ss-digital-pointer" aria-hidden /> : null}
      <aside className="ss-digital-dock" aria-live="polite">
        <div className="ss-digital-dock-head">
          <span className="ss-digital-dock-dot" />
          <span>SS SYSTEMS</span>
          <span className="ss-digital-dock-pct">{progress}%</span>
        </div>
        <p className="ss-digital-dock-line">{line}</p>
      </aside>
    </>
  );
}
