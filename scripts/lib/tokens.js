// Reads tokens/tokens.json and answers the questions every script asks:
// which tokens exist, what each one resolves to and how two of them contrast.

import { readFileSync } from "node:fs";

export const root = new URL("../../", import.meta.url);
const REF = /\{([^}]+)\}/g;

export function flatten(node, path = "") {
  if ("$value" in node) {
    return [{
      path,
      value: node.$value,
      description: node.$description,
      cssVar: node.$extensions?.theplanner?.cssVar,
    }];
  }
  return Object.entries(node).flatMap(([key, child]) =>
    !key.startsWith("$") && child && typeof child === "object"
      ? flatten(child, path ? `${path}.${key}` : key)
      : [],
  );
}

export function loadTokens(json = JSON.parse(readFileSync(new URL("tokens/tokens.json", root), "utf8"))) {
  return new Map(flatten(json).map((token) => [token.path, token]));
}

/** Tokens a value points to directly: "{color.red.250}" gives ["color.red.250"]. */
export const refs = (value) => [...JSON.stringify(value).matchAll(REF)].map((m) => m[1]);

/** Follows references down to the raw value. Throws if one is broken or circular. */
export function resolve(tokens, path, trail = []) {
  if (trail.includes(path)) throw new Error(`Circular reference: ${[...trail, path].join(" → ")}`);
  const token = tokens.get(path);
  if (!token) throw new Error(`${trail.at(-1) ?? "?"} points to {${path}}, which doesn't exist`);
  const follow = (value) => value.replace(REF, (_, ref) => resolve(tokens, ref, [...trail, path]));
  if (typeof token.value === "string") return follow(token.value);
  if (token.value && typeof token.value === "object") {
    return Object.fromEntries(
      Object.entries(token.value).map(([k, v]) => [k, typeof v === "string" ? follow(v) : v]),
    );
  }
  return token.value;
}

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** What a see-through colour looks like on top of another: color-mix(…, #x 45%, transparent) on a #rrggbb. */
export function over(colour, background) {
  const mix = colour.match(/^color-mix\(in srgb, (#[0-9a-f]{6}) ([\d.]+)%, transparent\)$/i);
  if (!mix) return colour;
  const channel = (hex, i) => parseInt(hex.slice(i, i + 2), 16);
  const alpha = mix[2] / 100;
  return `#${[1, 3, 5]
    .map((i) => Math.round(channel(mix[1], i) * alpha + channel(background, i) * (1 - alpha)))
    .map((c) => c.toString(16).padStart(2, "0"))
    .join("")}`;
}

/** WCAG contrast ratio between a colour and the #rrggbb behind it. */
export function contrast(a, b) {
  a = over(a, b);
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}
