"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { buildHeroStory, type HeroStory } from "@/lib/marketing/hero-story";

type HostState = {
  back: HTMLElement;
  front: HTMLElement;
  story: HeroStory;
};

function formatClock() {
  return new Date().toLocaleTimeString("en-US", {
    hour12: false,
    timeZone: "America/New_York",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function staggerHeadline(hero: HTMLElement) {
  const h1 = hero.querySelector<HTMLElement>("h1");
  if (!h1 || h1.dataset.ssLetters === "1") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const text = h1.textContent ?? "";
  if (!text.trim()) return;

  h1.dataset.ssLetters = "1";
  h1.classList.add("ss-story-headline");
  h1.setAttribute("aria-label", text);
  h1.textContent = "";

  let delay = 0;
  for (const token of text.split(/(\s+)/)) {
    if (!token) continue;
    if (/^\s+$/.test(token)) {
      h1.appendChild(document.createTextNode(token));
      continue;
    }
    // Keep each word intact so mobile wrapping never splits mid-word.
    const word = document.createElement("span");
    word.className = "ss-story-word";
    for (const char of token) {
      const span = document.createElement("span");
      span.className = "ss-story-letter";
      span.textContent = char;
      span.style.setProperty("--ss-letter-delay", `${delay}ms`);
      word.appendChild(span);
      delay += 18;
    }
    h1.appendChild(word);
  }

  requestAnimationFrame(() => h1.classList.add("is-in"));
}

function StoryBack({ story }: { story: HeroStory }) {
  return (
    <>
      <div className="ss-story-ghost" aria-hidden>
        {story.ghost}
      </div>
      <div className={`ss-story-stage ss-story-stage-${story.mechanic}`} aria-hidden>
        <span className="ss-story-orbit" />
        <span className="ss-story-orbit ss-story-orbit-2" />
        <span className="ss-story-node ss-story-node-1" />
        <span className="ss-story-node ss-story-node-2" />
        <span className="ss-story-node ss-story-node-3" />
        <span className="ss-story-beam" />
        <div className="ss-story-stage-core">
          <span>{story.code}</span>
          <strong>{story.chapter}</strong>
        </div>
        {story.mechanic === "blueprint" ? (
          <div className="ss-story-wire">
            <i />
            <i />
            <i />
            <i />
          </div>
        ) : null}
        {story.mechanic === "scan" || story.mechanic === "radar" ? (
          <div className="ss-story-serp">
            <span />
            <span />
            <span />
          </div>
        ) : null}
      </div>
    </>
  );
}

function StoryFront({
  story,
  clock,
  cursor,
}: {
  story: HeroStory;
  clock: string;
  cursor: { x: number; y: number; on: boolean };
}) {
  return (
    <>
      <div className="ss-story-hud" aria-hidden>
        <div className="ss-story-hud-left">
          <span>{story.code}</span>
          <span>{story.chapter}</span>
          <span>SYS/{clock} ET</span>
        </div>
        <div className="ss-story-hud-center">{story.index}</div>
        <div className="ss-story-hud-right">
          <span className="ss-story-hud-live">
            <i /> {story.agent}
          </span>
          <span>AVAILABLE WORLDWIDE</span>
          <span>{story.beat}</span>
        </div>
      </div>
      <div className="ss-story-chapter">
        <span className="ss-story-chapter-kicker">Chapter</span>
        <strong>{story.chapter}</strong>
        <span className="ss-story-chapter-beat">{story.beat}</span>
      </div>
      <div
        className={`ss-story-cursor-label${cursor.on ? " is-on" : ""}`}
        style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }}
        aria-hidden
      >
        {story.ctaHint}
      </div>
    </>
  );
}

/**
 * Cinematic per-page story frame — closer to reference portfolio craft:
 * letter headlines, page index, cursor hint, stronger stage.
 */
export function HeroStoryMount() {
  const pathname = usePathname();
  const [hosts, setHosts] = useState<HostState[]>([]);
  const [clock, setClock] = useState("--:--:--");
  const [cursor, setCursor] = useState({ x: 0, y: 0, on: false });
  const [hint, setHint] = useState("OPEN PATH");

  useEffect(() => {
    setClock(formatClock());
    const tick = window.setInterval(() => setClock(formatClock()), 1000);
    return () => window.clearInterval(tick);
  }, []);

  useEffect(() => {
    if (!pathname || pathname === "/") {
      setHosts([]);
      return;
    }

    let cancelled = false;

    const apply = () => {
      if (cancelled) return;
      const heroes = Array.from(document.querySelectorAll<HTMLElement>("section.ss-page-hero"));
      const next: HostState[] = [];

      for (const hero of heroes) {
        const eyebrow =
          hero.querySelector(".ss-page-hero-eyebrow, .ss-eyebrow")?.textContent ?? "";
        const headline = hero.querySelector("h1")?.textContent ?? "";
        const story = buildHeroStory(pathname, eyebrow, headline);
        setHint(story.ctaHint);

        hero.dataset.ssStory = story.kind;
        hero.dataset.ssStoryCode = story.code;
        hero.classList.add("ss-story-hero");

        if (!hero.querySelector(".ss-hud-corner")) {
          for (const side of ["ss-hud-tl", "ss-hud-tr", "ss-hud-bl", "ss-hud-br"]) {
            const corner = document.createElement("span");
            corner.className = `ss-hud-corner ${side}`;
            corner.setAttribute("aria-hidden", "true");
            hero.appendChild(corner);
          }
        }

        let back = hero.querySelector<HTMLElement>("[data-ss-story-back]");
        if (!back) {
          back = document.createElement("div");
          back.setAttribute("data-ss-story-back", "true");
          back.className = "ss-story-back";
          hero.insertBefore(back, hero.firstChild);
        }

        let front = hero.querySelector<HTMLElement>("[data-ss-story-front]");
        if (!front) {
          front = document.createElement("div");
          front.setAttribute("data-ss-story-front", "true");
          front.className = "ss-story-front";
          hero.appendChild(front);
        }

        staggerHeadline(hero);
        next.push({ back, front, story });
      }

      setHosts(next);
    };

    apply();
    const frame = window.requestAnimationFrame(apply);
    const retry = window.setTimeout(apply, 160);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(retry);
    };
  }, [pathname]);

  useEffect(() => {
    if (!pathname || pathname === "/") return;

    const onMove = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const overCta = Boolean(
        target?.closest?.(
          ".ss-page-hero a, .ss-page-hero .ss-cta, .ss-page-hero .ss-hero-machine",
        ),
      );
      setCursor({ x: event.clientX + 14, y: event.clientY + 16, on: overCta });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [pathname]);

  if (!hosts.length) return null;

  return (
    <>
      {hosts.map((host, index) => (
        <span key={`${pathname}-${host.story.code}-${index}`}>
          {createPortal(<StoryBack story={host.story} />, host.back)}
          {createPortal(
            <StoryFront
              story={{ ...host.story, ctaHint: hint }}
              clock={clock}
              cursor={cursor}
            />,
            host.front,
          )}
        </span>
      ))}
    </>
  );
}
