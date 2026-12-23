// Finds values in the code that don't come from the design system, and says
// which token to use instead. Exits with 1 if there are any.
//
//   npm run audit -- path/to/src            files or folders: .css .js .jsx .ts .tsx
//
// A deliberate exception needs a reason, on the same line or the one above:
//   /* ds-ignore: the poster keeps its original colours */

import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join } from "node:path";
import { loadTokens, resolve } from "./lib/tokens.js";

const EXTENSIONS = new Set([".css", ".js", ".jsx", ".ts", ".tsx"]);
const PALETTE = "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const RAW_COLOUR = /(?<![\w&#])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])|\b(?:rgba?|hsla?|oklch)\([^)]*\)/gi;
const FRAMEWORK_COLOUR = new RegExp(`(?<![\\w-])(?:bg|text|border|ring|outline|fill|stroke|divide|from|via|to|decoration|placeholder)-(?:(?:${PALETTE})-\\d{2,3}|white|black)(?![\\w-])`, "g");
const IGNORE = /ds-ignore(?::\s*([^*]*))?/;

const px = (value) => parseFloat(value) * (value.endsWith("rem") ? 16 : 1);

export function createAudit(tokens) {
  const values = (prefix, pick = (v) => v) =>
    new Set([...tokens.keys()].filter((p) => p.startsWith(prefix)).map((p) => px(pick(resolve(tokens, p)))));
  const sizes = values("size.");
  const radii = values("radius.").add(0);
  const fonts = values("text-style", (v) => v.fontSize);
  const ramps = [...new Set([...tokens.keys()].filter((p) => p.startsWith("color.")).map((p) => p.split(".")[1]))];
  const rampVar = new RegExp(`var\\(--(?:${ramps.join("|")})-\\d+\\)`, "g");

  const byColour = new Map();
  for (const { path } of tokens.values()) {
    if (!path.startsWith("semantic.")) continue;
    const colour = String(resolve(tokens, path)).toLowerCase();
    byColour.set(colour, [...(byColour.get(colour) ?? []), path.replace("semantic.", "")]);
  }
  const suggest = (colour) => {
    const short = colour.toLowerCase().match(/^#(.)(.)(.)$/);
    const same = byColour.get(short ? `#${short.slice(1).map((c) => c + c).join("")}` : colour.toLowerCase());
    return same ? `same value as ${same.slice(0, 3).join(", ")}: choose by its $description` : "no semantic token has this value: stop and ask";
  };

  const SCALES = [
    { name: "font size", scale: fonts, css: /(?<![\w-])font-size:\s*([\d.]+(?:px|rem))/g, utility: /(?<![\w-])text-\[([\d.]+(?:px|rem))\]/g },
    { name: "radius", scale: radii, css: /(?<![\w-])border-radius:\s*([\d.]+(?:px|rem))/g, utility: /(?<![\w-])rounded(?:-\w+)?-\[([\d.]+(?:px|rem))\]/g },
    { name: "spacing", scale: sizes, css: /(?<![\w-])(?:padding|margin|gap)(?:-\w+)*:\s*([^;}]+)/g, utility: /(?<![\w-])(?:p|m|gap|space)[xytrbl]?(?:-[xy])?-\[([\d.]+(?:px|rem))\]/g },
  ];

  return function audit(source) {
    const findings = [];
    const lines = source.split("\n");
    // Comments don't paint anything: blank them, but keep the line numbers.
    const code = source
      .replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "))
      .replace(/(^|\s)\/\/.*$/gm, "$1")
      .split("\n");

    code.forEach((line, i) => {
      const add = (value, message, fix) => findings.push({ line: i + 1, value, message, fix });
      for (const [value] of line.matchAll(FRAMEWORK_COLOUR)) add(value, "colour from the framework", "use a semantic token");
      // A line that defines a CSS variable is where raw values are meant to live.
      if (!/^\s*--[\w-]+:/.test(line)) {
        for (const [value] of line.matchAll(RAW_COLOUR)) add(value, "loose colour", suggest(value));
        for (const [value] of line.matchAll(rampVar)) add(value, "step of a ramp", "use the semantic token that points to it");
      }
      for (const { name, scale, css, utility } of SCALES) {
        for (const [, group] of [...line.matchAll(css), ...line.matchAll(utility)]) {
          for (const [value] of group.matchAll(/(?<![\w.-])[\d.]+(?:px|rem)\b/g)) {
            if (scale.has(px(value))) continue;
            const nearest = [...scale].sort((a, b) => Math.abs(a - px(value)) - Math.abs(b - px(value)))[0];
            add(value, `${name} outside the scale`, `the nearest step is ${nearest}px: if it doesn't fit, stop and ask`);
          }
        }
      }
    });

    return findings.flatMap((finding) => {
      const mark = [lines[finding.line - 1], lines[finding.line - 2] ?? ""].map((l) => l.match(IGNORE)).find(Boolean);
      if (!mark) return [finding];
      return mark[1]?.trim() ? [] : [{ ...finding, message: `${finding.message}, ignored without a reason`, fix: "write why: ds-ignore: <reason>" }];
    });
  };
}

const walk = (path) =>
  statSync(path).isDirectory()
    ? readdirSync(path).filter((f) => f !== "node_modules" && !f.startsWith(".")).flatMap((f) => walk(join(path, f)))
    : [path];

if (import.meta.main ?? process.argv[1]?.endsWith("audit-code.js")) {
  const targets = process.argv.slice(2);
  if (!targets.length) {
    console.log("Say what to audit: npm run audit -- path/to/src");
    process.exitCode = 1;
  } else {
    const audit = createAudit(loadTokens());
    const files = targets.flatMap(walk).filter((f) => EXTENSIONS.has(extname(f)));
    let total = 0;
    for (const file of files) {
      for (const f of audit(readFileSync(file, "utf8"))) {
        total += 1;
        console.log(`✗ ${file}:${f.line}  ${f.value}  ${f.message}\n    ${f.fix}`);
      }
    }
    console.log(total ? `\n${total} ${total === 1 ? "value" : "values"} outside the system` : `✓ ${files.length} files, nothing outside the system`);
    if (total || !files.length) process.exitCode = 1;
  }
}
