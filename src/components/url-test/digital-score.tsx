"use client";

import { useEffect, useState } from "react";

function useCountUp(value: number, duration = 900) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }
    const started = Date.now();
    const from = 0;
    const tick = window.setInterval(() => {
      const t = Math.min(1, (Date.now() - started) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(from + (value - from) * eased));
      if (t >= 1) window.clearInterval(tick);
    }, 20);
    return () => window.clearInterval(tick);
  }, [value, duration]);

  return display;
}

function toneFor(score: number) {
  if (score >= 80) return "good";
  if (score >= 55) return "warn";
  return "bad";
}

export function DigitalScoreRing({
  score,
  label = "SEO score",
  size = 128,
}: {
  score: number;
  label?: string;
  size?: number;
}) {
  const display = useCountUp(score);
  const tone = toneFor(score);
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(100, Math.max(0, display)) / 100) * circumference;

  return (
    <div className={`ss-score-ring ss-score-ring-${tone}`} style={{ width: size, height: size }}>
      <div className="ss-score-ring-glow" aria-hidden />
      <svg viewBox="0 0 100 100" className="ss-score-ring-svg" aria-hidden>
        <circle className="ss-score-ring-halo" cx="50" cy="50" r="48" />
        <circle className="ss-score-ring-track" cx="50" cy="50" r={radius} />
        <circle
          className="ss-score-ring-progress"
          cx="50"
          cy="50"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="ss-score-ring-label">
        <p className="ss-score-ring-value">
          {display}
          <span>/100</span>
        </p>
        <p className="ss-score-ring-caption">{label}</p>
      </div>
    </div>
  );
}

export function DigitalKpi({
  label,
  value,
  hint,
}: {
  label: string;
  value: number;
  hint: string;
}) {
  const display = useCountUp(value);
  const tone = toneFor(value);

  return (
    <div className={`ss-score-kpi ss-score-kpi-${tone}`}>
      <p className="ss-score-kpi-label">{label}</p>
      <p className="ss-score-kpi-value">
        {display}
        <span>/100</span>
      </p>
      <div className="ss-score-kpi-bar" aria-hidden>
        <span style={{ width: `${Math.min(100, Math.max(0, display))}%` }} />
      </div>
      <p className="ss-score-kpi-hint">{hint}</p>
    </div>
  );
}

export function DigitalScoreBar({
  label,
  score,
  hint,
}: {
  label: string;
  score: number;
  hint?: string;
}) {
  const display = useCountUp(score);
  const tone = toneFor(score);

  return (
    <div className={`ss-score-bar ss-score-bar-${tone}`}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="ss-score-bar-label">{label}</span>
        <span className="ss-score-bar-value">
          {display}
          <span>/100</span>
        </span>
      </div>
      <div className="ss-score-bar-track" aria-hidden>
        <span style={{ width: `${Math.min(100, Math.max(0, display))}%` }} />
      </div>
      {hint ? <p className="ss-score-bar-hint">{hint}</p> : null}
    </div>
  );
}
