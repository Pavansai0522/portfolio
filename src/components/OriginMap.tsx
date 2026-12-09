import { geo } from "@/content/generated/geo";
import { placeById } from "@/content/places";

type Pt = readonly [number, number];

/** A gentle arc between two projected points, bowed upward like a flight path. */
export const arc = (a: Pt, b: Pt, bow = 0.22) => {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const len = Math.hypot(dx, dy);
  const nx = -dy / (len || 1), ny = dx / (len || 1);
  const sign = ny > 0 ? -1 : 1; // always bow toward the top of the sheet
  const cx = mx + nx * len * bow * sign, cy = my + ny * len * bow * sign;
  return `M${a[0]},${a[1]} Q${cx.toFixed(1)},${cy.toFixed(1)} ${b[0]},${b[1]}`;
};

const stations = [
  { id: "chilakaluripet", note: "Home town" },
  { id: "hyderabad", note: "First job, vSplash Tech Labs" },
  { id: "romeoville", note: "M.S. at Lewis University" },
  { id: "herndon", note: "Radiant Digital" },
];

export default function OriginMap() {
  const P = geo.world.points as Record<string, Pt | null>;
  const pts = stations.map((s) => P[s.id]).filter(Boolean) as Pt[];
  return (
    <figure className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_15rem] lg:items-end">
      <div className="relative">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/maps/world.svg" alt="" width={geo.world.width} height={geo.world.height} className="h-auto w-full" loading="lazy" decoding="async" />
      <svg
        viewBox={`0 0 ${geo.world.width} ${geo.world.height}`}
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-labelledby="origin-map-title"
      >
        <title id="origin-map-title">World map tracing a route from Chilakaluripet and Hyderabad in India to Romeoville, Illinois and Herndon, Virginia.</title>
        {pts.slice(1).map((p, i) => (
          <path key={i} d={arc(pts[i], p, i === 1 ? 0.18 : 0.35)} fill="none" stroke="var(--color-benchmark)" strokeWidth={1.4} strokeDasharray={i === 1 ? "0" : "3 3"} />
        ))}
        {stations.map((s) => {
          const p = P[s.id];
          if (!p) return null;
          return <circle key={s.id} cx={p[0]} cy={p[1]} r={3.6} fill="var(--color-mylar)" stroke="var(--color-ink)" strokeWidth={1.4} />;
        })}
      </svg>
      </div>
      <figcaption>
        <ol className="space-y-4">
          {stations.map((s) => {
            const place = placeById(s.id);
            return (
              <li key={s.id} className="grid grid-cols-[0.9rem_1fr] gap-2">
                <span className="mt-[0.45rem] h-2 w-2 rounded-full border border-ink" aria-hidden="true" />
                <span>
                  <span className="display block font-semibold">{place.name}</span>
                  <span className="block text-sm text-ink-2">{place.region}. {s.note}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </figcaption>
    </figure>
  );
}
