"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { DarkHeroSection } from "@/components/landing/dark-hero-section";
import {
  FreeUrlCheckBand,
  type FreeUrlCheckBandHandle,
} from "@/components/landing/free-url-check-band";

/** Customer-facing dark hero + Free URL Check band (no placeholder partner logos). */
export function Hero() {
  const router = useRouter();
  const checkRef = useRef<FreeUrlCheckBandHandle>(null);

  function scrollToFreeCheck() {
    const el = document.getElementById("free-url-check");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => checkRef.current?.focusInput(), 350);
  }

  return (
    <>
      <DarkHeroSection
        onStartFreeTest={scrollToFreeCheck}
        onOpenWorkspace={() => router.push("/workspace")}
        customerLogos={[]}
      />
      <FreeUrlCheckBand ref={checkRef} />
    </>
  );
}
