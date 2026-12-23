// Checks the decision log and writes the "Tried and dropped" table of docs/design.md
// from it, so the same list never lives in two places.
//
//   npm run decisions          check; exits with 1 if something is off
//   npm run decisions:write    update the table

import { readFileSync, writeFileSync } from "node:fs";
import { loadTokens, root } from "./lib/tokens.js";

const DOC = new URL("docs/design.md", root);
const BLOCK = /(<!-- decisions:start[^>]*-->\n)[\s\S]*?(<!-- decisions:end -->)/;
const REQUIRED = ["id", "date", "title", "context", "decision", "reason", "status"];

export function checkLog(log, tokens) {
  const problems = [];
  const byId = new Map(log.map((d) => [d.id, d]));
  if (byId.size !== log.length) problems.push("two decisions share the same id");
  log.forEach((d, i) => {
    const missing = REQUIRED.filter((field) => !d[field]);
    if (missing.length) problems.push(`${d.id} is missing: ${missing.join(", ")}`);
    if (i && d.date < log[i - 1].date) problems.push(`${d.id} is older than the one before it`);
    if (!["active", "superseded"].includes(d.status)) problems.push(`${d.id} has an unknown status: ${d.status}`);
    if (d.status === "superseded" && byId.get(d.supersededBy)?.supersedes !== d.id) {
      problems.push(`${d.id} is superseded, but the decision that replaces it doesn't say so`);
    }
    if (d.supersedes && byId.get(d.supersedes)?.supersededBy !== d.id) {
      problems.push(`${d.id} replaces ${d.supersedes}, but ${d.supersedes} doesn't say so`);
    }
    for (const path of d.tokens ?? []) {
      if (!tokens.has(path)) problems.push(`${d.id} mentions ${path}, which doesn't exist`);
    }
  });
  return problems;
}

export const table = (log) =>
  [
    "| Idea | Why it was dropped | Decision |",
    "|---|---|---|",
    ...log.flatMap((d) => (d.rejected ?? []).map((r) => `| ${r.idea} | ${r.why} | ${d.id} |`)),
    "",
  ].join("\n");

if (import.meta.main ?? process.argv[1]?.endsWith("decisions.js")) {
  const log = JSON.parse(readFileSync(new URL("decisions/log.json", root), "utf8"));
  const doc = readFileSync(DOC, "utf8");
  const updated = doc.replace(BLOCK, (_, start, end) => start + table(log) + end);
  const problems = checkLog(log, loadTokens());

  if (!BLOCK.test(doc)) problems.push("docs/design.md has lost the marks around its decisions table");
  else if (process.argv.includes("--write")) writeFileSync(DOC, updated);
  else if (updated !== doc) problems.push("the table in docs/design.md is out of date: npm run decisions:write");

  problems.forEach((p) => console.log(`✗ ${p}`));
  if (problems.length) process.exitCode = 1;
  else console.log(`✓ ${log.length} decisions`);
}
