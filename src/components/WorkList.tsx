import Link from "@/components/AppLink";
import type { Project } from "@/content/projects";

/** Selected work as an editorial list: the key figure, then the story, then the way in. */
export default function WorkList({ items, tone = "day" }: { items: Project[]; tone?: "day" | "night" }) {
  const night = tone === "night";
  return (
    <ul className={`border-t ${night ? "border-night-line" : "border-fog"}`}>
      {items.map((p) => (
        <li key={p.slug} className={`border-b ${night ? "border-night-line" : "border-fog"}`}>
          <Link
            href={`/work/${p.slug}`}
            className="group grid gap-x-10 gap-y-4 py-9 no-underline md:grid-cols-[13rem_minmax(0,1fr)_auto] md:items-baseline"
          >
            <div>
              {p.marker ? (
                <>
                  <span className={`display figures block text-[clamp(2.8rem,6vw,4.2rem)] font-semibold leading-none tracking-[-0.03em] ${night ? "text-[#e07aac]" : "text-benchmark"}`}>
                    {p.marker.value}
                  </span>
                  <span className={`mt-2 block max-w-[14rem] text-sm leading-snug ${night ? "text-mylar/70" : "text-ink-2"}`}>{p.marker.label}</span>
                </>
              ) : (
                <span className={`display block text-sm ${night ? "text-mylar/70" : "text-ink-2"}`}>{p.period}</span>
              )}
            </div>
            <div className="max-w-[40rem]">
              <h3 className="text-[clamp(1.6rem,3vw,2.2rem)] [font-stretch:90%] transition-colors group-hover:text-water">{p.title}</h3>
              <p className={`display mt-1 text-sm ${night ? "text-mylar/70" : "text-ink-2"}`}>{p.client}</p>
              <p className="mt-3">{p.summary}</p>
            </div>
            <span className={`display whitespace-nowrap text-sm font-semibold underline decoration-1 underline-offset-4 ${night ? "text-[#8cc3d9]" : "text-water"}`}>
              Read the case study<span className="sr-only">: {p.title}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
