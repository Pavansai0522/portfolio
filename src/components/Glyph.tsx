import type { Glyph as GlyphName } from "@/lib/chapters";

/** Map-legend symbols. Each chapter gets one, the way a map key pairs a mark with a feature. */
export default function Glyph({ name, className = "h-4 w-4" }: { name: GlyphName; className?: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      {name === "benchmark" && (<><path d="M8 2.5 14 13H2z" {...common} /><circle cx="8" cy="9.6" r="1.1" fill="currentColor" /></>)}
      {name === "summit" && (<><circle cx="8" cy="8" r="6" {...common} /><circle cx="8" cy="8" r="3.3" {...common} /><circle cx="8" cy="8" r="0.9" fill="currentColor" /></>)}
      {name === "grid" && (<path d="M2.5 2.5h11v11h-11zM2.5 8h11M8 2.5v11" {...common} />)}
      {name === "index" && (<path d="M2 5c2-2 4 2 6 0s4-2 6 0M2 11c2-2 4 2 6 0s4-2 6 0" {...common} />)}
      {name === "trail" && (<path d="M2 13 5 9l3 2 2.5-4L14 3" {...common} strokeDasharray="2 2" />)}
      {name === "route" && (<><circle cx="3" cy="12.5" r="1.6" {...common} /><circle cx="13" cy="3.5" r="1.6" {...common} /><path d="M4.4 11.4C8 10 6 6 11.6 4.6" {...common} /></>)}
      {name === "aperture" && (<><circle cx="8" cy="8" r="6" {...common} /><path d="M8 2v4.5M14 8H9.5M8 14V9.5M2 8h4.5" {...common} /></>)}
      {name === "station" && (<><path d="M8 2.5 13.5 8 8 13.5 2.5 8z" {...common} /><circle cx="8" cy="8" r="1.2" fill="currentColor" /></>)}
      {name === "spot" && (<><path d="M8 14s-4.5-4.2-4.5-7.5a4.5 4.5 0 0 1 9 0C12.5 9.8 8 14 8 14z" {...common} /><circle cx="8" cy="6.5" r="1.4" {...common} /></>)}
    </svg>
  );
}
