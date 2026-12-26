// Reads tokens/tokens.json and answers the questions every script asks:
// which tokens exist, what each one resolves to and how two of them contrast.

import { readFileSync } from "node:fs";
import { flatten } from "./flatten.js";

export { flatten, refs, resolve } from "./flatten.js";

export const root = new URL("../../", import.meta.url);
export function loadTokens(json = JSON.parse(readFileSync(new URL("tokens/tokens.json", root), "utf8"))) {
  return new Map(flatten(json).map((token) => [token.path, token]));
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
