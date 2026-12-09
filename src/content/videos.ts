import synced from "./generated/youtube.json";

/**
 * YouTube videos.
 *
 * Two ways to fill this:
 *   - Hand-pick: add entries to `featured` with the id from the video URL
 *     (youtube.com/watch?v=<id>).
 *   - Automatic: set YOUTUBE_API_KEY and YOUTUBE_CHANNEL_ID; `npm run sync:youtube`
 *     runs before every build and writes the latest uploads to generated/youtube.json.
 *
 * Hand-picked videos are shown first. The section stays hidden while both are empty.
 */
export type Video = { id: string; title: string; publishedAt?: string; description?: string };

export const featured: Video[] = [
  // { id: "dQw4w9WgXcQ", title: "Driving the Columbia River Gorge" },
];

export const videos = (): Video[] => {
  const seen = new Set<string>();
  return [...featured, ...(synced as Video[])].filter((v) => {
    if (seen.has(v.id)) return false;
    seen.add(v.id);
    return true;
  });
};
