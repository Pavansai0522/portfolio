"use client";

import { useEffect, useRef } from "react";

/** Draws a route path once when it scrolls into view. Static under reduced motion. */
export default function RouteLine({ d, planned, label }: { d: string; planned?: boolean; label: string }) {
  const ref = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = ref.current;
    if (!path || planned) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      path.style.transition = "stroke-dashoffset 2.4s cubic-bezier(0.22, 0.61, 0.24, 1)";
      path.style.strokeDashoffset = "0";
      io.disconnect();
    }, { threshold: 0.4 });
    io.observe(path);
    return () => io.disconnect();
  }, [planned]);

  return (
    <path
      ref={ref}
      d={d}
      fill="none"
      stroke={planned ? "#8cc3d9" : "#e07aac"}
      strokeWidth={planned ? 2 : 3}
      strokeDasharray={planned ? "6 7" : undefined}
      strokeLinecap="round"
    >
      <title>{label}</title>
    </path>
  );
}
