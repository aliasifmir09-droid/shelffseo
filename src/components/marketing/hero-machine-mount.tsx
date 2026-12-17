"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { HeroMachineStatus } from "@/components/marketing/hero-machine-status";

/**
 * Injects the typing machine panel into every marketing page hero
 * (skips homepage Observatory).
 */
export function HeroMachineMount() {
  const [hosts, setHosts] = useState<HTMLElement[]>([]);

  useEffect(() => {
    if (window.location.pathname === "/") return;

    const ensureHosts = () => {
      const containers = Array.from(
        document.querySelectorAll<HTMLElement>(".ss-page-hero .ss-container"),
      );
      const next: HTMLElement[] = [];

      for (const container of containers) {
        let slot = container.querySelector<HTMLElement>("[data-ss-hero-machine-slot]");
        if (!slot) {
          slot = document.createElement("div");
          slot.setAttribute("data-ss-hero-machine-slot", "true");
          slot.className = "ss-hero-machine-slot";
          // Place after dual-pills if present, otherwise at top of hero copy.
          const pills = container.querySelector(".ss-dual-pills");
          if (pills?.parentElement === container) {
            pills.insertAdjacentElement("afterend", slot);
          } else {
            container.insertBefore(slot, container.firstChild);
          }
        }
        next.push(slot);
      }

      setHosts(next);
    };

    ensureHosts();
    const frame = window.requestAnimationFrame(ensureHosts);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  if (!hosts.length) return null;

  return (
    <>
      {hosts.map((host, index) =>
        createPortal(<HeroMachineStatus key={`machine-${index}`} />, host),
      )}
    </>
  );
}
