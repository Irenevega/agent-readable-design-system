import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createAudit } from "./audit-code.js";
import { checkTokens } from "./check-tokens.js";
import { checkLog } from "./decisions.js";
import { checkCatalogue } from "./check-catalogue.js";
import { rulesFor } from "./check-drift.js";
import { contrast, loadTokens, over, root } from "./lib/tokens.js";
import { impact } from "./token-impact.js";

const tokens = loadTokens();
const audit = createAudit(tokens);
const example = (name) => readFileSync(new URL(`examples/${name}`, root), "utf8");
const changed = (path, change) => new Map(tokens).set(path, { ...tokens.get(path), ...change });

test("the audit catches every loose value in the first example", () => {
  assert.deepEqual(
    audit(example("form-error.before.tsx")).map((f) => f.value).sort(),
    ["#fe4d45", "10px", "13.5px", "6px", "bg-gray-800"],
  );
});

test("the audit accepts the corrected example", () => {
  assert.deepEqual(audit(example("form-error.after.tsx")), []);
});

test("the audit reads CSS and leaves variable definitions alone", () => {
  assert.deepEqual(audit("a {\n  --error: #fe887c;\n  color: var(--error);\n  padding: 0 16px;\n}"), []);
  assert.equal(audit("a { color: var(--gold-200); }")[0].message, "step of a ramp");
  assert.equal(audit("a { padding: 8px 13px; }")[0].value, "13px");
});

test("an exception only counts with a reason", () => {
  assert.equal(audit("/* ds-ignore: colour of the flag */\na { color: #ff0000; }").length, 0);
  assert.match(audit("/* ds-ignore */\na { color: #ff0000; }")[0].message, /without a reason/);
});

test("the token check catches a broken reference, a loose colour and low contrast", () => {
  const error = "semantic.feedback.error";
  assert.match(checkTokens(changed(error, { value: "{color.red.999}" })).problems[0], /doesn't exist/);
  assert.match(checkTokens(changed(error, { value: "#fe887c" })).problems[0], /loose colour/);
  assert.ok(checkTokens(changed(error, { value: "{color.red.325}" })).problems.some((p) => p.includes("4.05:1")));
});

test("a see-through colour is measured on top of what is behind it", () => {
  const line = "color-mix(in srgb, #ffffff 50%, transparent)";
  assert.equal(over(line, "#000000"), "#808080");
  assert.equal(contrast(line, "#000000"), contrast("#808080", "#000000"));
});

test("impact follows references through the semantic layer", () => {
  assert.equal(impact(tokens, "color.ash.150").get("semantic.button.secondary.text"), "semantic.text.default");
});

test("the log catches a replacement that only one side knows about", () => {
  const base = { date: "2026-01-01", title: "t", context: "c", decision: "d", reason: "r" };
  const log = [
    { ...base, id: "D-001", status: "superseded", supersededBy: "D-002" },
    { ...base, id: "D-002", status: "active" },
  ];
  assert.equal(checkLog(log, tokens).length, 1);
});

test("the drift check only reads the rules of its component", () => {
  const css = "/* .btn- */ .btn-a { color: red; } .other { color: blue; } @media (hover: hover) { .btn-a:hover { color: green; } .x { top: 0; } }";
  assert.deepEqual(rulesFor(css, /\.btn-/), [".btn-a { color: red; }", ".btn-a:hover { color: green; }"]);
});

test("the catalogue and the components have to say the same", () => {
  const story = "title: 'Components/Badge',\n  component: Badge,";
  const entry = "## Badge\n\n**Use it for** a number. Two digits.\n";
  assert.deepEqual(checkCatalogue(entry, [story], () => "/**\n * Use it for a number.\n */"), []);
  assert.match(checkCatalogue(entry, [story], () => "/** Use it for a word. */")[0], /doesn't open with/);
  assert.match(checkCatalogue(entry, [], () => "")[0], /no story/);
  assert.match(checkCatalogue("", [story], () => "")[0], /isn't in the catalogue/);
});
