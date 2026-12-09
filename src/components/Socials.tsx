import { activeSocials, type SocialId } from "@/content/site";

/** Lists configured profiles only. Anything without a URL in site.ts is left out. */
export default function Socials({ only, className = "" }: { only?: SocialId[]; className?: string }) {
  const list = activeSocials().filter((s) => !only || only.includes(s.id));
  if (list.length === 0) return null;
  return (
    <ul className={`display flex flex-wrap gap-x-6 gap-y-2 ${className}`}>
      {list.map((s) => (
        <li key={s.id}>
          <a href={s.url} target="_blank" rel="noopener noreferrer me" className="link font-semibold">
            {s.label}
            {s.handle && <span className="font-normal text-ink-2"> {s.handle}</span>}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
