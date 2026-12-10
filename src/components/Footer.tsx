import Link from "@/components/AppLink";
import { site } from "@/content/site";

export default function Footer({ legend = true }: { legend?: boolean }) {
  return (
    <footer className={`px-[var(--gutter)] pb-24 pt-10 lg:pb-10 ${legend ? "lg:pl-[calc(var(--legend-w)+4.5rem)]" : ""}`}>
      <div className="contour-rule mb-6" aria-hidden="true" />
      <div className="display figures mx-auto flex max-w-[76rem] flex-wrap justify-between gap-4 text-sm text-ink-2">
        <p>{site.name}, {new Date().getFullYear()}</p>
        <p>Terrain generated live in your browser. Maps from Natural Earth and the US Census Bureau.</p>
        <div className="flex gap-5">
          <a href={site.source} target="_blank" rel="noopener noreferrer" className="link">
            Source on GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link href="/#top" className="link">Back to the top</Link>
        </div>
      </div>
    </footer>
  );
}
