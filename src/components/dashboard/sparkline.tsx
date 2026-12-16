/** Tiny inline charts for free-trial KPI tiles — no chart library. */

export function Sparkline({
  points,
  className = "h-10 w-full",
  stroke = "#00B8D4",
  fill = "rgba(0,184,212,0.14)",
}: {
  points: number[];
  className?: string;
  stroke?: string;
  fill?: string;
}) {
  const w = 120;
  const h = 40;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = Math.max(1, max - min);
  const coords = points.map((v, i) => {
    const x = (i / Math.max(1, points.length - 1)) * w;
    const y = h - ((v - min) / span) * (h - 4) - 2;
    return `${x},${y}`;
  });
  const line = coords.join(" ");
  const area = `0,${h} ${line} ${w},${h}`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} aria-hidden>
      <polyline points={area} fill={fill} stroke="none" />
      <polyline
        points={line}
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MiniBars({
  values,
  className = "flex h-10 items-end gap-1",
  color = "#00B8D4",
}: {
  values: number[];
  className?: string;
  color?: string;
}) {
  const max = Math.max(...values, 1);
  return (
    <div className={className} aria-hidden>
      {values.map((v, i) => (
        <span
          key={i}
          className="w-2 rounded-sm"
          style={{
            height: `${Math.max(12, (v / max) * 100)}%`,
            backgroundColor: color,
            opacity: 0.45 + (i / values.length) * 0.55,
          }}
        />
      ))}
    </div>
  );
}
