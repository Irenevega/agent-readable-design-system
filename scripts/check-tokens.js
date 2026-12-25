// Checks that tokens.json keeps its promises. Exits with 1 if it doesn't.
//
//   npm run tokens
//
// 1. Every reference leads somewhere.
// 2. Every semantic token says what it is for.
// 3. No semantic token carries a loose colour, except the ones listed here.
// 4. The pairs that appear together in the interface have enough contrast.

import { contrast, loadTokens, refs, resolve } from "./lib/tokens.js";

const LOOSE_COLOURS_ALLOWED = {
  "semantic.scrim.default": "black with transparency",
  "semantic.scrim.strong": "black with transparency",
};

const surfaces = ["page", "flat", "raised", "hover"].map((s) => `surface.${s}`);
const categories = ["sacred", "worth-it", "maybe", "nope"];

// [foreground, backgrounds, minimum]. Text needs 4.5:1; icons and control borders, 3:1.
const PAIRS = [
  ["text.default", surfaces, 4.5],
  ["text.soft", surfaces, 4.5],
  ["link.default", surfaces, 4.5],
  ["feedback.error", surfaces, 4.5],
  ["feedback.success", surfaces, 4.5],
  ["button.primary.text", ["button.primary.background", "button.primary.background-hover", "button.primary.background-active"], 4.5],
  ["input.text", ["input.background", "input.background-pressed", "input.background-focus"], 4.5],
  ["input.placeholder", ["input.background", "input.background-pressed", "input.background-focus"], 4.5],
  ...categories.map((c) => [`category.${c}.text`, [`category.${c}.background`, `category.${c}.background-hover`], 4.5]),
  ["text.on-bright", ["tag.positive", "tag.neutral"], 4.5],
  ["tag.negative-text", ["tag.negative"], 4.5],
  ["banner.text", ["banner.background"], 4.5],
  ["border.default", surfaces, 3],
  ["feedback.info", surfaces, 3],
  ["accent.default", surfaces, 3],
  ["focus.ring", surfaces, 3],
  ["input.border-error", ["input.background"], 3],
  ["input.border-success", ["input.background"], 3],
];

export function checkTokens(tokens) {
  const problems = [];
  for (const token of tokens.values()) {
    try {
      resolve(tokens, token.path);
    } catch (error) {
      problems.push(error.message);
    }
    if (!token.path.startsWith("semantic.")) continue;
    if (!token.description) problems.push(`${token.path} doesn't say what it is for: add a $description`);
    if (!refs(token.value).length && !(token.path in LOOSE_COLOURS_ALLOWED)) {
      problems.push(`${token.path} holds a loose colour (${token.value}): point it to a step of a ramp`);
    }
  }
  if (problems.length) return { problems, pairs: 0 };

  let pairs = 0;
  for (const [text, backgrounds, minimum] of PAIRS) {
    for (const background of backgrounds) {
      pairs += 1;
      const ratio = contrast(resolve(tokens, `semantic.${text}`), resolve(tokens, `semantic.${background}`));
      if (ratio < minimum) problems.push(`${text} on ${background} gives ${ratio.toFixed(2)}:1 and needs ${minimum}:1`);
    }
  }
  return { problems, pairs };
}

if (import.meta.main ?? process.argv[1]?.endsWith("check-tokens.js")) {
  const tokens = loadTokens();
  const { problems, pairs } = checkTokens(tokens);
  problems.forEach((p) => console.log(`✗ ${p}`));
  if (problems.length) process.exitCode = 1;
  else console.log(`✓ ${tokens.size} tokens and ${pairs} contrast pairs`);
}
