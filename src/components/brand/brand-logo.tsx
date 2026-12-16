import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href?: string | null;
  className?: string;
  markOnly?: boolean;
  /** light = navy tile on light UI; dark = white mark for navy headers; mono = single-ink */
  tone?: "light" | "dark" | "mono";
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { mark: 28, word: "text-[15px]", gap: "gap-2" },
  md: { mark: 34, word: "text-[17px]", gap: "gap-2.5" },
  lg: { mark: 44, word: "text-[22px]", gap: "gap-3" },
};

type MarkTone = "color" | "onDark" | "mono" | "black" | "white";

/**
 * Visibility shelf mark — Direction 1 (layered shelf):
 * three horizontal shelf bars + a rising right bar for growth,
 * with a small highlight gap for discovery / search visibility.
 */
export function BrandMark({
  size = 34,
  className,
  tone = "light",
  variant,
}: {
  size?: number;
  className?: string;
  tone?: "light" | "dark" | "mono";
  variant?: MarkTone;
}) {
  const mode: MarkTone =
    variant ??
    (tone === "dark" ? "onDark" : tone === "mono" ? "mono" : "color");

  const palette = {
    color: {
      tile: "#0B1220",
      shelfLow: "#64748B",
      shelfMid: "#2563EB",
      shelfHigh: "#0F766E",
      rise: "#14B8A6",
      gap: "#FFFFFF",
    },
    onDark: {
      tile: "#FFFFFF",
      shelfLow: "#CBD5E1",
      shelfMid: "#2563EB",
      shelfHigh: "#0F766E",
      rise: "#0F766E",
      gap: "#0B1220",
    },
    mono: {
      tile: "#0B1220",
      shelfLow: "#94A3B8",
      shelfMid: "#E2E8F0",
      shelfHigh: "#FFFFFF",
      rise: "#FFFFFF",
      gap: "#0B1220",
    },
    black: {
      tile: "transparent",
      shelfLow: "#0B1220",
      shelfMid: "#0B1220",
      shelfHigh: "#0B1220",
      rise: "#0B1220",
      gap: "#FFFFFF",
    },
    white: {
      tile: "transparent",
      shelfLow: "#FFFFFF",
      shelfMid: "#FFFFFF",
      shelfHigh: "#FFFFFF",
      rise: "#FFFFFF",
      gap: "transparent",
    },
  }[mode];

  const showTile = mode !== "black" && mode !== "white";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("ss-logo-shine shrink-0", className)}
      aria-hidden="true"
    >
      {showTile ? <rect width="64" height="64" rx="14" fill={palette.tile} /> : null}

      {/* Bottom shelf */}
      <rect x="12" y="42" width="28" height="5.5" rx="1.75" fill={palette.shelfLow} />
      {/* Middle shelf */}
      <rect x="12" y="30" width="28" height="5.5" rx="1.75" fill={palette.shelfMid} />
      {/* Top shelf — slight gap / discovery highlight on the right */}
      <rect x="12" y="18" width="20" height="5.5" rx="1.75" fill={palette.shelfHigh} />
      {mode !== "white" ? (
        <rect
          x="34"
          y="18"
          width="6"
          height="5.5"
          rx="1.75"
          fill={palette.gap}
          opacity={mode === "black" ? 0 : 0.92}
        />
      ) : (
        <rect
          x="34"
          y="18"
          width="6"
          height="5.5"
          rx="1.75"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          fill="none"
        />
      )}

      {/* Rising growth bar on the right — final shelf line lifts */}
      <path
        d="M46 47.5V22.5c0-1.5.9-2.5 2.2-2.5h1.6c1.3 0 2.2 1 2.2 2.5V47.5c0 1.2-.9 2.2-2.2 2.2h-1.6c-1.3 0-2.2-1-2.2-2.2Z"
        fill={palette.rise}
      />
      {/* Soft rise tip — improved visibility */}
      <path
        d="M46.5 20.5c1.4-3.2 3.4-5.2 6-5.8"
        stroke={palette.rise}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandWordmark({
  className,
  tone = "light",
  size = "md",
  caps = false,
}: {
  className?: string;
  tone?: "light" | "dark" | "mono";
  size?: "sm" | "md" | "lg";
  caps?: boolean;
}) {
  const s = sizes[size];
  const shelf =
    tone === "dark"
      ? "text-white"
      : tone === "mono"
        ? "text-[var(--ss-navy)]"
        : "text-[var(--ss-navy)]";
  const seo =
    tone === "dark"
      ? "text-[#5EEAD4]"
      : tone === "mono"
        ? "text-[var(--ss-navy)]"
        : "text-[var(--ss-blue)]";

  return (
    <span
      className={cn(
        "truncate font-semibold tracking-[-0.04em]",
        s.word,
        shelf,
        className,
      )}
    >
      {caps ? (
        <>
          SHELF
          <span className={seo}>SEO</span>
        </>
      ) : (
        <>
          Shelf
          <span className={seo}>SEO</span>
        </>
      )}
    </span>
  );
}

export function BrandLogo({
  href = "/",
  className,
  markOnly = false,
  tone = "light",
  size = "md",
}: Props) {
  const s = sizes[size];
  const content = (
    <span className={cn("inline-flex min-w-0 items-center", s.gap, className)}>
      <BrandMark size={s.mark} tone={tone} />
      {!markOnly ? <BrandWordmark tone={tone} size={size} /> : null}
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="group inline-flex min-w-0 max-w-full items-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[var(--ss-blue)]/40"
      aria-label="ShelfSEO home"
    >
      {content}
    </Link>
  );
}
