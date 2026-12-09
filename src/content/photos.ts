/**
 * Photography highlights, shown in the Creativity chapter in the order listed.
 * Two sources, no API keys:
 *
 *   From Pexels (pexels.com/@pavan0307)
 *     Open the photo. Its URL ends in a number: pexels.com/photo/<slug>-<id>/
 *     Add an entry with `pexelsId` set to that number. The image is served
 *     from Pexels' CDN at the right size.
 *
 *   Your own files
 *     Put the image in public/photos/ (JPEG or WebP, long edge about 2400 px,
 *     ideally under 600 KB) and add an entry with `file` set to its file name.
 *     Next.js resizes it for each screen.
 *
 * `width` and `height` only need the right proportions (for example 3 and 4
 * for a portrait shot), so the layout doesn't jump while images load.
 * The gallery stays hidden until at least one photo is listed.
 */
export type PhotoCategory = "Landscape" | "Nature" | "City" | "Road" | "Water" | "Sky";

type PhotoBase = {
  title: string;
  width: number;
  height: number;
  category: PhotoCategory;
  location?: string;
  takenOn?: string;
  /** Describe what's in the frame for screen-reader users. */
  alt: string;
};

export type Photo = PhotoBase & ({ pexelsId: string; file?: never } | { file: string; pexelsId?: never });

export const photos: Photo[] = [
  {
    pexelsId: "41179105",
    title: "Through the tall trees",
    width: 4, height: 3,
    category: "Road",
    alt: "A quiet road running between towering evergreens under a blue sky with white clouds.",
  },
  {
    pexelsId: "41168891",
    title: "Last light on a pine",
    width: 4, height: 3,
    category: "Nature",
    alt: "A tall evergreen lit orange by the last sunlight, standing against a pink and grey evening sky.",
  },
  {
    pexelsId: "41179104",
    title: "Main street in autumn",
    width: 3, height: 4,
    category: "City",
    alt: "A small-town main street lined with orange autumn trees, old lamp posts and parked cars, with a forested hill rising behind.",
  },
  {
    pexelsId: "41446096",
    title: "Golden hour in the lot",
    width: 3, height: 4,
    category: "Road",
    alt: "A white BMW sedan in a parking space, its front lit gold by low sun, with fallen leaves on the asphalt and a lamp post glowing beside it.",
  },
  {
    pexelsId: "41168877",
    title: "Light aircraft overhead",
    width: 3, height: 4,
    category: "Sky",
    alt: "A light aircraft seen from below, crossing a clear blue sky with a few clouds.",
  },
  // Your own file (put it in public/photos/ first):
  // {
  //   file: "rainier-morning.jpg",
  //   title: "Morning over the ridge",
  //   width: 3, height: 2,
  //   category: "Landscape",
  //   location: "Mount Rainier, Washington",
  //   alt: "Fog sitting in a valley below a snow-capped peak at sunrise",
  // },
];

/** Stable key for lists and for linking photos to trips (travel.ts `photoIds`). */
export const photoKey = (p: Photo) => p.pexelsId ?? p.file;

export const pexelsPageUrl = (p: Photo) => (p.pexelsId ? `https://www.pexels.com/photo/${p.pexelsId}/` : null);

/** Pexels CDN resizes on the fly through query params. */
export const pexelsSized = (id: string, w: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const localPhotoSrc = (file: string) => `/photos/${file}`;
