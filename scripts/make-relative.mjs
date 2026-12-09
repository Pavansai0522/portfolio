/**
 * Rewrites a static export in ./out so it works from any sub-path
 * (used for the hosted preview). Absolute "/_next/" and internal links
 * become relative, and pages are linked as explicit index.html files.
 */
import { readFileSync, writeFileSync, readdirSync, statSync, renameSync, existsSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = "out";
// Some hosts reserve names starting with "_", so assets can move to another folder name.
const ASSETS = process.env.ASSET_DIR || "_next";
if (ASSETS !== "_next" && existsSync(`${root}/_next`)) renameSync(`${root}/_next`, `${root}/${ASSETS}`);
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });

for (const file of walk(root)) {
  if (file.endsWith(".html")) {
    const depth = relative(root, file).split(sep).length - 1;
    const pre = depth === 0 ? "./" : "../".repeat(depth);
    // Only touch markup. Inline <script> blocks carry the React Server Components
    // payload, whose rows are length-prefixed and must stay byte-for-byte intact.
    const parts = readFileSync(file, "utf8").split(/(<script[\s\S]*?<\/script>)/);
    const html = parts
      .map((chunk) => {
        if (chunk.startsWith("<script")) {
          // Stylesheet and icon references live in JSON rows (not length-prefixed), so they can be adjusted.
          return chunk
            .replace(/src="\/_next\//g, `src="${pre}${ASSETS}/`)
            .replace(/\\"\/_next\/static\/css\//g, `\\"${pre}${ASSETS}/static/css/`)
            .replace(/\\"\/icon\.svg/g, `\\"${pre}icon.svg`);
        }
        return chunk
          .replace(/(["'(])\/_next\//g, `$1${pre}${ASSETS}/`)
          .replace(/(["'(])\/maps\//g, `$1${pre}maps/`)
          .replace(/(["'(])\/photos\//g, `$1${pre}photos/`)
          .replace(/href="\/(work\/[a-z0-9-]+)\/?(#[\w-]+)?"/g, (_, p, h = "") => `href="${pre}${p}/index.html${h}"`)
          .replace(/href="\/(#[\w-]+)?"/g, (_, h = "") => `href="${pre}index.html${h}"`)
          .replace(/href="\/icon\.svg/g, `href="${pre}icon.svg`);
      })
      .join("");
    writeFileSync(file, html);
  } else if (file.endsWith(".css")) {
    writeFileSync(file, readFileSync(file, "utf8").replace(/url\(\/_next\/static\//g, "url(../"));
  } else if (/webpack-[\w]+\.js$/.test(file)) {
    const js = readFileSync(file, "utf8").replace(
      /\.p="\/_next\/"/,
      '.p=((document.currentScript&&document.currentScript.src)||location.href).replace(/static\\/chunks\\/[^/]*$/,"")',
    );
    writeFileSync(file, js);
  }
}
console.log("Rewrote ./out for sub-path hosting");
