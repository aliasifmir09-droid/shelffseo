"use client";

import Image from "next/image";
import Link from "next/link";
import { FrontSeoSearch } from "@/components/marketing/front-seo-search";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

type Phase = "idle" | "booting" | "live";

const bootLines = [
  "Checking search signals…",
  "Reading page structure…",
  "Mapping services to pages…",
  "Ready",
];

const glassCards = [
  { tab: "HQ", label: "Office", value: "Queens", note: "Jackson Heights" },
  { tab: "START", label: "First step", value: "Free checker", note: "Live page check" },
  { tab: "FIX", label: "Repair sprint", value: "From $500", note: "Published price" },
  { tab: "WEB", label: "Website starter", value: "From $1,000", note: "Published price" },
];

const hudTicker = [
  "SEO for New York and U.S. businesses",
  "Websites from $1,000",
  "Apps from $8,000",
  "Free checker after login",
  "Jackson Heights office",
];

const seoAiChips = [
  { label: "Nationwide systems", side: "left", top: "22%" },
  { label: "Jackson Heights HQ", side: "right", top: "28%" },
  { label: "Google + AI search", side: "left", top: "52%" },
  { label: "Verified live fixes", side: "right", top: "58%" },
  { label: "Free SEO checker", side: "left", top: "64%" },
  { label: "Published offers", side: "right", top: "68%" },
];

const liveSites = [
  {
    name: "Petalswift",
    host: "petalswift.com",
    href: "https://www.petalswift.com/",
    image: "/portfolio/petalswift-desktop.jpg",
  },
  {
    name: "Stevdan Prints",
    host: "stevdanprints.com",
    href: "https://www.stevdanprints.com/",
    image: "/portfolio/stevdan-desktop.jpg",
  },
  {
    name: "Petshiwu",
    host: "petshiwu.com",
    href: "https://www.petshiwu.com/",
    image: "/portfolio/petshiwu-desktop.jpg",
  },
];

const particles = [
  { left: "8%", top: "22%", size: 3, delay: "0s", dur: "11s" },
  { left: "18%", top: "68%", size: 2, delay: "1s", dur: "14s" },
  { left: "28%", top: "36%", size: 2.5, delay: "2.2s", dur: "12s" },
  { left: "42%", top: "18%", size: 2, delay: "0.4s", dur: "15s" },
  { left: "58%", top: "72%", size: 3, delay: "1.6s", dur: "13s" },
  { left: "72%", top: "28%", size: 2, delay: "2.8s", dur: "16s" },
  { left: "82%", top: "58%", size: 2.5, delay: "0.8s", dur: "12s" },
  { left: "90%", top: "40%", size: 2, delay: "3.2s", dur: "14s" },
  { left: "12%", top: "48%", size: 3, delay: "1.4s", dur: "17s" },
  { left: "66%", top: "14%", size: 2, delay: "2s", dur: "11s" },
  { left: "48%", top: "84%", size: 2.5, delay: "0.6s", dur: "15s" },
  { left: "34%", top: "12%", size: 2, delay: "2.4s", dur: "13s" },
];

type Props = {
  headline: string;
  subheadline: string;
};

/**
 * Immersive Visibility Observatory — ShelfSEO's market-facing agent stage.
 * Continuance-level presence without copying their device, palette, or story.
 */
export function VisibilityObservatory({ headline, subheadline }: Props) {
  const stageRef = useRef<HTMLElement | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [bootIndex, setBootIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);
    const onChange = () => setReducedMotion(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (phase !== "booting") return;

    if (reducedMotion) {
      setProgress(100);
      setBootIndex(bootLines.length - 1);
      const t = window.setTimeout(() => setPhase("live"), 200);
      return () => window.clearTimeout(t);
    }

    setProgress(0);
    setBootIndex(0);
    const started = Date.now();
    const duration = 1100;
    const tick = window.setInterval(() => {
      const elapsed = Date.now() - started;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      setBootIndex(Math.min(bootLines.length - 1, Math.floor((pct / 100) * bootLines.length)));
      if (pct >= 100) {
        window.clearInterval(tick);
        window.setTimeout(() => setPhase("live"), 120);
      }
    }, 40);

    return () => window.clearInterval(tick);
  }, [phase, reducedMotion]);

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (reducedMotion || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      const tx = (x - 50) / 50;
      const ty = (y - 50) / 50;
      stageRef.current.style.setProperty("--ss-ox", `${x}%`);
      stageRef.current.style.setProperty("--ss-oy", `${y}%`);
      stageRef.current.style.setProperty("--ss-tx", tx.toFixed(3));
      stageRef.current.style.setProperty("--ss-ty", ty.toFixed(3));
    },
    [reducedMotion],
  );

  const start = useCallback(() => {
    setPhase((current) => (current === "idle" ? "booting" : current));
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Enter" && phase === "idle") {
        event.preventDefault();
        start();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, start]);

  // Auto-start so visitors see the wow without hunting for a button
  useEffect(() => {
    if (phase !== "idle") return;
    const delay = reducedMotion ? 200 : 500;
    const timer = window.setTimeout(() => start(), delay);
    return () => window.clearTimeout(timer);
  }, [phase, reducedMotion, start]);

  useEffect(() => {
    if (phase !== "live" || reducedMotion) return;
    const tick = window.setInterval(() => {
      setTickerIndex((i) => (i + 1) % hudTicker.length);
    }, 2600);
    return () => window.clearInterval(tick);
  }, [phase, reducedMotion]);

  return (
    <section
      ref={stageRef}
      onPointerMove={onPointerMove}
      className={`ss-observatory relative isolate overflow-hidden text-white ${phase}`}
      aria-label="ShelfSEO"
    >
      <div className="ss-obs-grid absolute inset-0" aria-hidden />
      <div className="ss-obs-grid ss-obs-grid-fine absolute inset-0" aria-hidden />
      <div className="ss-obs-glow absolute inset-0" aria-hidden />
      <div className="ss-obs-scan absolute inset-0" aria-hidden />
      <div className="ss-obs-scanlines absolute inset-0" aria-hidden />
      <div className={`ss-obs-flash ${phase === "live" ? "is-live" : ""}`} aria-hidden />
      <div className={`ss-obs-shockwave ${phase === "live" ? "is-live" : ""}`} aria-hidden />
      <div className="ss-obs-radar absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2" aria-hidden />
      {phase === "live"
        ? Array.from({ length: 18 }).map((_, index) => (
            <span
              key={`burst-${index}`}
              className="ss-obs-burst"
              style={{
                ["--ss-burst-angle" as string]: `${index * 20}deg`,
                animationDelay: `${index * 28}ms`,
              }}
              aria-hidden
            />
          ))
        : null}
      <div className="ss-obs-stream ss-obs-stream-left absolute bottom-16 left-3 hidden font-mono text-[9px] leading-4 text-[#60A5FA]/40 sm:block" aria-hidden>
        {[
          "SEO · titles and headings",
          "SEO · crawl and index",
          "SEO · page structure",
          "SEO · internal links",
          "SEO · page speed",
          "SEO · sitemap",
          "SEO · redirects",
          "SEO · canonical tags",
          "SEO · local listings",
          "SEO · fix and recheck",
        ].map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <div className="ss-obs-stream ss-obs-stream-right absolute bottom-16 right-3 hidden font-mono text-[9px] leading-4 text-[#2DD4BF]/35 sm:block" aria-hidden>
        {[
          "Search · brand facts",
          "Search · service pages",
          "Search · clear answers",
          "Search · FAQ and schema",
          "Search · Google results",
          "Search · AI answers",
          "Sites · websites from $1,000",
          "Apps · from $8,000",
          "Office · Jackson Heights",
          "Offer · no ranking promises",
        ].map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      {particles.map((particle, index) => (
        <span
          key={index}
          className="ss-particle absolute rounded-full bg-[#60A5FA]/80"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDelay: particle.delay,
            animationDuration: particle.dur,
          }}
          aria-hidden
        />
      ))}
      <p className="ss-obs-wordmark pointer-events-none absolute inset-x-0 top-[18%] text-center" aria-hidden>
        SHELFSEO
      </p>

      {/* Digital HUD frame corners */}
      <span className="ss-hud-corner ss-hud-tl" aria-hidden />
      <span className="ss-hud-corner ss-hud-tr" aria-hidden />
      <span className="ss-hud-corner ss-hud-bl" aria-hidden />
      <span className="ss-hud-corner ss-hud-br" aria-hidden />

      {/* HUD corners */}
      <div className="ss-obs-hud-desktop pointer-events-none absolute left-5 top-5 z-20 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-white/40 sm:left-8 sm:top-6 md:block">
        <p className="text-[#93C5FD]/80">ShelfSEO · New York</p>
        <p className="mt-1 text-white/30">Jackson Heights office</p>
        <p className="mt-1 text-white/25">SEO, websites, and apps</p>
      </div>
      <div className="ss-obs-hud-desktop pointer-events-none absolute right-5 top-5 z-20 hidden max-w-[280px] text-right font-mono text-[10px] uppercase tracking-[0.16em] text-white/40 sm:right-8 sm:top-6 md:block">
        <p className="inline-flex items-center justify-end gap-2">
          <span className="ss-obs-live-dot h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
          <span className="text-[#22C55E]/90">Serving U.S. businesses</span>
        </p>
        <p className="ss-obs-ticker mt-1 truncate text-white/35">
          {phase === "live" ? hudTicker[tickerIndex] : "Free SEO checker"}
        </p>
        <p className="mt-1 text-white/25">Google and AI search</p>
      </div>

      <div className="ss-container relative z-10 flex min-h-0 flex-col justify-center py-8 sm:min-h-[min(92vh,820px)] sm:py-16">
        <FrontSeoSearch />
        <div className="mx-auto max-w-3xl text-center">
          <div className="ss-dual-pills mx-auto flex flex-wrap items-center justify-center gap-2">
            <span className="ss-dual-pill ss-dual-pill-seo">SEO agency</span>
            <span className="font-mono text-[10px] text-white/35">×</span>
            <span className="ss-dual-pill ss-dual-pill-ai">Nationwide</span>
          </div>
          <p className="mt-4 text-sm font-medium text-white/70 sm:hidden">
            SEO, websites, and apps from NYC
          </p>
          <p className="mt-4 hidden font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45 sm:block">
            SEO, websites, and apps for New York and U.S. businesses
          </p>
          <h1 className="ss-obs-headline mt-4 text-[1.85rem] font-semibold leading-[1.12] tracking-tight sm:mt-5 sm:text-5xl lg:text-[3.6rem]">
            <span className="sm:hidden">
              SEO, websites, and apps from New York
            </span>
            <span className="hidden sm:inline">{headline}</span>
          </h1>
          <p className="ss-obs-subhead mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-white/70 sm:mt-5 sm:text-lg sm:text-white/65">
            <span className="sm:hidden">
              SEO, websites from $1,000, and apps from $8,000 for New York and U.S. businesses.
            </span>
            <span className="hidden sm:inline">{subheadline}</span>
          </p>

          {/* Mobile: one dominant CTA + one secondary */}
          <div className="mx-auto mt-6 flex w-full max-w-md flex-col gap-3 sm:hidden">
            <Link
              href="/free-seo-checker"
              className="ss-cta ss-cta-solid inline-flex min-h-12 items-center justify-center rounded-md bg-white px-4 text-sm font-semibold text-[var(--ss-near-black)]"
            >
              Open free SEO checker
            </Link>
            <a
              href="#live-proof"
              className="inline-flex min-h-11 items-center justify-center text-sm font-semibold text-white/80 underline-offset-4 hover:underline"
            >
              See live proof
            </a>
            <p className="text-xs text-white/50">
              Free checker next · then live project proof
            </p>
          </div>

          {/* Desktop: path chooser */}
          <div className="mx-auto mt-6 hidden w-full max-w-3xl gap-2 sm:grid sm:grid-cols-3">
            {[
              { href: "/free-seo-checker", label: "I need SEO" },
              { href: "/websites", label: "I need a website" },
              { href: "/mobile-app-development", label: "I need an app" },
            ].map((path) => (
              <Link
                key={path.href}
                href={path.href}
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/20 bg-white/5 px-3 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                {path.label}
              </Link>
            ))}
          </div>
          <p className="mx-auto mt-4 hidden max-w-xl font-mono text-[11px] uppercase tracking-[0.14em] text-white/40 sm:block">
            Audit · Fix · Recheck
          </p>
        </div>

        {/* Floating SEO / AI chips */}
        <div
          className={`ss-seoai-chips pointer-events-none absolute inset-x-0 top-[34%] z-[5] hidden sm:block ${
            phase === "live" ? "is-live" : ""
          }`}
          aria-hidden
        >
          {seoAiChips.map((chip) => (
            <span
              key={chip.label}
              className={`ss-seoai-chip absolute ${chip.side === "left" ? "left-[2%]" : "right-[2%]"}`}
              style={{ top: chip.top }}
            >
              {chip.label}
            </span>
          ))}
        </div>

        {/* Core stage — desktop wow; hidden on phones to keep first screen conversion-focused */}
        <div className="relative mx-auto mt-8 hidden w-full max-w-5xl sm:mt-12 sm:block">
          <div className="ss-obs-floor absolute inset-x-[10%] bottom-[8%] h-24 rounded-[100%] opacity-60" aria-hidden />

          <div className="relative flex min-h-[220px] items-center justify-center sm:min-h-[380px]">
            {/* Energy beams from core to cards */}
            <svg
              className={`ss-obs-beams absolute inset-0 h-full w-full ${phase === "live" ? "is-live" : ""}`}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path className="ss-obs-beam" d="M50 50 L12 18" />
              <path className="ss-obs-beam ss-obs-beam-2" d="M50 50 L88 16" />
              <path className="ss-obs-beam ss-obs-beam-3" d="M50 50 L14 82" />
              <path className="ss-obs-beam ss-obs-beam-4" d="M50 50 L86 84" />
            </svg>

            {/* Orbiting signal nodes */}
            <div className={`ss-obs-orbit ${phase === "live" ? "is-live" : ""}`} aria-hidden>
              <span className="ss-obs-node ss-obs-node-1" />
              <span className="ss-obs-node ss-obs-node-2" />
              <span className="ss-obs-node ss-obs-node-3" />
              <span className="ss-obs-node ss-obs-node-4" />
            </div>

            {/* Glass metric cards — appear in live phase */}
            <div
              className={`ss-obs-cards absolute inset-0 ${phase === "live" ? "is-live" : ""}`}
              aria-hidden={phase !== "live"}
            >
              {glassCards.map((card, index) => (
                <article
                  key={card.tab}
                  className={`ss-obs-card ss-obs-card-${index + 1}`}
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  <div className="ss-obs-card-tab">{card.tab}</div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/40">
                    {card.label}
                  </p>
                  <p className="ss-obs-card-value mt-2 text-lg font-semibold tracking-tight text-white">
                    {card.value}
                  </p>
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#22C55E]/90">
                    {card.note}
                  </p>
                </article>
              ))}
            </div>

            {/* Luminous core */}
            <button
              type="button"
              onClick={start}
              className={`ss-obs-core group relative z-10 ${phase !== "idle" ? "is-active" : ""} ${phase === "live" ? "is-live" : ""}`}
              aria-label={phase === "idle" ? "Show live project sites" : "Live project sites"}
              disabled={phase !== "idle"}
            >
              <span className="ss-obs-core-ring" aria-hidden />
              <span className="ss-obs-core-ring ss-obs-core-ring-2" aria-hidden />
              <span className="ss-obs-core-ring ss-obs-core-ring-3" aria-hidden />
              <span className="ss-obs-core-orb" aria-hidden />
              <span className="ss-obs-core-flare" aria-hidden />
              <span className="ss-obs-ripple" aria-hidden />
              <span className="ss-obs-ripple ss-obs-ripple-2" aria-hidden />
              <span className="relative z-10 flex flex-col items-center px-4 text-center">
                {phase === "idle" ? (
                  <>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
                      Press to start
                    </span>
                    <span className="mt-2 text-sm font-semibold tracking-tight">Show live work</span>
                  </>
                ) : phase === "booting" ? (
                  <>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#93C5FD]">
                      {bootLines[bootIndex]}
                      <span className="ss-boot-caret">▌</span>
                    </span>
                    <span className="mt-3 flex gap-1">
                      {Array.from({ length: 12 }).map((_, i) => (
                        <span
                          key={i}
                          className={`h-1.5 w-2 rounded-sm ${
                            i < Math.round((progress / 100) * 12)
                              ? "bg-[#60A5FA]"
                              : "bg-white/15"
                          }`}
                        />
                      ))}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-[#22C55E] sm:inline">
                      Live projects
                    </span>
                    <span className="text-sm font-semibold sm:hidden">We can help</span>
                    <span className="mt-1 hidden text-sm font-semibold sm:inline">ShelfSEO</span>
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Live project desktops — reveal after start */}
          <div
            className={`ss-obs-desktops mt-4 grid gap-3 sm:grid-cols-3 ${
              phase === "live" ? "is-live" : "is-hidden"
            }`}
          >
            {liveSites.map((site, index) => (
              <a
                key={site.name}
                href={site.href}
                target="_blank"
                rel="noreferrer"
                className="ss-obs-desktop group overflow-hidden rounded-xl border border-white/12 bg-[#070B14]/90 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur"
                style={{ transitionDelay: `${120 + index * 100}ms` }}
              >
                <div className="flex items-center gap-1.5 border-b border-white/10 px-2.5 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF5F57]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FEBC2E]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#28C840]" />
                  <span className="ml-1.5 truncate font-mono text-[9px] text-white/40">
                    {site.host}
                  </span>
                  <span className="ml-auto font-mono text-[8px] uppercase tracking-[0.12em] text-[#22C55E]">
                    Live
                  </span>
                </div>
                <div className="relative h-[110px] overflow-hidden sm:h-[130px]">
                  <div className="ss-live-scroll">
                    <Image
                      src={site.image}
                      alt={`Live desktop preview of ${site.name}`}
                      width={1440}
                      height={900}
                      className="h-auto w-full object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      priority={index === 0}
                    />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-10 hidden max-w-xl flex-col items-center gap-4 text-center sm:flex">
          {phase === "idle" ? (
            <button
              type="button"
              onClick={start}
              className="ss-obs-start ss-cta inline-flex h-12 items-center gap-3 rounded-md border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
            >
              <span className="rounded border border-white/25 px-1.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-white/70">
                ↵
              </span>
              Show live work
            </button>
          ) : phase === "live" ? (
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
              Live project frames · Click a desktop to open the real site
            </p>
          ) : null}

          <div className="flex w-full max-w-xl flex-row flex-wrap justify-center gap-3">
            <Link
              href="/free-seo-checker"
              className="ss-cta ss-cta-solid inline-flex min-h-12 items-center justify-center rounded-md bg-white px-4 text-sm font-semibold text-[var(--ss-near-black)]"
            >
              Free SEO checker
            </Link>
            <Link
              href="/national-seo"
              className="ss-cta inline-flex min-h-12 items-center justify-center rounded-md border border-white/20 bg-white/5 px-4 text-sm font-semibold text-white hover:bg-white/10"
            >
              Nationwide SEO
            </Link>
            <Link
              href="/nyc-seo-agency"
              className="ss-cta inline-flex min-h-12 items-center justify-center rounded-md border border-white/20 bg-white/5 px-4 text-sm font-semibold text-white hover:bg-white/10"
            >
              SEO in NYC
            </Link>
          </div>
        </div>
      </div>

      <div className="ss-obs-hud-desktop pointer-events-none absolute inset-x-0 bottom-3 z-20 hidden justify-between px-4 font-mono text-[9px] uppercase tracking-[0.14em] text-white/25 sm:px-6 md:flex">
        <span>ShelfSEO</span>
        <span>JACKSON HEIGHTS · NEW YORK</span>
      </div>
    </section>
  );
}
