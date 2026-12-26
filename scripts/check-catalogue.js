// The catalogue is what people read; the comment on each component is what an
// agent gets from Storybook. This makes sure they agree: every entry has a
// story, and the component opens with the same "Use it for…".

import { readdirSync, readFileSync } from "node:fs";
import { root } from "./lib/tokens.js";

/** Entries that aren't a piece you can render on its own. */
const WITHOUT_STORY = new Set(["Account deletion"]);

const plain = (text) => text.replace(/^\s*\/?\*+\/?/gm, " ").replace(/[*`]/g, "").replace(/\s+/g, " ").trim();

export function checkCatalogue(markdown, stories, readComponent) {
  const byTitle = new Map(
    stories.flatMap((source) => {
      const title = source.match(/title: '(?:Components|Foundations)\/([^']+)'/)?.[1];
      const component = source.match(/^\s*component: (\w+)/m)?.[1];
      return title && component ? [[title, component]] : [];
    }),
  );
  const problems = [];
  const names = new Set();
  for (const section of markdown.split(/^## /m).slice(1)) {
    const name = section.split("\n")[0].trim();
    names.add(name);
    if (WITHOUT_STORY.has(name)) continue;
    const use = section.match(/^\*\*Use it for\*\* .+$/m)?.[0];
    const component = byTitle.get(name);
    if (!use) problems.push(`${name}: the catalogue doesn't say what to use it for`);
    else if (!component) problems.push(`${name}: it has no story`);
    else {
      const sentence = plain(use).match(/^.+?\.(?= |$)/)[0];
      const comments = [...readComponent(component).matchAll(/\/\*\*[\s\S]*?\*\//g)].map(([c]) => plain(c));
      if (!comments.some((c) => c.includes(sentence))) problems.push(`${name}: ${component}.tsx doesn't open with "${sentence}"`);
    }
  }
  for (const title of byTitle.keys()) if (!names.has(title)) problems.push(`${title}: it has a story but isn't in the catalogue`);
  return problems;
}

if (process.argv[1]?.endsWith("check-catalogue.js")) {
  const read = (path) => readFileSync(new URL(path, root), "utf8");
  const stories = readdirSync(new URL("stories/", root)).filter((f) => f.endsWith(".stories.tsx")).map((f) => read(`stories/${f}`));
  const problems = checkCatalogue(read("docs/components.md"), stories, (name) => read(`components/${name}.tsx`));
  for (const problem of problems) console.log(`✗ ${problem}`);
  if (problems.length) process.exitCode = 1;
  else console.log(`✓ ${stories.length} stories agree with the catalogue`);
}
