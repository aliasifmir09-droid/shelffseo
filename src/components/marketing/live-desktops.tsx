import Image from "next/image";

const sites = [
  {
    name: "Petalswift",
    host: "petalswift.com",
    href: "https://www.petalswift.com/",
    image: "/portfolio/petalswift-desktop.jpg",
    role: "Local SEO website",
  },
  {
    name: "Stevdan Prints",
    host: "stevdanprints.com",
    href: "https://www.stevdanprints.com/",
    image: "/portfolio/stevdan-desktop.jpg",
    role: "Ecommerce website",
  },
  {
    name: "Petshiwu",
    host: "petshiwu.com",
    href: "https://www.petshiwu.com/",
    image: "/portfolio/petshiwu-desktop.jpg",
    role: "Ecommerce platform",
  },
];

/**
 * Animated live desktop previews of real ShelfSEO projects.
 * Screenshots scroll inside browser frames so the stage feels alive.
 */
export function LiveDesktops() {
  return (
    <div className="ss-live-stage relative mx-auto h-[340px] w-full max-w-[560px] sm:h-[420px] lg:h-[460px]">
      <p className="absolute -top-1 left-0 z-[5] font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40 sm:left-2">
        Live sites · real projects
      </p>

      {sites.map((site, index) => (
        <a
          key={site.name}
          href={site.href}
          target="_blank"
          rel="noreferrer"
          className={`ss-live-desktop ss-live-desktop-${index + 1} group absolute overflow-hidden rounded-xl border border-white/15 bg-[#0B1220] shadow-[0_28px_70px_rgba(0,0,0,0.45)]`}
          aria-label={`Open live site ${site.name}`}
        >
          <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
            <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
            <span className="h-2 w-2 rounded-full bg-[#28C840]" />
            <span className="ml-2 truncate font-mono text-[10px] text-white/45">
              {site.host}
            </span>
            <span className="ml-auto hidden font-mono text-[9px] uppercase tracking-[0.12em] text-[#22C55E] sm:inline">
              Live
            </span>
          </div>
          <div className="ss-live-viewport relative h-[210px] overflow-hidden bg-[#070B14] sm:h-[250px] lg:h-[280px]">
            <div className="ss-live-scroll">
              <Image
                src={site.image}
                alt={`Live desktop preview of ${site.name}`}
                width={1440}
                height={900}
                className="h-auto w-full object-cover object-top"
                sizes="(max-width: 768px) 90vw, 520px"
                priority={index === 0}
              />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070B14]/80 to-transparent px-3 pb-2.5 pt-8">
              <p className="text-sm font-semibold text-white">{site.name}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
                {site.role}
              </p>
            </div>
          </div>
        </a>
      ))}
    </div>
  );
}
