// What changes if I change this token? Follows references in both layers.
//
//   npm run impact -- color.coral.325
//   npm run impact -- semantic.text.default

import { loadTokens, refs, resolve } from "./lib/tokens.js";

export function impact(tokens, target) {
  const found = new Map();
  let level = [target];
  while (level.length) {
    const next = [];
    for (const token of tokens.values()) {
      const via = refs(token.value).find((ref) => level.includes(ref));
      if (via && !found.has(token.path)) {
        found.set(token.path, via);
        next.push(token.path);
      }
    }
    level = next;
  }
  return found;
}

if (import.meta.main ?? process.argv[1]?.endsWith("token-impact.js")) {
  const tokens = loadTokens();
  const target = process.argv[2];
  if (!tokens.has(target)) {
    console.log(target ? `✗ ${target} doesn't exist` : "Say which token: npm run impact -- color.coral.325");
    process.exitCode = 1;
  } else {
    const found = impact(tokens, target);
    const value = resolve(tokens, target);
    console.log(`${target} (${typeof value === "object" ? JSON.stringify(value) : value}) reaches ${found.size} ${found.size === 1 ? "token" : "tokens"}`);
    for (const [path, via] of found) {
      console.log(`  ${path}${via === target ? "" : ` (through ${via})`}\n    ${tokens.get(path).description ?? ""}`);
    }
  }
}
