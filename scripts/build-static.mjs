/**
 * Builds a fully static copy of the site into ./out for previews or static hosts.
 * The contact API route is left out (static hosts can't run it); the form falls
 * back to opening the visitor's email app.
 *
 *   node scripts/build-static.mjs            static export into ./out
 *   node scripts/build-static.mjs --preview  same, rewritten to work from any sub-path
 *
 * Works on Windows, macOS and Linux.
 */
import { cpSync, rmSync, existsSync, lstatSync, symlinkSync, unlinkSync, readdirSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve, join } from "node:path";

const preview = process.argv.includes("--preview");
const dir = ".static-build";
const link = `${dir}/node_modules`;
// The lockfile stays behind too: a second one inside the project confuses Next's workspace-root detection.
const excluded = /(^|\/)(node_modules|\.next|out|\.static-build|\.git|test-results|playwright-report|package-lock\.json)(\/|$)/;

/** Removes the build copy. The node_modules link goes first so nothing follows it into the real folder. */
const clean = () => {
  try {
    if (lstatSync(link).isSymbolicLink()) unlinkSync(link);
  } catch {
    // no link to remove
  }
  rmSync(dir, { recursive: true, force: true });
};

const run = (args, env = {}) =>
  execFileSync(process.execPath, args, { cwd: dir, stdio: "inherit", env: { ...process.env, ...env } });

clean();
try {
  mkdirSync(dir);
  // Entry by entry: newer Node refuses to copy a folder into its own subfolder.
  const filter = (src) => {
    const p = src.replace(/\\/g, "/");
    return !excluded.test(p) && !p.includes("src/app/api");
  };
  for (const entry of readdirSync(".")) {
    if (filter(entry)) cpSync(entry, join(dir, entry), { recursive: true, filter });
  }
  // A junction on Windows needs no admin rights or developer mode; it must point at an absolute path.
  symlinkSync(resolve("node_modules"), link, process.platform === "win32" ? "junction" : "dir");

  // Webpack, not Turbopack (the Next 16 default): make-relative.mjs rewrites webpack's asset
  // layout, while Turbopack writes absolute /_next/ chunk paths into the RSC payload.
  run([resolve("node_modules/next/dist/bin/next"), "build", "--webpack"], {
    STATIC_EXPORT: "1",
    ...(preview ? { NEXT_PUBLIC_STATIC_PREVIEW: "1" } : {}),
  });

  rmSync("out", { recursive: true, force: true });
  cpSync(`${dir}/out`, "out", { recursive: true });
} finally {
  clean();
}

if (!existsSync("out/index.html")) {
  console.error("Static build failed");
  process.exit(1);
}

if (preview) {
  execFileSync(process.execPath, ["scripts/make-relative.mjs"], { stdio: "inherit", env: { ...process.env, ASSET_DIR: "assets" } });
}
console.log(`Static site written to ./out${preview ? " (sub-path preview)" : ""}`);
