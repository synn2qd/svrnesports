// Runs after `next build` (see the "build" script in package.json).
//
// While the site is locked to the teaser (teaser.lockdown in src/config/teaser.ts) the other pages
// are not built, but everything in /public is still copied into the export, product photos
// included. This removes every exported file the teaser does not need, so none of it is on the
// server. The host then answers any other address with 404.html, which is the teaser again.
// When the site is not locked this does nothing.
import { readFileSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const KEEP = new Set([
  ".nojekyll",
  "404",
  "404.html",
  "CNAME",
  "_next",
  "apple-icon.png",
  "favicon.ico",
  "icon.png",
  "index.html",
  "index.txt",
  "og.png",
]);

const home = readFileSync(join(OUT, "index.html"), "utf8");
if (!/<html\b[^>]*\sdata-locked\b/.test(home)) {
  console.log("postbuild: site is open, nothing removed");
  process.exit(0);
}

const removed = [];
for (const name of readdirSync(OUT)) {
  if (KEEP.has(name)) continue;
  rmSync(join(OUT, name), { recursive: true, force: true });
  removed.push(name);
}
console.log(`postbuild: site is locked to the teaser, removed: ${removed.join(", ") || "nothing"}`);
