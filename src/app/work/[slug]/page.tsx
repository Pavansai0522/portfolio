import type { Metadata } from "next";
import Link from "@/components/AppLink";
import { notFound } from "next/navigation";
import { projects, projectBySlug } from "@/content/projects";
import { site } from "@/content/site";
import Footer from "@/components/Footer";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.title} | ${site.name}`, description: p.summary, url: `/work/${p.slug}`, type: "article" },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-fog py-10 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
      <h2 className="display text-xl [font-stretch:92%]">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];

  const ld = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.summary,
    author: { "@type": "Person", name: site.name, url: site.url },
    keywords: p.stack.join(", "),
    url: `${site.url}/work/${p.slug}`,
  };

  return (
    <>
      <div className="px-[var(--gutter)] py-5">
        <nav aria-label="Breadcrumb" className="display flex items-center justify-between text-sm">
          <Link href="/" className="font-semibold no-underline">{site.name}</Link>
          <Link href={`/#${p.dimension}`} className="link">Back to {p.dimension}</Link>
        </nav>
      </div>

      <main id="main" className="px-[var(--gutter)] pb-20">
        <article className="mx-auto max-w-[64rem]">
          <header className="pb-12 pt-[clamp(3rem,10vw,7rem)]">
            <p className="display figures text-ink-2">{p.client}. {p.period}</p>
            <h1 className="mt-4 text-[clamp(2.8rem,8vw,6rem)] font-bold leading-[0.92] tracking-[-0.035em] [font-stretch:85%]">{p.title}</h1>
            <p className="prose-measure mt-6 text-xl leading-snug">{p.summary}</p>
            {p.marker && (
              <p className="mt-10 flex items-baseline gap-4">
                <span className="display figures text-[clamp(3rem,7vw,5rem)] font-semibold leading-none tracking-[-0.03em] text-benchmark">{p.marker.value}</span>
                <span className="max-w-[18rem] text-ink-2">{p.marker.label}</span>
              </p>
            )}
            {p.privateCode && (
              <p className="prose-measure mt-10 flex gap-3 border-l-2 border-contour pl-4 text-ink-2">
                <svg viewBox="0 0 16 16" className="mt-1 h-4 w-4 shrink-0 text-contour" aria-hidden="true">
                  <rect x="3" y="7" width="10" height="7" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
                <span>
                  <span className="display font-semibold text-ink">{p.privateCode === "company" ? "Company" : "Client"} code is private.</span>{" "}
                  This write-up covers the architecture and decisions only, without proprietary code or data. I&rsquo;m happy to walk through the design in an interview.
                </span>
              </p>
            )}
          </header>

          <Block title="The problem"><p className="prose-measure">{p.problem}</p></Block>
          <Block title="My role"><p className="prose-measure">{p.role}</p></Block>

          {p.architecture && (
            <Block title="Architecture">
              <ol className="relative space-y-6 border-l border-dashed border-contour pl-6">
                {p.architecture.map((a) => (
                  <li key={a.layer} className="relative">
                    <span aria-hidden="true" className="absolute -left-[1.85rem] top-[0.45rem] h-2.5 w-2.5 rounded-full border-2 border-ink bg-mylar" />
                    <h3 className="display text-lg font-semibold">{a.layer}</h3>
                    <p className="prose-measure mt-1 text-ink-2">{a.detail}</p>
                  </li>
                ))}
              </ol>
            </Block>
          )}

          <Block title="Technologies">
            <ul className="display flex flex-wrap gap-x-5 gap-y-2 text-lg">
              {p.stack.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </Block>

          {p.challenges && (
            <Block title="Engineering challenges">
              <div className="space-y-7">
                {p.challenges.map((c) => (
                  <div key={c.title}>
                    <h3 className="display text-lg font-semibold">{c.title}</h3>
                    <p className="prose-measure mt-1">{c.detail}</p>
                  </div>
                ))}
              </div>
            </Block>
          )}

          {p.implementation && (
            <Block title="Implementation">
              <ul className="prose-measure space-y-3">
                {p.implementation.map((x) => (
                  <li key={x} className="grid grid-cols-[1rem_1fr]"><span aria-hidden="true" className="text-contour">&ndash;</span>{x}</li>
                ))}
              </ul>
            </Block>
          )}

          {p.outcome && <Block title="Outcome"><p className="prose-measure text-xl leading-snug">{p.outcome}</p></Block>}

          {p.link && (
            <Block title="Link"><a href={p.link.url} className="link" target="_blank" rel="noopener noreferrer">{p.link.label}</a></Block>
          )}

          <nav aria-label="Next case study" className="mt-10 border-t-2 border-ink pt-8">
            <p className="display text-sm text-ink-2">Next case study</p>
            <Link href={`/work/${next.slug}`} className="display mt-1 inline-block text-[clamp(1.8rem,4vw,3rem)] font-semibold no-underline [font-stretch:88%] hover:text-water">
              {next.title}
            </Link>
          </nav>
        </article>
      </main>
      <Footer legend={false} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
