import { geo } from "@/content/generated/geo";
import { placeById } from "@/content/places";
import { trips } from "@/content/travel";
import { photos, photoKey } from "@/content/photos";
import PhotoImage from "./PhotoImage";
import { videos } from "@/content/videos";
import { arc } from "./OriginMap";
import RouteLine from "./RouteLine";
import LiteYouTube from "./LiteYouTube";

type Pt = readonly [number, number];

/** Road trips drawn on a night-sheet map of the United States, with their stories. */
export default function RoadTrips() {
  const P = geo.us.points as Record<string, Pt | null>;
  const stops = Array.from(new Set(trips.flatMap((t) => t.route)));
  const allVideos = videos();
  const mapTitle = `Map of the United States showing road trips: ${trips
    .map((t) => `${t.title}, from ${placeById(t.route[0]).name} to ${placeById(t.route[t.route.length - 1]).name}${t.status === "planned" ? " (planned)" : ""}`)
    .join("; ")}.`;

  return (
    <div className="grid gap-12 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <figure>
        <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/maps/us.svg" alt="" width={geo.us.width} height={geo.us.height} className="h-auto w-full" loading="lazy" decoding="async" />
        <svg viewBox={`0 0 ${geo.us.width} ${geo.us.height}`} className="absolute inset-0 h-full w-full" role="img" aria-labelledby="us-map-title">
          <title id="us-map-title">{mapTitle}</title>
          {trips.map((t) => {
            const pts = t.route.map((id) => P[id]).filter(Boolean) as Pt[];
            if (pts.length < 2) return null;
            const d = pts.slice(1).map((p, i) => arc(pts[i], p, t.status === "planned" ? -0.1 : 0.12)).join(" ");
            return <RouteLine key={t.slug} d={d} planned={t.status === "planned"} label={t.title} />;
          })}
          {stops.map((id) => {
            const p = P[id];
            if (!p) return null;
            const place = placeById(id);
            const east = p[0] > geo.us.width / 2;
            return (
              <g key={id}>
                <circle cx={p[0]} cy={p[1]} r={5} fill="var(--color-night)" stroke="var(--color-mylar)" strokeWidth={1.6} />
                <text x={p[0] + (east ? -10 : 10)} y={p[1] + (id === "seattle" ? -10 : 18)} textAnchor={east ? "end" : "start"} className="display" fontSize={15} fill="var(--color-mylar)">
                  {place.name}
                </text>
              </g>
            );
          })}
        </svg>
        </div>
        <figcaption className="display mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mylar/70">
          <span className="flex items-center gap-2"><span aria-hidden="true" className="inline-block h-[3px] w-6 bg-[#e07aac]" />Driven</span>
          <span className="flex items-center gap-2"><span aria-hidden="true" className="inline-block w-6 border-t-2 border-dashed border-[#8cc3d9]" />Planned</span>
          <span>Lines join start and end points, not the exact roads.</span>
        </figcaption>
      </figure>

      <ol className="space-y-12">
        {trips.map((t) => {
          const from = placeById(t.route[0]);
          const to = placeById(t.route[t.route.length - 1]);
          const tripPhotos = photos.filter((p) => t.photoIds?.includes(photoKey(p)));
          const tripVideos = allVideos.filter((v) => t.videoIds?.includes(v.id));
          return (
            <li key={t.slug}>
              <p className="display figures text-sm text-mylar/70">
                {t.dateLabel}
                {t.status === "planned" && <span className="ml-2 rounded-full border border-[#8cc3d9] px-2 py-0.5 text-xs text-[#8cc3d9]">Planned</span>}
              </p>
              <h3 className="mt-2 text-3xl [font-stretch:90%]">{t.title}</h3>
              <p className="display mt-1 text-mylar/80">
                {from.name}, {from.region} to {to.name}, {to.region}
              </p>
              {(t.days || t.distance) && (
                <dl className="display figures mt-4 flex gap-8">
                  {t.days && (<div><dt className="text-xs text-mylar/60">Days</dt><dd className="text-2xl font-semibold">{t.days}</dd></div>)}
                  {t.distance && (<div><dt className="text-xs text-mylar/60">Distance</dt><dd className="text-2xl font-semibold">{t.distance.replace(/^About /, "~")}</dd></div>)}
                </dl>
              )}
              <div className="prose-measure mt-4 space-y-3 text-mylar/85">
                {t.story.map((para) => <p key={para}>{para}</p>)}
              </div>
              {tripPhotos.length > 0 && (
                <ul className="mt-5 grid grid-cols-3 gap-2">
                  {tripPhotos.slice(0, 6).map((p) => (
                    <li key={photoKey(p)}>
                      <PhotoImage photo={p} sizes="(min-width: 1280px) 12vw, 30vw" className="aspect-square h-auto w-full object-cover" />
                    </li>
                  ))}
                </ul>
              )}
              {tripVideos.map((v) => (
                <div key={v.id} className="mt-5"><LiteYouTube id={v.id} title={v.title} /></div>
              ))}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
