"use client";

import Link from "@/components/AppLink";
import { useState } from "react";
import { skills, skillGroups, alsoUsed } from "@/content/skills";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

/**
 * The toolkit as an index, not a badge wall: choose a tool and the
 * panel shows exactly where it was used. Weight shows how much evidence exists.
 */
export default function StackMap() {
  const [selected, setSelected] = useState("Neo4j");
  const skill = skills.find((s) => s.name === selected)!;
  const used = skill.usedIn.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean) as typeof projects;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((g) => (
          <div key={g}>
            <h3 className="display mb-3 border-b border-fog pb-2 text-lg">{g}</h3>
            <ul className="flex flex-wrap gap-x-1 gap-y-1.5">
              {skills.filter((s) => s.group === g).map((s) => {
                const weight = s.usedIn.length + (s.notes?.length ?? 0);
                const on = s.name === selected;
                return (
                  <li key={s.name}>
                    <button
                      type="button"
                      aria-pressed={on}
                      aria-controls="stack-evidence"
                      onClick={() => setSelected(s.name)}
                      className={`display rounded-sm px-2 py-1 text-left transition-colors ${on ? "bg-ink text-mylar" : "hover:bg-mylar-2"} ${weight >= 3 ? "text-[1.15rem] font-semibold" : weight === 2 ? "text-base font-medium" : "text-[0.95rem]"}`}
                    >
                      {s.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        {alsoUsed.length > 0 && (
          <div className="sm:col-span-2 xl:col-span-3">
            <h3 className="display mb-2 text-sm text-ink-2">Also worked with</h3>
            <p className="text-ink-2">{alsoUsed.join(", ")}</p>
          </div>
        )}
      </div>

      <aside id="stack-evidence" aria-live="polite" className="self-start border-l-2 border-benchmark pl-6 lg:sticky lg:top-8">
        <p className="display text-sm text-ink-2">Where I&rsquo;ve used it</p>
        <h3 className="mt-1 text-3xl [font-stretch:90%]">{skill.name}</h3>
        {used.length > 0 && (
          <ul className="mt-4 space-y-3">
            {used.map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} className="link display font-semibold">{p.title}</Link>
                <span className="block text-sm text-ink-2">{p.client}</span>
              </li>
            ))}
          </ul>
        )}
        {skill.notes && (
          <ul className="mt-4 space-y-2 text-sm">
            {skill.notes.map((n) => (
              <li key={n} className="grid grid-cols-[0.8rem_1fr]">
                <span aria-hidden="true" className="text-contour">&ndash;</span>
                {n.startsWith("This site") ? (
                  <a href={site.source} target="_blank" rel="noopener noreferrer" className="link">
                    {n}<span className="sr-only"> (source on GitHub, opens in a new tab)</span>
                  </a>
                ) : n}
              </li>
            ))}
          </ul>
        )}
      </aside>
    </div>
  );
}
