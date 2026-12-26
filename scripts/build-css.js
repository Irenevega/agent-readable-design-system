// Writes components/tokens.css from tokens/tokens.json, so the components and
// the agents read the same values. Never edit that file by hand.
//
//   npm run css:write     writes it
//   npm run css           fails if it doesn't match the tokens

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { loadTokens, resolve, root } from "./lib/tokens.js";

export function buildCss(tokens) {
  const lines = [...tokens.values()]
    .filter((token) => token.cssVar && typeof token.value !== "object")
    .map((token) => `  ${token.cssVar}: ${resolve(tokens, token.path)};`);
  return `/* Written by npm run css:write from tokens/tokens.json. Don't edit it. */\n:root {\n${lines.join("\n")}\n}\n`;
}

if (process.argv[1]?.endsWith("build-css.js")) {
  const file = new URL("components/tokens.css", root);
  const css = buildCss(loadTokens());
  if (!process.argv.includes("--check")) {
    writeFileSync(file, css);
    console.log("✓ components/tokens.css written");
  } else if (existsSync(file) && readFileSync(file, "utf8") === css) {
    console.log("✓ components/tokens.css matches the tokens");
  } else {
    console.log("✗ components/tokens.css doesn't match the tokens\n    run npm run css:write");
    process.exitCode = 1;
  }
}
