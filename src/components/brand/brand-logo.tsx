import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href?: string;
  className?: string;
  /** Icon-only mark for compact chrome */
  markOnly?: boolean;
  /** Invert colors for dark surfaces */
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { mark: 28, word: "text-[14px]", gap: "gap-2" },
  md: { mark: 34, word: "text-[16px]", gap: "gap-2.5" },
  lg: { mark: 44, word: "text-[22px]", gap: "gap-3" },
};

export function BrandMark({
  size = 34,
  className,
  tone = "light",
}: {
  size?: number;
  className?: string;
  tone?: "light" | "dark";
}) {
  const navy = tone === "dark" ? "#ffffff" : "#0B1220";
  const blue = tone === "dark" ? "#93C5FD" : "#2563EB";
  const teal = tone === "dark" ? "#5EEAD4" : "#0F766E";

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
      <rect width="64" height="64" rx="16" fill={navy} />
      {/* Shelf layers — page shelves */}
      <rect x="14" y="18" width="36" height="5" rx="2.5" fill={blue} opacity="0.95" />
      <rect x="14" y="29" width="28" height="5" rx="2.5" fill="#E8EEF8" opacity="0.92" />
      <rect x="14" y="40" width="20" height="5" rx="2.5" fill="#E8EEF8" opacity="0.75" />
      {/* Rising visibility signal */}
      <path
        d="M38 44c6.5-3.5 10.5-9.2 12-16.5"
        stroke={teal}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="50.5" cy="24.5" r="3.4" fill={teal} />
    </svg>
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
    <span className={cn("inline-flex items-center", s.gap, className)}>
      <BrandMark size={s.mark} tone={tone} />
      {!markOnly ? (
        <span
          className={cn(
            "font-semibold tracking-[-0.04em]",
            s.word,
            tone === "dark" ? "text-white" : "text-[var(--ss-ink)]",
          )}
        >
          Shelf
          <span className={tone === "dark" ? "text-sky-300" : "text-[var(--ss-blue)]"}>
            SEO
          </span>
        </span>
      ) : null}
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="group inline-flex items-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-[var(--ss-blue)]/40"
      aria-label="ShelfSEO home"
    >
      {content}
    </Link>
  );
}
