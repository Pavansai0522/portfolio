"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { chapters, type ChapterId } from "@/lib/chapters";
import Glyph from "./Glyph";

/**
 * Site navigation styled as a map legend. It appears once the hero is
 * scrolled past, marks the chapter in view, and turns the scale bar
 * into a reading-progress indicator. On small screens it becomes a sheet.
 */
export default function Legend({ available }: { available: ChapterId[] }) {
  const key = available.join(",");
  const items = useMemo(() => chapters.filter((c) => key.split(",").includes(c.id)), [key]);
  const [active, setActive] = useState<ChapterId | null>(null);
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = items.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id as ChapterId);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? window.scrollY / max : 0;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
        setShown(window.scrollY > window.innerHeight * 0.7);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, [items]);

  useEffect(() => {
    if (!open) return;
    const first = sheetRef.current?.querySelector<HTMLElement>("a");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); buttonRef.current?.focus(); }
      if (e.key === "Tab" && sheetRef.current) {
        const f = sheetRef.current.querySelectorAll<HTMLElement>("a,button");
        const firstEl = f[0], lastEl = f[f.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const activeName = items.find((c) => c.id === active)?.name ?? "Contents";

  const list = (onPick?: () => void) => (
    <ol className="space-y-0.5">
      {items.map((c) => {
        const isActive = c.id === active;
        return (
          <li key={c.id}>
            <a
              href={`#${c.id}`}
              onClick={onPick}
              aria-current={isActive ? "location" : undefined}
              className={`display flex items-center gap-2.5 rounded-sm py-1.5 text-[0.95rem] no-underline transition-colors ${isActive ? "text-benchmark" : "text-ink hover:text-water"}`}
            >
              <Glyph name={c.glyph} />
              <span className={isActive ? "font-semibold" : ""}>{c.name}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      {/* Desktop legend */}
      <nav
        aria-label="Sections"
        className={`fixed bottom-6 left-6 z-40 hidden w-[var(--legend-w)] border border-fog bg-mylar/92 p-4 backdrop-blur-sm transition-[opacity,transform] duration-500 lg:block ${shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
      >
        <p className="display mb-2 text-xs text-ink-2">Legend</p>
        {list()}
        <div className="mt-4" aria-hidden="true">
          <div className="relative h-1.5 overflow-hidden border border-ink">
            <span ref={progressRef} className="absolute inset-0 origin-left scale-x-0 bg-ink" />
          </div>
          <div className="display figures mt-1 flex justify-between text-[0.7rem] text-ink-2">
            <span>Top</span><span>Scale of reading</span><span>End</span>
          </div>
        </div>
      </nav>

      {/* Mobile and tablet legend */}
      <div className={`fixed inset-x-0 bottom-4 z-40 flex justify-center transition-[opacity,transform] duration-500 lg:hidden ${shown || open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}>
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="legend-sheet"
          className="display flex items-center gap-2 rounded-full border border-ink bg-mylar px-4 py-2.5 text-sm font-semibold shadow-[0_2px_0_var(--color-ink)]"
        >
          <span className="h-2 w-2 rounded-full bg-benchmark" aria-hidden="true" />
          <span className="sr-only">Open section legend. Current section: </span>
          {activeName}
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="Close legend" className="absolute inset-0 h-full w-full cursor-default bg-ink/30" onClick={() => setOpen(false)} tabIndex={-1} />
          <div
            id="legend-sheet"
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="Sections"
            className="sheet-in absolute inset-x-3 bottom-3 border border-ink bg-mylar p-5"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="display text-sm text-ink-2">Legend</p>
              <button type="button" onClick={() => { setOpen(false); buttonRef.current?.focus(); }} className="display text-sm font-semibold underline">
                Close
              </button>
            </div>
            <div className="columns-2 gap-6">{list(() => setOpen(false))}</div>
          </div>
        </div>
      )}
    </>
  );
}
