// The part of tokens.js that doesn't touch the disk, so a browser can use it too.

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
