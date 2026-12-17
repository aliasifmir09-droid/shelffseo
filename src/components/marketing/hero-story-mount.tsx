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
      </div>
    </>
  );
}

function StoryFront({ story, clock }: { story: HeroStory; clock: string }) {
  return (
    <>
      <div className="ss-story-hud" aria-hidden>
        <div className="ss-story-hud-left">
          <span>{story.code}</span>
          <span>{story.chapter}</span>
          <span>SYS/{clock} ET</span>
        </div>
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
    </>
  );
}

/**
 * Cinematic per-page story frame for marketing heroes.
 */
export function HeroStoryMount() {
  const pathname = usePathname();
  const [hosts, setHosts] = useState<HostState[]>([]);
  const [clock, setClock] = useState("--:--:--");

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

        hero.dataset.ssStory = story.kind;
        hero.dataset.ssStoryCode = story.code;
        hero.classList.add("ss-story-hero");

        // Cinematic corner brackets when the template didn't include them.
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

        next.push({ back, front, story });
      }

      setHosts(next);
    };

    apply();
    const frame = window.requestAnimationFrame(apply);
    const retry = window.setTimeout(apply, 140);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(retry);
    };
  }, [pathname]);

  if (!hosts.length) return null;

  return (
    <>
      {hosts.map((host, index) => (
        <span key={`${pathname}-${host.story.code}-${index}`}>
          {createPortal(<StoryBack story={host.story} />, host.back)}
          {createPortal(
            <StoryFront story={host.story} clock={clock} />,
            host.front,
          )}
        </span>
      ))}
    </>
  );
}
