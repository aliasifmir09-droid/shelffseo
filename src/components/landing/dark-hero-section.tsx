"use client";

export interface CustomerLogo {
  name: string;
  logoUrl?: string;
}

interface DarkHeroSectionProps {
  onStartFreeTest: () => void;
  onOpenWorkspace: () => void;
  /** Only real customer/partner marks with permission — leave empty to hide the strip. */
  customerLogos?: CustomerLogo[];
}

export function DarkHeroSection({
  onStartFreeTest,
  onOpenWorkspace,
  customerLogos = [],
}: DarkHeroSectionProps) {
  return (
    <section className="relative flex min-h-[88vh] flex-col justify-between overflow-hidden bg-[#0B0D14] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(30,86,49,0.22)_0%,rgba(16,185,129,0.1)_38%,rgba(11,13,20,0.96)_78%)]"
      />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <button
          type="button"
          onClick={onOpenWorkspace}
          className="text-left font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.28em] text-white/95 uppercase transition hover:text-[#34D399]"
        >
          DIFFRANK
        </button>

        <button
          type="button"
          onClick={onStartFreeTest}
          className="rounded-lg bg-[#10B981] px-4 py-2 text-xs font-semibold text-[#06130E] transition hover:bg-[#34D399]"
        >
          Free Store Check
        </button>
      </header>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 py-12 text-center">
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-[64px]">
          Build Your Storefront.
          <br />
          Fix What Holds Rankings Back.
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B8C0D4] sm:text-lg">
          Check your website free to see what is hurting search and AI
          visibility—no coding required. Subscribe to unlock AI fixes, site
          building, and autopilot updates.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onStartFreeTest}
            className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-7 py-3.5 text-sm font-bold text-[#06130E] shadow-[0_0_30px_rgba(16,185,129,0.35)] transition hover:bg-[#34D399]"
          >
            <span>Check Your URL Free</span>
            <span aria-hidden>↗</span>
          </button>
        </div>

        <p className="mt-3 text-xs text-[#8D96AE]">
          See problems free first · Subscribe for AI fixes &amp; autopilot · No
          coding required
        </p>
      </div>

      {customerLogos.length > 0 ? (
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-10">
          <div className="flex flex-wrap items-center justify-around gap-8 border-t border-white/10 pt-7 opacity-80">
            {customerLogos.map((item) => (
              <div key={item.name} className="flex items-center justify-center">
                {item.logoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element -- partner marks may be remote URLs
                  <img
                    src={item.logoUrl}
                    alt={item.name}
                    className="h-6 w-auto object-contain brightness-0 invert opacity-85"
                  />
                ) : (
                  <span className="text-sm font-semibold tracking-wide text-white/80">
                    {item.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="relative z-10 pb-10" aria-hidden />
      )}
    </section>
  );
}
