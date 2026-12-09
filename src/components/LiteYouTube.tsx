"use client";

import { useState } from "react";

/**
 * Click-to-load YouTube embed. Shows the thumbnail first so the page doesn't
 * pay for YouTube's player until someone asks to watch.
 */
export default function LiteYouTube({ id, title }: { id: string; title: string }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-night-2">
      {play ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} className="group absolute inset-0 h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100" />
          <span className="display absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-mylar px-3 py-1.5 text-sm font-semibold text-ink">
            <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true"><path d="M2 1l9 5-9 5z" fill="currentColor" /></svg>
            Play<span className="sr-only">: {title}</span>
          </span>
        </button>
      )}
    </div>
  );
}
