import { ImageResponse } from "next/og";

export const alt = "ShelfSEO — SEO company for NYC, New York & nationwide";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #07101F 0%, #0B1A33 50%, #0F766E 170%)",
          color: "white",
          padding: 64,
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 16,
              background: "#0B1220",
              border: "1px solid rgba(255,255,255,0.14)",
              display: "flex",
              marginRight: 20,
              position: "relative",
            }}
          >
            <div style={{ position: "absolute", left: 14, top: 46, width: 30, height: 6, borderRadius: 2, background: "#64748B", display: "flex" }} />
            <div style={{ position: "absolute", left: 14, top: 34, width: 30, height: 6, borderRadius: 2, background: "#2563EB", display: "flex" }} />
            <div style={{ position: "absolute", left: 14, top: 22, width: 22, height: 6, borderRadius: 2, background: "#0F766E", display: "flex" }} />
            <div style={{ position: "absolute", left: 38, top: 22, width: 6, height: 6, borderRadius: 2, background: "#FFFFFF", opacity: 0.92, display: "flex" }} />
            <div style={{ position: "absolute", left: 50, top: 18, width: 7, height: 38, borderRadius: 3, background: "#14B8A6", display: "flex" }} />
          </div>
          <div style={{ display: "flex", fontSize: 38, fontWeight: 700, letterSpacing: -1 }}>
            <span>Shelf</span>
            <span style={{ color: "#60A5FA" }}>SEO</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 54,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.05,
              maxWidth: 920,
              marginBottom: 16,
            }}
          >
            SEO company for NYC, New York & nationwide.
          </div>
          <div style={{ fontSize: 26, color: "rgba(255,255,255,0.72)", maxWidth: 820 }}>
            Rank in Google and AI search with SEO-ready websites and measurable reporting.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 20, color: "rgba(255,255,255,0.55)" }}>
          37-68 74th St, Jackson Heights, NY 11372 · (917) 460-5550 · shelfseo.com
        </div>
      </div>
    ),
    size,
  );
}
