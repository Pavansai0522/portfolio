import Hero from "@/components/Hero";
import Legend from "@/components/Legend";
import Chapter from "@/components/Chapter";
import OriginMap from "@/components/OriginMap";
import WorkList from "@/components/WorkList";
import Pipeline from "@/components/Pipeline";
import StackMap from "@/components/StackMap";
import Timeline from "@/components/Timeline";
import RoadTrips from "@/components/RoadTrips";
import Gallery from "@/components/Gallery";
import LiteYouTube from "@/components/LiteYouTube";
import ContactForm from "@/components/ContactForm";
import Socials from "@/components/Socials";
import Footer from "@/components/Footer";
import { projectsIn, projectBySlug } from "@/content/projects";
import { experiments } from "@/content/lab";
import { photos } from "@/content/photos";
import { videos } from "@/content/videos";
import { trips } from "@/content/travel";
import { placeById } from "@/content/places";
import { site, social } from "@/content/site";
import type { ChapterId } from "@/lib/chapters";
import { existsSync } from "node:fs";
import { join } from "node:path";

// Checked at build time, so résumé links never point at a missing file.
const hasResume = existsSync(join(process.cwd(), "public", site.resume));

function ResumeLink({ className }: { className: string }) {
  return (
    <a href={site.resume} target="_blank" rel="noopener" className={className}>
      Résumé<span className="sr-only"> (PDF, opens in a new tab)</span>
    </a>
  );
}

export default function Home() {
  const vids = videos();
  const creatorLinks = (["youtube", "pexels", "facebook"] as const).filter((id) => social(id));
  const creativityEmpty = photos.length === 0 && vids.length === 0 && creatorLinks.length === 0;
  const aadr = projectBySlug("aadr")!;
  const chaptersShown: ChapterId[] = ["origin", "engineering", "intelligence", "data", "toolkit", "path", "exploration", "creativity", "contact"];

  const tripsLd = trips.map((t) => ({
    "@context": "https://schema.org",
    "@type": "Trip",
    name: t.title,
    startDate: t.startDate,
    description: t.story.join(" "),
    itinerary: t.route.map((id) => {
      const p = placeById(id);
      return { "@type": "Place", name: `${p.name}, ${p.region}`, geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lon } };
    }),
  }));

  return (
    <>
      <div id="top" />
      <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-[var(--gutter)] py-5">
        <a href="#top" className="display text-sm font-semibold no-underline" aria-label={`${site.name}, home`}>{site.name}</a>
        <div className="flex items-center gap-2">
          {hasResume && (
            <ResumeLink className="display rounded-full border border-ink bg-ink px-4 py-1.5 text-sm font-semibold text-mylar no-underline hover:bg-water hover:border-water" />
          )}
          <a href="#contact" className="display rounded-full border border-ink bg-mylar/80 px-4 py-1.5 text-sm font-semibold no-underline hover:bg-ink hover:text-mylar">Get in touch</a>
        </div>
      </div>

      <Hero />
      <Legend available={chaptersShown} />

      <main id="main">
        <Chapter
          id="origin"
          lede={
            <>
              <p>I grew up in Chilakaluripet, a town in Andhra Pradesh, and studied computer science nearby. My first job was in Hyderabad, turning designs into working interfaces.</p>
              <p className="mt-4">In the US I did a master&rsquo;s in data science at Lewis University, outside Chicago, then joined Radiant Digital in Northern Virginia, first as an AI intern and then as a full-stack and AI engineer for Verizon, AT&amp;T, Newfold Digital and the San Francisco Superior Court. Today I&rsquo;m a data engineer at Ericsson.</p>
              <p className="mt-4">The thread through all of it: I like taking something tangled, a legal process, a pile of defect tickets, a country seen through a windshield, and making it easy to find your way.</p>
            </>
          }
        >
          <OriginMap />
        </Chapter>

        <div className="mx-[var(--gutter)] lg:ml-[calc(var(--legend-w)+4.5rem)]"><div className="contour-rule mx-auto max-w-[76rem]" aria-hidden="true" /></div>

        <Chapter
          id="engineering"
          lede="Platforms where people get real work done: filing a court case without a lawyer, running a small business&rsquo;s web presence, keeping a telecom repair system moving. Java and Node on the back end, React and Angular on the front, and about 40% faster page loads where I tuned them."
        >
          <WorkList items={projectsIn("engineering")} />
        </Chapter>

        <Chapter
          id="intelligence"
          tone="night"
          lede="My main project: seven agents that take a defect ticket from intake to a draft fix. The rule we built it on is that a knowledge graph does the reasoning and a language model fills the gaps, so every answer points back to real code."
        >
          <Pipeline />
          <div className="mt-10">
            <WorkList items={[aadr]} tone="night" />
          </div>

          <div className="mt-20">
            <h3 className="text-3xl [font-stretch:90%]">What I experiment with</h3>
            <p className="prose-measure mt-3 text-mylar/80">Projects I build on my own time to learn the tools before I need them at work.</p>
            <ul className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {experiments.map((x) => (
                <li key={x.title} className="border-t border-night-line pt-5">
                  <h4 className="text-xl [font-stretch:92%]">{x.title}</h4>
                  <p className="mt-2 text-mylar/85">{x.detail}</p>
                  <p className="display mt-3 text-sm text-[#d9b07c]">{x.tools.join(", ")}</p>
                </li>
              ))}
            </ul>
          </div>
        </Chapter>

        <Chapter
          id="data"
          lede="Before agents can answer questions, someone has to decide what the world looks like to them, and get the data there reliably. At Ericsson I build batch and streaming pipelines; before that it was schemas, synthetic data and ontologies."
        >
          <div className="mb-14 border-t-2 border-ink pt-5">
            <p className="display figures text-sm text-ink-2">Ericsson. Contract, hybrid. Dec 2026 to present</p>
            <h3 className="mt-2 text-3xl [font-stretch:90%]">Data engineer</h3>
            <ul className="prose-measure mt-4 grid gap-x-10 gap-y-3 md:max-w-none md:grid-cols-2">
              <li>Batch and streaming pipelines with Python, Spark, Kafka and Airflow.</li>
              <li>Data models and SQL transformations.</li>
              <li>Data quality checks, lineage and access controls.</li>
              <li>Feature, embedding and vector-store pipelines for GenAI and ML work.</li>
            </ul>
          </div>
          <WorkList items={projectsIn("data")} />
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="text-2xl [font-stretch:90%]">Master&rsquo;s in data science</h3>
              <p className="display mt-1 text-ink-2">Lewis University, GPA 3.81</p>
              <p className="prose-measure mt-3">My capstone ran on Google Cloud with Vertex AI and BigQuery, training models in TensorFlow and PyTorch and deploying on Kubernetes. Coursework projects used Spark, Hadoop, R and Flask, with results reported in Tableau and Power BI.</p>
            </div>
            <div>
              <h3 className="text-2xl [font-stretch:90%]">Why it matters for the rest</h3>
              <p className="prose-measure mt-3">The defect pipeline works because 628 repositories were modelled as a graph first. The court platform works because one canonical sequence defines every journey. Good data models are what make the clever parts possible.</p>
            </div>
          </div>
        </Chapter>

        <div className="mx-[var(--gutter)] lg:ml-[calc(var(--legend-w)+4.5rem)]"><div className="contour-rule mx-auto max-w-[76rem]" aria-hidden="true" /></div>

        <Chapter id="toolkit" lede="Pick a tool to see where I&rsquo;ve used it. Larger names have more behind them.">
          <StackMap />
        </Chapter>

        <Chapter id="path" lede={`About ${site.yearsExperience} years of building software, across two countries.`}>
          {hasResume && (
            <p className="-mt-6 mb-12">
              <ResumeLink className="link display font-semibold" />
            </p>
          )}
          <Timeline />
        </Chapter>

        <Chapter
          id="exploration"
          tone="night"
          lede="I like seeing the country at road level. When I moved across it I drove, and I&rsquo;m driving it again on the way back."
        >
          <RoadTrips />
        </Chapter>

        <Chapter
          id="creativity"
          compact={creativityEmpty}
          lede={
            <>
              <p>I photograph landscapes and nature, and make videos about travel and world geography.</p>
              {creativityEmpty && <p className="mt-4">For now, the roads I&rsquo;ve driven are on the <a href="#exploration" className="link">map above</a>.</p>}
            </>
          }
        >
          {photos.length > 0 && (
            <div className="mb-16">
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <div>
                  <h3 className="text-3xl [font-stretch:90%]">Photographs</h3>
                  <p className="mt-1 text-ink-2">A few favourites. Most are free to use on Pexels.</p>
                </div>
                {social("pexels") && (
                  <a href={social("pexels")!.url} target="_blank" rel="noopener noreferrer me" className="link display text-sm font-semibold">
                    See everything on Pexels<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
              <Gallery />
            </div>
          )}
          {vids.length > 0 && (
            <div className="mb-16">
              <h3 className="mb-6 text-3xl [font-stretch:90%]">Films</h3>
              <ul className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                {vids.slice(0, 6).map((v) => (
                  <li key={v.id}>
                    <LiteYouTube id={v.id} title={v.title} />
                    <p className="display mt-2 font-semibold">{v.title}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {creatorLinks.length > 0 && (
          <div className="grid gap-8 md:grid-cols-3">
            {creatorLinks.map((id) => {
              const s = social(id);
              if (!s) return null;
              const copy = { youtube: "Videos on travel and geography", pexels: "Free-to-use photographs I've published", facebook: "Updates and short posts" }[id];
              return (
                <a key={id} href={s.url} target="_blank" rel="noopener noreferrer me" className="group block border-t-2 border-ink pt-4 no-underline">
                  <span className="display block text-2xl font-semibold group-hover:text-water">{s.label}</span>
                  <span className="mt-1 block text-ink-2">{copy}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              );
            })}
          </div>
          )}
        </Chapter>

        <Chapter id="contact" title="Say hello" lede={`${site.openTo} Always happy to talk about agents, data pipelines, maps or a good drive.`}>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <ContactForm />
            <div>
              <p className="display text-sm text-ink-2">Or write directly</p>
              <a href={`mailto:${site.email}`} className="display mt-1 block break-all text-[clamp(1.4rem,2.6vw,2rem)] font-semibold text-water underline decoration-1 underline-offset-4">{site.email}</a>
              {hasResume && (
                <>
                  <p className="display mt-8 text-sm text-ink-2">Résumé</p>
                  <ResumeLink className="link display mt-1 inline-block text-lg font-semibold" />
                </>
              )}
              <p className="display mt-8 text-sm text-ink-2">Elsewhere</p>
              <Socials className="mt-2" />
              <p className="display figures mt-8 text-sm text-ink-2">{site.location}. Eastern Time.</p>
            </div>
          </div>
        </Chapter>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(tripsLd) }} />
    </>
  );
}
