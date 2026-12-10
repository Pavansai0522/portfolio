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
  {
    pexelsId: "35078157",
    title: "Sunrise at the bridge",
    width: 3, height: 4,
    category: "Road",
    location: "George Washington Bridge, New York",
    alt: "Traffic queued toward the steel tower of the George Washington Bridge at dawn, a truck trailer on the left and an orange sky glowing through the arch.",
  },
  {
    pexelsId: "37412516",
    title: "Passing over Chicago",
    width: 3, height: 4,
    category: "Sky",
    location: "Chicago, Illinois",
    alt: "A blue airliner flying above Chicago, photographed from another plane, with the downtown skyline and Willis Tower far below in a blue haze.",
  },
  {
    pexelsId: "29519419",
    title: "In wine there is truth",
    width: 3, height: 4,
    category: "City",
    alt: "A dim wine bar with woven pendant lamps glowing over a marble counter, a wine glass on a stand in front, and a green wall lit with the words \"In wine there is truth\".",
  },
  {
    pexelsId: "6106309",
    title: "On the lookout",
    width: 3, height: 2,
    category: "Nature",
    alt: "A striped squirrel perched on the edge of a rough stone wall, looking right against a soft, pale background.",
  },
  {
    pexelsId: "6142702",
    title: "Pink in the shade",
    width: 3, height: 2,
    category: "Nature",
    alt: "A single pink rose in full bloom, set against dark green leaves.",
  },
  {
    pexelsId: "8893857",
    title: "Crown flowers",
    width: 2, height: 3,
    category: "Nature",
    alt: "A cluster of white and purple crown flowers and round buds, with large pale green leaves behind.",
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
