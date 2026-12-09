import Terrain from "./Terrain";
import { summits } from "@/lib/chapters";
import { site } from "@/content/site";

export default function Hero() {
  return (
    <header className="relative isolate min-h-[100svh] overflow-hidden" aria-labelledby="hero-title">
      <Terrain readoutId="terrain-readout" />

      {/* Summits: the five dimensions, pinned to the peaks the terrain draws */}
      <nav aria-label="Five dimensions" className="absolute inset-0 hidden sm:block">
        <ul>
          {summits.map((s, i) => (
            <li
              key={s.id}
              className="summit absolute"
              style={{ "--wx": `${s.wide[0] * 100}%`, "--wy": `${s.wide[1] * 100}%`, "--tx": `${s.tall[0] * 100}%`, "--ty": `${s.tall[1] * 100}%`, animationDelay: `${900 + i * 120}ms` } as React.CSSProperties}
            >
              <a href={`#${s.id}`} className="group -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center no-underline">
                <svg viewBox="0 0 16 16" className="h-4 w-4 text-benchmark transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true">
                  <path d="M8 2.5 14 13H2z" fill="currentColor" />
                </svg>
                <span className="display mt-1.5 rounded-sm bg-mylar/85 px-1.5 text-[0.95rem] font-semibold leading-tight text-ink group-hover:text-benchmark">
                  {s.label}
                </span>
                <span className="mt-0.5 rounded-sm bg-mylar/70 px-1.5 font-serif text-xs italic text-ink-2">{s.line}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_15%_85%,rgba(237,240,234,0.92),rgba(237,240,234,0.55)_55%,transparent_80%)]" />
      <div className="pointer-events-none relative z-10 flex min-h-[100svh] flex-col justify-end px-[var(--gutter)] pb-[clamp(2rem,7vh,5rem)] pt-28">
        <p className="display hero-in mb-4 text-sm text-ink-2 [animation-delay:150ms]">
          {site.headline} <span aria-hidden="true">&middot;</span> {site.yearsExperience} years in
        </p>
        <h1
          id="hero-title"
          className="hero-rise display max-w-[7ch] text-[clamp(3.4rem,19vw,11.5rem)] sm:max-w-[12ch] sm:text-[clamp(3.4rem,13vw,11.5rem)] font-bold leading-[0.86] tracking-[-0.045em] [font-stretch:82%]"
        >
          {site.name}
        </h1>
        <div className="hero-in mt-7 grid gap-6 sm:grid-cols-[minmax(0,34rem)_auto] sm:items-end sm:justify-between [animation-delay:450ms]">
          <p className="text-lg leading-snug text-ink sm:text-xl">
            I build platforms for courts, telecoms and hosting companies, AI agents that read hundreds of codebases so engineers don&rsquo;t have to, and now the data pipelines underneath at Ericsson. Off the clock I drive across the country with a camera.
          </p>
          <p className="display figures text-sm text-ink-2 sm:text-right">
            <span className="block">{site.location}</span>
            <span className="block">38.9696&deg; N, 77.3861&deg; W</span>
            <span id="terrain-readout" className="block min-h-[1.4em] text-benchmark" aria-hidden="true" />
          </p>
        </div>

        {/* Small screens: summits as a list, since labels would crowd the terrain */}
        <nav aria-label="Five dimensions" className="pointer-events-auto mt-8 sm:hidden">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
          {summits.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="display flex items-baseline gap-2 py-1 font-semibold no-underline">
                <svg viewBox="0 0 16 16" className="h-3 w-3 shrink-0 text-benchmark" aria-hidden="true"><path d="M8 2.5 14 13H2z" fill="currentColor" /></svg>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        </nav>
      </div>
    </header>
  );
}
