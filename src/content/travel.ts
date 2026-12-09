/**
 * Trips and destinations. `route` is an ordered list of place ids from places.ts.
 * Attach photos by id (photos.ts) and YouTube videos by id (videos.ts).
 */
export type Trip = {
  slug: string;
  title: string;
  dateLabel: string;
  startDate: string;
  status: "completed" | "planned";
  mode: "road" | "flight";
  route: string[];
  days?: number;
  distance?: string;
  story: string[];
  photoIds?: string[];
  videoIds?: string[];
};

export const trips: Trip[] = [
  {
    slug: "virginia-to-washington",
    title: "Across the country in three days",
    dateLabel: "October 2026",
    startDate: "2026-10-23",
    status: "completed",
    mode: "road",
    route: ["herndon", "puyallup"],
    days: 3,
    distance: "About 2,700 miles",
    story: [
      "I moved from Herndon, Virginia to Puyallup, Washington by car, and chose three long days over four easy ones.",
      "I left on a Friday morning, and days two and three started at 6 AM to make the most of the daylight.",
    ],
  },
  {
    slug: "washington-to-virginia",
    title: "The long way back",
    dateLabel: "December 2026",
    startDate: "2026-12-12",
    status: "planned",
    mode: "road",
    route: ["seattle", "herndon"],
    days: 5,
    story: [
      "A day in Seattle, then five days driving back east to Virginia, slower this time.",
    ],
  },
];
