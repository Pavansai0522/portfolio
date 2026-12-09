/** Homepage chapters, in page order. Drives the legend navigation and hero summits. */
export type ChapterId =
  | "origin"
  | "engineering"
  | "intelligence"
  | "data"
  | "toolkit"
  | "path"
  | "exploration"
  | "creativity"
  | "contact";

export type Glyph = "benchmark" | "trail" | "summit" | "grid" | "spot" | "aperture" | "route" | "index" | "station";

export type Chapter = { id: ChapterId; name: string; glyph: Glyph; blurb: string };

export const chapters: Chapter[] = [
  { id: "origin", name: "About", glyph: "station", blurb: "Where I come from" },
  { id: "engineering", name: "Engineering", glyph: "benchmark", blurb: "Platforms I build" },
  { id: "intelligence", name: "AI", glyph: "summit", blurb: "Agents and models" },
  { id: "data", name: "Data", glyph: "grid", blurb: "Pipelines and models" },
  { id: "toolkit", name: "Skills", glyph: "index", blurb: "What I use, and where" },
  { id: "path", name: "Experience", glyph: "trail", blurb: "Roles and study" },
  { id: "exploration", name: "Travel", glyph: "route", blurb: "Roads I've driven" },
  { id: "creativity", name: "Creativity", glyph: "aperture", blurb: "Photographs and films" },
  { id: "contact", name: "Contact", glyph: "spot", blurb: "Say hello" },
];

/**
 * The five dimensions are the summits of the hero terrain.
 * x/y are fractions of the hero for wide and tall layouts.
 */
export const summits: { id: ChapterId; label: string; line: string; wide: [number, number]; tall: [number, number] }[] = [
  { id: "engineering", label: "Engineering", line: "What I build", wide: [0.44, 0.22], tall: [0.24, 0.15] },
  { id: "intelligence", label: "Intelligence", line: "What I experiment with", wide: [0.7, 0.16], tall: [0.74, 0.11] },
  { id: "data", label: "Data", line: "What I model", wide: [0.88, 0.36], tall: [0.82, 0.3] },
  { id: "exploration", label: "Exploration", line: "Where I travel", wide: [0.86, 0.66], tall: [0.52, 0.42] },
  { id: "creativity", label: "Creativity", line: "What I photograph and film", wide: [0.63, 0.4], tall: [0.2, 0.34] },
];
