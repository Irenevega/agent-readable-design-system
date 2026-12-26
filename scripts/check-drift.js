// These components are a second copy of the ones in the app, and a second copy
// goes stale. This says which ones changed in the app since they were last
// brought over. The app is private, so it only runs where both are on disk.
//
//   npm run drift -- ../the-planner            fails if something changed
//   npm run drift -- ../the-planner --write    after reviewing: remembers this version

import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { root } from "./lib/tokens.js";

/** The rules of a stylesheet whose selector matches, wherever they are nested. */
export function rulesFor(css, pattern) {
  const source = css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ");
  const found = [];
  let start = 0;
  for (let i = 0; i < source.length; i++) {
    if (source[i] === ";" || source[i] === "}") start = i + 1;
    if (source[i] !== "{") continue;
    const selector = source.slice(start, i).trim();
    if (selector.startsWith("@")) {
      start = i + 1;
      continue;
    }
    const end = source.indexOf("}", i);
    if (pattern.test(selector)) found.push(source.slice(start, end + 1).trim());
    i = end;
    start = end + 1;
  }
  return found;
}

const SHEETS = ["app/src/index.css", "app/src/identity-mineral.css"];

export function fingerprint(app, { files, css }) {
  const parts = files.map((file) => readFileSync(join(app, file), "utf8"));
  if (css) for (const sheet of SHEETS) parts.push(...rulesFor(readFileSync(join(app, sheet), "utf8"), new RegExp(css)));
  if (!parts.length) throw new Error("nothing in the app matches: fix components/sources.json");
  return createHash("sha256").update(parts.join("\n")).digest("hex").slice(0, 16);
}

if (process.argv[1]?.endsWith("check-drift.js")) {
  const app = process.argv.slice(2).find((arg) => !arg.startsWith("--"));
  if (!app || !existsSync(join(app, SHEETS[0]))) {
    console.log("Say where the app is: npm run drift -- ../the-planner");
    process.exitCode = 1;
  } else {
    const file = new URL("components/sources.json", root);
    const sources = JSON.parse(readFileSync(file, "utf8"));
    const write = process.argv.includes("--write");
    if (readFileSync(join(app, "design/tokens.json"), "utf8") !== readFileSync(new URL("tokens/tokens.json", root), "utf8")) {
      console.log("✗ tokens/tokens.json  not the same as in the app\n    copy it and run npm run css:write");
      process.exitCode = 1;
    }
    for (const [name, source] of Object.entries(sources)) {
      const now = fingerprint(app, source);
      if (write) source.seen = now;
      else if (source.seen !== now) {
        console.log(`✗ ${name}  changed in the app since it was copied\n    compare them, bring the change over and run this again with --write`);
        process.exitCode = 1;
      }
    }
    if (write) writeFileSync(file, `${JSON.stringify(sources, null, 2)}\n`);
    if (!process.exitCode) console.log(`✓ ${Object.keys(sources).length} components ${write ? "remembered" : "up to date with the app"}`);
  }
}
