# Pavansai Dasari — portfolio

A personal site built as a survey map. The hero is a live topographic terrain drawn in the browser; its five summits are the five dimensions of the site (engineering, intelligence, data, exploration, creativity). Navigation is a map legend, chapters are map sheets, and the toolkit links every skill to where it was actually used.

## Stack

| Concern | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript | Static generation for every page, one API route for the contact form |
| Styling | Tailwind CSS 4 with tokens in `src/app/globals.css` | Design tokens live in one `@theme` block |
| Type | Bricolage Grotesque (display) and Source Serif 4 (body), self-hosted via Fontsource | No third-party font requests |
| Motion | CSS keyframes, Canvas 2D | No animation library needed; the terrain is ~200 lines of marching squares |
| Maps | Natural Earth / US Census geometry, pre-projected at build time by `scripts/build-geo.ts` | Ships static SVG files, no mapping library in the browser |
| Tests | Playwright + axe-core | Desktop, tablet and mobile projects |
| Hosting | Vercel, deployed from GitHub Actions after all checks pass | Preview deploy per pull request, production on `main` |

Not used on purpose: Three.js, GSAP and Framer Motion. Nothing on the site needs them, and leaving them out keeps the homepage at about 120 kB of JavaScript.

## Run it

```bash
npm install
cp .env.example .env.local   # fill in what you have; everything is optional
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run check` | Lint, type-check and production build |
| `npm run test:e2e` | Playwright suite (needs a build first). Set `CHROME_PATH` to use a local Chrome |
| `npm run geo` | Regenerates map geometry after you add places |
| `npm run sync:youtube` | Pulls latest YouTube uploads (runs automatically before every build) |
| `npm run build:static` | Fully static export into `out/` (no contact API; form falls back to email) |
| `npm run build:preview` | Static export rewritten to work from any sub-path |

## Updating content

Everything editable is in `src/content/`. You never need to touch a component to add content.

| To change | Edit |
| --- | --- |
| Name, email, location, social profiles | `site.ts`. A profile with an empty `url` is hidden everywhere |
| Projects and case studies | `projects.ts`. Append an object; only the fields you fill in are shown. `dimension` decides the homepage chapter |
| Jobs and education | `experience.ts` |
| Target role | `headline` and `openTo` in `site.ts`. The hero, page titles, Open Graph image and contact section all follow it |
| Résumé | Save the PDF as `public/resume.pdf`. The Résumé links appear (top bar, Experience, Contact) on the next build |
| Skills | `skills.ts`. Keep the core list short; each skill lists the project slugs or notes that prove it. Everything else goes in `alsoUsed` |
| Side projects | `lab.ts` |
| Trips | `travel.ts`, plus places in `places.ts` (then run `npm run geo`) |
| Photographs | `photos.ts`. For a Pexels photo, add its id (the number at the end of its URL). For your own image, put it in `public/photos/` and add its file name. Both need proportions and alt text. The gallery appears once there's one photo |
| Videos | `videos.ts` for hand-picked ones, or set the YouTube variables below for automatic sync |

### Adding a project

```ts
// src/content/projects.ts
{
  slug: "my-new-project",
  title: "Short plain title",
  client: "Company, through Employer",
  period: "2026",
  dimension: "engineering",            // "engineering" | "intelligence" | "data"
  summary: "One sentence on what it is.",
  marker: { value: "40%", label: "what the number measures" }, // optional
  role: "What you did.",
  problem: "What was wrong before.",
  stack: ["React", "Node.js"],
  // optional: architecture, challenges, implementation, outcome, link
}
```

The case study page, sitemap entry, toolkit links and tests pick it up automatically.

## Environment variables

| Variable | Where | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Vercel + GitHub vars | Canonical URLs, sitemap, Open Graph |
| `RESEND_API_KEY` | Vercel (server only) | Sends contact form email through Resend |
| `CONTACT_TO_EMAIL` | Vercel | Where messages go |
| `CONTACT_FROM_EMAIL` | Vercel | Sender on a domain verified in Resend |
| `YOUTUBE_API_KEY` | Vercel + GitHub secret | YouTube Data API v3 key for build-time sync |
| `YOUTUBE_CHANNEL_ID` | Vercel + GitHub vars | Your channel id (starts with `UC`) |

Without Resend configured the API returns 503 and the form opens the visitor's email app with the message filled in, so it always works. No secret is ever exposed to the browser.

## Deployment

1. Push this folder to a GitHub repository.
2. In Vercel, import the repository once (this creates the project), then run `npx vercel link` locally to get the org and project ids from `.vercel/project.json`.
3. Create a Vercel token (Account settings, Tokens).
4. In GitHub, add repository secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` (and `YOUTUBE_API_KEY` if you use it), and repository variables `NEXT_PUBLIC_SITE_URL` and `YOUTUBE_CHANNEL_ID`.
5. Add the server variables from the table above in Vercel, Project settings, Environment Variables.
6. Optional: protect `main` and require the "Lint, types, build, end-to-end" check.

`vercel.json` turns off Vercel's own Git deploys so that `.github/workflows/ci.yml` is the only path to production: checks run first, then a preview deploy for pull requests or a production deploy for `main`, then the workflow confirms the URL returns 200. A daily scheduled run rebuilds the site to pick up new YouTube uploads.

## Quality bar

- ESLint and TypeScript clean, production build passes
- 66 Playwright tests across desktop, tablet and mobile: rendering without console or hydration errors, every chapter, no horizontal overflow, terrain drawing, legend navigation (including keyboard and Escape on mobile), pipeline tabs with arrow keys, toolkit evidence, contact form validation, success and fallback, every case study, 404, internal links and anchors, sitemap, robots, Open Graph image, JSON-LD, and the contact API
- axe-core reports no serious or critical WCAG 2.2 AA issues on the homepage and case studies
- Reduced motion stops the terrain drift and all entrance animation
- Lighthouse (local production build): desktop 99 performance, mobile about 91–94, 100 for accessibility, best practices and SEO

## Design notes

- Palette from survey maps: mylar `#edf0ea`, ink `#0f2a2f`, contour brown `#a57a45`, water `#2d6a88`, benchmark magenta `#b0256a`
- Every fifth contour line is drawn heavier, like an index contour on a real map
- Section symbols in the legend are map-key glyphs; numbering is only used where content is a real sequence (the agent pipeline)
- The terrain is seeded, so it looks the same on every visit; the cursor raises its own hill, and the readout shows the elevation under it
