"use client";

import { useEffect, useRef } from "react";
import { createNoise2D } from "@/lib/noise";
import { summits } from "@/lib/chapters";

/**
 * A live topographic map drawn with marching squares.
 * The five summits are the five dimensions of the site, and the cursor
 * raises its own hill. Every fifth line is an index contour, as on survey maps.
 */
export default function Terrain({ readoutId }: { readoutId: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const readout = document.getElementById(readoutId);
    const noise = createNoise2D(1729);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, dpr = 1, step = 14, cols = 0, rows = 0;
    let field = new Float32Array(0);
    let peaks: { x: number; y: number }[] = [];
    let t = 0;
    let raf = 0;
    let last = 0;
    let visible = true;
    let dirty = true;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0, amp: 0, target: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      step = w < 640 ? 16 : 13;
      cols = Math.ceil(w / step) + 2;
      rows = Math.ceil(h / step) + 2;
      field = new Float32Array(cols * rows);
      const tall = h > w;
      peaks = summits.map((s) => {
        const [fx, fy] = tall ? s.tall : s.wide;
        return { x: fx * w, y: fy * h };
      });
      dirty = true;
    };

    const height = (x: number, y: number, sigma: number) => {
      const sc = 1 / 380;
      let v = 0.34 * noise(x * sc, y * sc + t) + 0.2 * noise(x * sc * 2.1 + 7, y * sc * 2.1 - t) + 0.12 * noise(x * sc * 4.3 - 3, y * sc * 4.3);
      for (const p of peaks) {
        const dx = x - p.x, dy = y - p.y;
        v += 1.7 * Math.exp(-(dx * dx + dy * dy) / (2 * sigma * sigma));
      }
      if (pointer.amp > 0.001) {
        const dx = x - pointer.x, dy = y - pointer.y;
        v += pointer.amp * Math.exp(-(dx * dx + dy * dy) / (2 * 85 * 85));
      }
      return v;
    };

    const draw = () => {
      const sigma = Math.min(w, h) * 0.1 + 34;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) field[j * cols + i] = height(i * step, j * step, sigma);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const base = -1.0, gap = 0.105;
      const minor = new Path2D();
      const major = new Path2D();

      for (let j = 0; j < rows - 1; j++) {
        for (let i = 0; i < cols - 1; i++) {
          const a = field[j * cols + i];        // top-left
          const b = field[j * cols + i + 1];    // top-right
          const c = field[(j + 1) * cols + i + 1]; // bottom-right
          const d = field[(j + 1) * cols + i];  // bottom-left
          const lo = Math.min(a, b, c, d), hi = Math.max(a, b, c, d);
          let k = Math.ceil((lo - base) / gap);
          const kEnd = Math.floor((hi - base) / gap);
          const x = i * step, y = j * step;
          for (; k <= kEnd; k++) {
            const L = base + k * gap;
            const idx = (a > L ? 8 : 0) | (b > L ? 4 : 0) | (c > L ? 2 : 0) | (d > L ? 1 : 0);
            if (idx === 0 || idx === 15) continue;
            const top = x + step * ((L - a) / (b - a));
            const right = y + step * ((L - b) / (c - b));
            const bottom = x + step * ((L - d) / (c - d));
            const left = y + step * ((L - a) / (d - a));
            const path = k % 5 === 0 ? major : minor;
            const seg = (x1: number, y1: number, x2: number, y2: number) => { path.moveTo(x1, y1); path.lineTo(x2, y2); };
            switch (idx) {
              case 1: case 14: seg(x, left, bottom, y + step); break;
              case 2: case 13: seg(bottom, y + step, x + step, right); break;
              case 3: case 12: seg(x, left, x + step, right); break;
              case 4: case 11: seg(top, y, x + step, right); break;
              case 5: seg(x, left, top, y); seg(bottom, y + step, x + step, right); break;
              case 6: case 9: seg(top, y, bottom, y + step); break;
              case 7: case 8: seg(x, left, top, y); break;
              case 10: seg(top, y, x + step, right); seg(x, left, bottom, y + step); break;
            }
          }
        }
      }

      ctx.lineCap = "round";
      ctx.strokeStyle = "rgba(165, 122, 69, 0.42)";
      ctx.lineWidth = 0.9;
      ctx.stroke(minor);
      ctx.strokeStyle = "rgba(165, 122, 69, 0.85)";
      ctx.lineWidth = 1.5;
      ctx.stroke(major);
    };

    const updateReadout = () => {
      if (!readout) return;
      if (pointer.target === 0) { readout.textContent = ""; return; }
      const sigma = Math.min(w, h) * 0.1 + 34;
      const v = height(pointer.tx, pointer.ty, sigma);
      const m = Math.max(0, Math.round(((v + 0.7) / 2.4) * 4392));
      readout.textContent = `Elevation here ${m.toLocaleString("en-US")} m`;
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      if (now - last < 40) return; // ~25 fps is plenty for drifting contours
      const dt = last ? now - last : 16;
      last = now;

      if (!reduced) { t += dt * 0.000035; dirty = true; }

      const ease = 0.18;
      const dx = pointer.tx - pointer.x, dy = pointer.ty - pointer.y, da = pointer.target - pointer.amp;
      if (Math.abs(dx) + Math.abs(dy) > 0.5 || Math.abs(da) > 0.002) {
        pointer.x += dx * ease; pointer.y += dy * ease; pointer.amp += da * 0.12;
        dirty = true;
      }

      if (dirty) { draw(); dirty = false; }
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) { pointer.target = 0; updateReadout(); return; }
      if (pointer.target === 0) { pointer.x = x; pointer.y = y; }
      pointer.tx = x; pointer.ty = y;
      pointer.target = e.pointerType === "touch" ? 0.5 : 0.75;
      updateReadout();
    };
    const onLeave = () => { pointer.target = 0; updateReadout(); };

    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0 });
    io.observe(canvas);
    // ResizeObserver fires once on observe, which also gives us the first draw.
    // Deferring that to idle time keeps the main thread free while the page becomes interactive.
    let started = false;
    const ro = new ResizeObserver(() => {
      resize();
      if (started) draw();
    });
    const start = () => {
      if (started) return;
      started = true;
      resize();
      draw();
      raf = requestAnimationFrame(frame);
    };
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) ric(start, { timeout: 600 }); else setTimeout(start, 50);
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [readoutId]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
