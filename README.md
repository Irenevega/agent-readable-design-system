# An agent-readable design system

The design system of The Planner, a web app for festival-goers, written so that a coding agent can follow it.

**[See the components](https://irenevega.github.io/agent-readable-design-system/)**

I'm a designer, not a developer. I decide how the product works and looks, and Claude Code writes the code. This repository is the part that makes that possible: the tokens, the decisions, the component catalogue, the working rules, some of the reviewers and the scripts that check it all.

## Why

A design system is usually written for people. It leans on things people do without being told: asking a colleague, recognising a pattern, noticing that something looks off.

An agent does none of that. It reads what is in the repository, and where the repository says nothing it fills the gap with something plausible. That is how a product ends up with a fourth button style, or a hex value that is almost the right grey.

So I stopped documenting only what things look like and started writing down three more things:

- **What each value is for.** `#66625d` tells an agent nothing. "Disabled controls only, never content" tells it when to stop.
- **Why the decision was made.** An agent that knows red is only for marks, and that it stops marking when it is everywhere, will not paint a paragraph with it.
- **What to do when there is no answer.** Stop and ask. Don't invent a step that isn't on the ramp.

## What's here

| File | What it holds |
|---|---|
| [`tokens/tokens.json`](tokens/tokens.json) | Raw colour ramps, and a semantic layer where every token says what it is for |
| [`docs/design.md`](docs/design.md) | Design decisions, each with its reason |
| [`decisions/log.json`](decisions/log.json) | The same decisions over time: date, context, what was rejected and what replaced what |
| [`docs/components.md`](docs/components.md) | Component catalogue: when to use each one, states, content and accessibility |
| [`components/`](components) and [`stories/`](stories) | Those components, working, in Storybook, with every state |
| [`docs/guardrails.md`](docs/guardrails.md) | What the agent never does without asking, and how it has to ask |
| [`docs/definition-of-done.md`](docs/definition-of-done.md) | What has to be true before a component counts as done |
| [`CLAUDE.md`](CLAUDE.md) | Example instructions: who decides what, and what the agent must not do |
| [`.claude/agents/accessibility.md`](.claude/agents/accessibility.md) | Reviewer that checks WCAG 2.2 AA, by keyboard and by measurement |
| [`.claude/agents/design-consistency.md`](.claude/agents/design-consistency.md) | Reviewer that looks for loose values and duplicated components |
| [`.claude/agents/verify-component.md`](.claude/agents/verify-component.md) | Independent check of a finished component, by rendering and measuring it |
| [`scripts/`](scripts) | The checks that don't need judgement, so nobody has to remember them |

## How the pieces work together

1. The agent reads `CLAUDE.md`, which sends it to the design documents before it touches the interface.
2. It builds with semantic tokens and components from the catalogue. If something is missing, it asks.
3. The scripts catch what can be measured: a loose value, a broken reference, a pair without enough contrast.
4. The reviewers read the change. They start from zero and haven't seen how the code was written, so they judge the result and not the intention.
5. I review the preview and decide. Nothing reaches production without my OK.
6. If a decision was made along the way, it goes into the documents. The next session starts from there.

## Try it

You need Node 22 or later. These checks need nothing else installed.

```bash
npm run check
npm run impact -- color.coral.325
npm run audit -- examples/form-error.before.tsx
```

The first one checks the tokens, their contrast and the decision log. The second says what changes if that red changes. The third fails on purpose: it reads a component written without the system and names the way out of each mistake.

```
✗ examples/form-error.before.tsx:4  #fe4d45  loose colour
    same value as input.border-error: choose by its $description
```

[`form-error.after.tsx`](examples/form-error.after.tsx) is the same component once the documents have been read.

### Work with the components

They are [published here](https://irenevega.github.io/agent-readable-design-system/). To run them on your machine:

```bash
npm install
npm run storybook
npm run test:stories
```

Every component in the catalogue, with its states and what each one is for. The bands and posters are invented. Each story is also a test: it has to render, play its steps and pass the accessibility rules in a real browser. The tests use the Chrome you already have.

An agent can use it too. While Storybook is running, its MCP server at `http://localhost:6006/mcp` hands over each component with its rules, props, states and examples, and runs the tests. Those rules sit next to the code, so `npm run check` makes sure they open with the same words as the catalogue.

Every change runs all of this on GitHub, and the published version only updates if everything passes.

## What I learned

**A second copy of the truth goes stale.** The app's primary button changed from coral to lilac in September 2026. The JSON file meant for agents still said coral in December. Nobody noticed, because the app looked right. So I added a test that compares the tokens with the CSS and fails if they disagree.

**An exception outlives the trial it was made for.** The day after writing that test I started a new identity. While it was on trial it redefined 66 tokens in its own file, so the test skipped that file. The trial went to production, the test stayed green and the JSON was out of date again. Now it reads every file and has no exceptions ([D-024](decisions/log.json)).

**More reviewers isn't better.** I once ran nine on a single change. They used about 750,000 tokens and ended the session. With two per change, around 60,000 tokens, they still find real problems. Now each change gets the two to four that fit it.

**Reasons last longer than rules.** "Hover gets lighter" looks like a matter of taste until you add that the label is black, and that the darker hover dropped contrast below 3:1. With the reason next to it, the rule also covers cases nobody wrote down.

## Where it comes from

The tokens, the decisions and the catalogue are The Planner's. The guardrails, the definition of done, the component check and the scripts started in another design system of mine, and I adapted them to this one.

## What isn't here

The app's code is private. Its components have been rewritten here, with the same tokens, states and behaviour, but not its screens, its data or the live images of its headers, which are drawn with WebGL.

They are a second copy, and I already know what happens to second copies. `npm run drift` compares them with the app and names the ones that have changed since. It only runs on my machine, where both are.

## Using it for your own project

Keep the structure and replace the content. If you only do one thing, add a `$description` to each semantic token saying when to use it and when not to.
