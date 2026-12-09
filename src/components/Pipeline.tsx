"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Actor = "Scheduler" | "Model" | "Graph" | "Person";

const steps: { title: string; actor: Actor; text: string }[] = [
  { title: "Sync", actor: "Scheduler", text: "Before the day starts, source code is refreshed from GitLab and new Jira tickets are pulled in. Active tickets are polled every hour after that." },
  { title: "Read", actor: "Model", text: "The ticket text is parsed and any attached screenshots are read by a vision model, so error messages trapped in images become searchable." },
  { title: "Scope", actor: "Graph", text: "A service capability map filters all 628 repositories by domain, layer and brand. Deep analysis only runs where the defect can actually live." },
  { title: "Trace", actor: "Graph", text: "Queries over a Neo4j graph of 200,000+ code nodes follow calls and dependencies to form root-cause hypotheses. The graph does the reasoning, not the model." },
  { title: "Explain", actor: "Model", text: "Findings are written up as a narrative, polished by a model, scored, and posted back to the Jira ticket and a review dashboard." },
  { title: "Approve", actor: "Person", text: "An engineer reviews the evidence and approves the finding with one click, or rejects it." },
  { title: "Fix", actor: "Person", text: "An approved finding becomes a branch with a proposed change and a draft pull request. Nothing merges without a person approving it." },
];

const actorTone: Record<Actor, string> = {
  Scheduler: "border-mylar/40 text-mylar/80",
  Model: "border-[#8cc3d9] text-[#8cc3d9]",
  Graph: "border-[#d9b07c] text-[#d9b07c]",
  Person: "border-[#e07aac] text-[#e07aac]",
};

/** Deterministic pseudo-random so server and client render the same field. */
const rand = (i: number) => {
  let t = (i * 0x9e3779b1 + 0x6d2b79f5) >>> 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export default function Pipeline() {
  const [step, setStep] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // 628 repositories as a field of points. A subset is the illustrative "in scope" set.
  const field = useMemo(() => {
    const cols = 44;
    return Array.from({ length: 628 }, (_, i) => ({
      x: Math.round(((i % cols) * 10 + 5 + (rand(i) - 0.5) * 3) * 10) / 10,
      y: Math.round((Math.floor(i / cols) * 10 + 5 + (rand(i + 999) - 0.5) * 3) * 10) / 10,
      scoped: rand(i + 31) < 0.04,
    }));
  }, []);
  const { culprit, edges } = useMemo(() => {
    const scoped = field.map((p, i) => ({ ...p, i })).filter((p) => p.scoped);
    return {
      culprit: scoped[Math.floor(scoped.length / 2)],
      edges: scoped.slice(1).map((p, k) => [scoped[k], p] as const).filter(([a, b]) => Math.hypot(a.x - b.x, a.y - b.y) < 140),
    };
  }, [field]);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Drawn on canvas: 628 points as SVG would add hundreds of DOM nodes to the page.
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = c.clientWidth;
      c.width = Math.round(w * dpr);
      c.height = Math.round((w * 150) / 440 * dpr);
      const k = (w / 440) * dpr;
      ctx.setTransform(k, 0, 0, k, 0, 0);
      ctx.clearRect(0, 0, 440, 150);
      if (step >= 3) {
        ctx.strokeStyle = "rgba(217,176,124,0.8)";
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        for (const [a, b] of edges) { ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); }
        ctx.stroke();
      }
      field.forEach((p, i) => {
        const inScope = step >= 2 && p.scoped;
        const isFix = step >= 6 && culprit && i === culprit.i;
        ctx.globalAlpha = step >= 2 && !p.scoped ? 0.25 : 0.9;
        ctx.fillStyle = isFix ? "#e07aac" : inScope ? "#d9b07c" : "#7f9ea3";
        ctx.beginPath();
        ctx.arc(p.x, p.y, isFix ? 4 : inScope ? 2.4 : 1.3, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(c);
    return () => ro.disconnect();
  }, [step, field, edges, culprit]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % steps.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + steps.length) % steps.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = steps.length - 1;
    else return;
    e.preventDefault();
    setStep(next);
    tabs.current[next]?.focus();
  };

  const s = steps[step];

  return (
    <div className="border border-night-line">
      <div role="tablist" aria-label="Pipeline steps" className="grid grid-cols-7 border-b border-night-line">
        {steps.map((st, i) => (
          <button
            key={st.title}
            ref={(el) => { tabs.current[i] = el; }}
            role="tab"
            id={`pipe-tab-${i}`}
            aria-selected={i === step}
            aria-controls="pipe-panel"
            tabIndex={i === step ? 0 : -1}
            onClick={() => setStep(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={`display relative px-1 py-4 text-center text-xs transition-colors sm:text-sm ${i === step ? "bg-night-2 font-semibold text-mylar" : "text-mylar/60 hover:text-mylar"}`}
          >
            <span className="figures block text-[0.7rem] opacity-70">{i + 1}</span>
            <span className="hidden sm:inline">{st.title}</span>
            <span className="sr-only sm:hidden">{st.title}</span>
            <span aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-0.5 ${i <= step ? "bg-[#e07aac]" : "bg-transparent"}`} />
          </button>
        ))}
      </div>

      <div className="grid gap-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div id="pipe-panel" role="tabpanel" aria-labelledby={`pipe-tab-${step}`} className="p-6 sm:p-8" aria-live="polite">
          <p className={`display inline-block rounded-full border px-2.5 py-0.5 text-xs ${actorTone[s.actor]}`}>{s.actor}</p>
          <h3 className="mt-4 text-3xl [font-stretch:90%]">
            <span className="figures mr-2 text-mylar/50">{step + 1}.</span>{s.title}
          </h3>
          <p className="mt-3 max-w-[38ch] text-mylar/85">{s.text}</p>
          <div className="mt-6 flex gap-3">
            <button type="button" onClick={() => setStep((v) => Math.max(0, v - 1))} disabled={step === 0} className="display rounded-sm border border-night-line px-3 py-1.5 text-sm disabled:opacity-40">
              Previous step
            </button>
            <button type="button" onClick={() => setStep((v) => Math.min(steps.length - 1, v + 1))} disabled={step === steps.length - 1} className="display rounded-sm border border-mylar/60 px-3 py-1.5 text-sm font-semibold disabled:opacity-40">
              Next step
            </button>
          </div>
        </div>

        <div className="border-t border-night-line p-4 md:border-l md:border-t-0">
          <canvas
            ref={canvasRef}
            className="block aspect-[440/150] w-full"
            role="img"
            aria-label={`Illustration: 628 repositories as points.${step >= 2 ? " A small set is highlighted as in scope." : ""}${step >= 6 ? " One is marked as the fix location." : ""}`}
          />
          <p className="display mt-2 text-xs text-mylar/60">Illustration. Each point is one of the 628 repositories.</p>
        </div>
      </div>
    </div>
  );
}
