"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { photos, pexelsPageUrl, photoKey, type Photo } from "@/content/photos";
import PhotoImage from "./PhotoImage";

/**
 * Editorial gallery of photograph highlights, from Pexels or public/photos:
 * filter by category, open any frame full screen, step through with arrow
 * keys, and jump to the original on Pexels.
 */
export default function Gallery() {
  const categories = Array.from(new Set(photos.map((p) => p.category)));
  const [filter, setFilter] = useState<string>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const list = filter === "All" ? photos : photos.filter((p) => p.category === filter);
  const current: Photo | null = openIndex === null ? null : list[openIndex] ?? null;

  const open = (i: number, el: HTMLElement) => { returnFocus.current = el; setOpenIndex(i); };
  const close = useCallback(() => { setOpenIndex(null); returnFocus.current?.focus(); }, []);
  const go = useCallback((d: number) => setOpenIndex((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (current && !dlg.open) dlg.showModal();
    if (!current && dlg.open) dlg.close();
  }, [current]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, go]);

  if (photos.length === 0) return null;

  return (
    <div>
      {categories.length > 1 && (
        <div role="group" aria-label="Filter photographs" className="mb-6 flex flex-wrap gap-2">
          {["All", ...categories].map((c) => (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}
              className={`display rounded-full border px-3 py-1 text-sm ${filter === c ? "border-ink bg-ink text-mylar" : "border-fog hover:border-ink"}`}>
              {c}
            </button>
          ))}
        </div>
      )}

      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {list.map((p, i) => (
          <li key={photoKey(p)} className="mb-4 break-inside-avoid">
            <button type="button" onClick={(e) => open(i, e.currentTarget)} className="group block w-full text-left">
              <PhotoImage
                photo={p}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                className="h-auto w-full bg-mylar-2 transition-opacity group-hover:opacity-90"
              />
              <span className="display mt-2 block text-sm font-semibold">{p.title}</span>
              {p.location && <span className="block text-sm text-ink-2">{p.location}</span>}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => { if (e.target === dialogRef.current) close(); }}
        aria-label={current ? current.title : "Photograph"}
        className="m-0 h-full max-h-none w-full max-w-none bg-night p-0 text-mylar backdrop:bg-night"
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <div>
                <p className="display font-semibold">{current.title}</p>
                <p className="text-sm text-mylar/70">{[current.location, current.category, current.takenOn].filter(Boolean).join(", ")}</p>
              </div>
              <div className="display flex items-center gap-4 text-sm">
                {pexelsPageUrl(current) && (
                  <a href={pexelsPageUrl(current)!} target="_blank" rel="noopener noreferrer" className="link">View on Pexels<span className="sr-only"> (opens in a new tab)</span></a>
                )}
                <button type="button" onClick={close} className="font-semibold underline">Close</button>
              </div>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4">
              <PhotoImage key={photoKey(current)} photo={current} large sizes="100vw" className="h-auto max-h-full w-auto max-w-full object-contain" />
              {list.length > 1 && (
                <>
                  <button type="button" onClick={() => go(-1)} className="display absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-night-2 px-3 py-2 text-sm">Previous</button>
                  <button type="button" onClick={() => go(1)} className="display absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-night-2 px-3 py-2 text-sm">Next</button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
