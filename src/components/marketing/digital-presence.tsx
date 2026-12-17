"use client";

import { useEffect, useState } from "react";

const telemetry = [
  "Finding what blocks your visibility",
  "Mapping pages to customer searches",
  "Checking Google + AI answer surfaces",
  "Preparing approved fixes to ship",
  "Verifying what improved after launch",
  "Nationwide delivery systems online",
  "Focused on leads, calls, and sales",
];

/**
 * Homepage digital presence: scroll beam + desktop telemetry dock.
 * Dock stays off phones so CTAs stay easy to reach.
 */
export function DigitalPresence() {
  const [progress, setProgress] = useState(0);
  const [line, setLine] = useState(telemetry[0]);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);
  const [showDock, setShowDock] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 768px)");
    setReduced(motion.matches);
    setShowDock(desktop.matches);

    const onMotion = () => setReduced(motion.matches);
    const onDesktop = () => setShowDock(desktop.matches);
    motion.addEventListener("change", onMotion);
    desktop.addEventListener("change", onDesktop);
    setReady(true);
    return () => {
      motion.removeEventListener("change", onMotion);
      desktop.removeEventListener("change", onDesktop);
    };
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
    if (!ready || reduced || !showDock) return;

    const onMove = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--ss-mx", `${event.clientX}px`);
      document.documentElement.style.setProperty("--ss-my", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [ready, reduced, showDock]);

  useEffect(() => {
    if (!ready || !showDock) return;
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
  }, [ready, reduced, showDock]);

  if (!ready) return null;

  return (
    <>
      <div className="ss-digital-beam" aria-hidden>
        <span style={{ width: `${progress}%` }} />
      </div>
      {showDock && !reduced ? <div className="ss-digital-pointer" aria-hidden /> : null}
      {showDock ? (
        <aside className="ss-digital-dock" aria-live="polite">
          <div className="ss-digital-dock-head">
            <span className="ss-digital-dock-dot" />
            <span>Systems live</span>
            <span className="ss-digital-dock-pct">{progress}%</span>
          </div>
          <p className="ss-digital-dock-line">{line}</p>
        </aside>
      ) : null}
    </>
  );
}
