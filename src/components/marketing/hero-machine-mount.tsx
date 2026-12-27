"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { HeroMachineStatus } from "@/components/marketing/hero-machine-status";
import {
  heroMachineConfig,
  type HeroMachineConfig,
} from "@/lib/marketing/hero-machine-lines";

type HostState = {
  el: HTMLElement;
  config: HeroMachineConfig;
};

/**
 * Injects a per-page typing machine into every marketing hero.
 * Slogan + status lines change with the page.
 */
export function HeroMachineMount() {
  const pathname = usePathname();
  const [hosts, setHosts] = useState<HostState[]>([]);

  useEffect(() => {
    if (!pathname || pathname === "/") {
      setHosts([]);
      return;
    }

    let cancelled = false;

    const ensureHosts = () => {
      if (cancelled) return;
      const containers = Array.from(
        document.querySelectorAll<HTMLElement>(".ss-page-hero .ss-container"),
      );
      const next: HostState[] = [];

      for (const container of containers) {
        if (container.closest(".ss-sample-hero")) {
          container.querySelector("[data-ss-hero-machine-slot]")?.remove();
          continue;
        }
        let slot = container.querySelector<HTMLElement>("[data-ss-hero-machine-slot]");
        if (!slot) {
          slot = document.createElement("div");
          slot.setAttribute("data-ss-hero-machine-slot", "true");
          slot.className = "ss-hero-machine-slot";
          container.insertBefore(slot, container.firstChild);
        } else if (slot !== container.firstElementChild) {
          container.insertBefore(slot, container.firstChild);
        }

        const eyebrow =
          container.querySelector(".ss-page-hero-eyebrow, .ss-eyebrow")?.textContent ?? "";
        const headline = container.querySelector("h1")?.textContent ?? "";
        const config = heroMachineConfig(pathname, eyebrow, headline);
        next.push({ el: slot, config });
      }

      setHosts(next);
    };

    ensureHosts();
    const frame = window.requestAnimationFrame(ensureHosts);
    // Hero content can stream in slightly later on soft nav.
    const retry = window.setTimeout(ensureHosts, 120);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(retry);
    };
  }, [pathname]);

  if (!hosts.length) return null;

  return (
    <>
      {hosts.map((host, index) =>
        createPortal(
          <HeroMachineStatus
            key={`${pathname}-${host.config.slogan}-${index}`}
            label={host.config.label}
            lines={host.config.lines}
            slogan={host.config.slogan}
          />,
          host.el,
        ),
      )}
    </>
  );
}
