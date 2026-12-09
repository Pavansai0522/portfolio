import { ImageResponse } from "next/og";
import { createNoise2D } from "@/lib/noise";
import { site } from "@/content/site";

export const dynamic = "force-static";
export const alt = `${site.name}. ${site.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Same terrain idea as the hero, sampled into concentric contour rings around five summits. */
export default function OG() {
  const noise = createNoise2D(1729);
  const peaks = [[720, 190], [980, 130], [1080, 350], [860, 450], [600, 360]];
  const rings = peaks.flatMap(([x, y], k) =>
    Array.from({ length: 7 }, (_, i) => {
      const r = 26 + i * 30 + noise(k, i) * 8;
      return { x, y, r, major: i % 5 === 0 };
    }),
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#edf0ea", position: "relative" }}>
        {rings.map((c, i) => (
          <div key={i} style={{ position: "absolute", left: c.x - c.r, top: c.y - c.r * 0.8, width: c.r * 2, height: c.r * 1.6, borderRadius: "50%", border: `${c.major ? 3 : 1.5}px solid rgba(165,122,69,${c.major ? 0.8 : 0.45})` }} />
        ))}
        <div style={{ position: "absolute", left: 72, bottom: 72, display: "flex", flexDirection: "column", color: "#0f2a2f" }}>
          <div style={{ fontSize: 30, color: "#3c5257" }}>{site.headline}</div>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{site.name}</div>
          <div style={{ fontSize: 30, marginTop: 18, color: "#b0256a" }}>Engineering, intelligence, data, exploration, creativity</div>
        </div>
      </div>
    ),
    size,
  );
}
