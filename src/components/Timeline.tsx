import Link from "@/components/AppLink";
import { milestones } from "@/content/experience";
import { placeById } from "@/content/places";
import { projects } from "@/content/projects";

/** Career as a trail: each stop pinned to the place it happened. */
export default function Timeline() {
  return (
    <ol className="relative">
      <span aria-hidden="true" className="absolute bottom-3 left-[0.4rem] top-3 border-l border-dashed border-contour md:left-[12.4rem]" />
      {milestones.map((m, i) => {
        const place = m.place ? placeById(m.place) : null;
        return (
          <li key={i} className="relative grid gap-x-10 gap-y-1 pb-12 pl-8 last:pb-0 md:grid-cols-[11rem_minmax(0,1fr)] md:pl-0">
            <span
              aria-hidden="true"
              className={`absolute left-0 top-[0.45rem] h-3.5 w-3.5 border-2 border-ink bg-mylar md:left-[11.95rem] ${m.kind === "education" ? "rotate-45" : "rounded-full"}`}
            />
            <div className="display figures text-sm text-ink-2 md:text-right">
              <span className="block font-semibold text-ink">{m.period}</span>
              <span className="block">{place ? `${place.name}, ${place.region}` : m.where}</span>
            </div>
            <div className="md:pl-10">
              <h3 className="text-2xl [font-stretch:90%]">{m.title}</h3>
              <p className="display mt-0.5 text-ink-2">{m.org}</p>
              <ul className="prose-measure mt-3 space-y-1.5">
                {m.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              {m.projects && (
                <p className="mt-3 text-sm">
                  <span className="text-ink-2">Case studies: </span>
                  {m.projects.map((slug, k) => {
                    const p = projects.find((x) => x.slug === slug);
                    if (!p) return null;
                    return (
                      <span key={slug}>
                        <Link href={`/work/${slug}`} className="link">{p.title}</Link>
                        {k < m.projects!.length - 1 ? ", " : ""}
                      </span>
                    );
                  })}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
