"use client";

import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type FreeUrlCheckBandHandle = {
  focusInput: () => void;
};

export const FreeUrlCheckBand = forwardRef<FreeUrlCheckBandHandle>(
  function FreeUrlCheckBand(_props, ref) {
    const router = useRouter();
    const inputRef = useRef<HTMLInputElement>(null);
    const [url, setUrl] = useState(
      "https://shop.northline.example/products/meridian-trail-running-shoe",
    );

    useImperativeHandle(ref, () => ({
      focusInput() {
        inputRef.current?.focus();
        inputRef.current?.select();
      },
    }));

    function goFreeTest() {
      const q = encodeURIComponent(url.trim());
      router.push(`/free-url-test?url=${q}&scan=1`);
    }

    return (
      <section
        id="free-url-check"
        className="scroll-mt-6 border-b border-[#1E5631]/15 bg-[#F5EFE2] px-5 py-10 sm:px-8"
      >
        <div className="mx-auto max-w-3xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1E5631]">
            Free store check
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#1A1A1A] sm:text-3xl">
            Paste your URL. See what&apos;s holding you back.
          </h2>
          <p className="mt-2 text-sm text-[#5c5a52] sm:text-base">
            Sample / preview scans stay clearly labeled until live API keys are
            connected. No coding required.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Input
              ref={inputRef}
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://yoursite.com/products/…"
              className="h-12 flex-1 rounded-xl border-[#d4cbb8] bg-white text-base"
              onKeyDown={(e) => {
                if (e.key === "Enter") goFreeTest();
              }}
              aria-label="Storefront URL to check"
            />
            <Button
              className="h-12 shrink-0 rounded-xl bg-[#1E5631] px-6 text-base text-[#F5EFE2] hover:bg-[#174528]"
              onClick={goFreeTest}
            >
              Run Free URL Check
            </Button>
          </div>
        </div>
      </section>
    );
  },
);
