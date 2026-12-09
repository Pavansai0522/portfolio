/**
 * Pulls the latest public uploads from a YouTube channel into
 * src/content/generated/youtube.json. Runs before every build.
 * Without YOUTUBE_API_KEY and YOUTUBE_CHANNEL_ID it leaves the file as is,
 * so builds never fail because of a missing key.
 */
import { writeFileSync, existsSync } from "node:fs";

const OUT = "src/content/generated/youtube.json";
const key = process.env.YOUTUBE_API_KEY;
const channel = process.env.YOUTUBE_CHANNEL_ID;
const max = Number(process.env.YOUTUBE_MAX_RESULTS || 9);

if (!existsSync(OUT)) writeFileSync(OUT, "[]\n");

if (!key || !channel) {
  console.log("[youtube] YOUTUBE_API_KEY or YOUTUBE_CHANNEL_ID not set. Skipping sync.");
  process.exit(0);
}

// The uploads playlist id is the channel id with "UC" swapped for "UU".
const uploads = channel.replace(/^UC/, "UU");
const url = new URL("https://www.googleapis.com/youtube/v3/playlistItems");
url.search = new URLSearchParams({ part: "snippet", playlistId: uploads, maxResults: String(max), key }).toString();

try {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  const data = await res.json();
  const videos = (data.items ?? [])
    .map((i) => i.snippet)
    .filter((s) => s?.resourceId?.videoId && s.title !== "Private video" && s.title !== "Deleted video")
    .map((s) => ({
      id: s.resourceId.videoId,
      title: s.title,
      publishedAt: s.publishedAt,
      description: (s.description || "").split("\n")[0].slice(0, 200),
    }));
  writeFileSync(OUT, JSON.stringify(videos, null, 2) + "\n");
  console.log(`[youtube] Synced ${videos.length} videos.`);
} catch (err) {
  // Keep the last good file so a temporary API error doesn't empty the section.
  console.warn("[youtube] Sync failed, keeping existing data:", err.message);
}
