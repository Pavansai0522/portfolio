import type { ReactNode } from "react";
import { chapters, type ChapterId } from "@/lib/chapters";
import Glyph from "./Glyph";

/** A chapter of the homepage: one map sheet with its legend symbol and title. */
export default function Chapter({
  id,
  title,
  lede,
  tone = "day",
  compact = false,
  children,
}: {
  id: ChapterId;
  title?: string;
  lede?: ReactNode;
  tone?: "day" | "night";
  compact?: boolean;
  children: ReactNode;
}) {
  const chapter = chapters.find((c) => c.id === id)!;
  const night = tone === "night";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-6 ${night ? "on-night bg-night text-mylar" : ""}`}
    >
      <div className={`px-[var(--gutter)] pt-[clamp(4.5rem,11vw,9rem)] ${compact ? "pb-4" : "pb-[clamp(4.5rem,11vw,9rem)]"} lg:pl-[calc(var(--legend-w)+4.5rem)]`}>
        <div className="mx-auto max-w-[76rem]">
          <div className={`${compact ? "" : "mb-[clamp(2.5rem,6vw,4.5rem)]"} max-w-[52rem]`}>
            <h2 id={`${id}-title`} className="flex items-center gap-3 text-[clamp(2.6rem,7vw,5.25rem)] [font-stretch:88%]">
              <Glyph name={chapter.glyph} className={`h-[0.42em] w-[0.42em] shrink-0 ${night ? "text-[#e07aac]" : "text-benchmark"}`} />
              {title ?? chapter.name}
            </h2>
            {lede && <div className={`mt-5 text-lg leading-relaxed sm:text-xl ${night ? "text-mylar/85" : "text-ink-2"} prose-measure`}>{lede}</div>}
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
