# An agent-readable design system

The design system of The Planner, a web app for festival-goers, written so that a coding agent can follow it.

I'm a designer, not a developer. I decide how the product works and looks, and Claude Code writes the code. This repository is the part that makes that possible: the tokens, the decisions, the component catalogue, the working rules and two of the reviewers.

## Why

A design system is usually written for people. It leans on things people do without being told: asking a colleague, recognising a pattern, noticing that something looks off.

An agent does none of that. It reads what is in the repository, and where the repository says nothing it fills the gap with something plausible. That is how a product ends up with a fourth button style, or a hex value that is almost the right grey.

So I stopped documenting only what things look like and started writing down three more things:

- **What each value is for.** `#39404f` tells an agent nothing. "Disabled controls only, never content" tells it when to stop.
- **Why the decision was made.** An agent that knows blue is reserved for links, and that making everything blue was tried and flattened the hierarchy, will not suggest it again.
- **What to do when there is no answer.** Stop and ask. Don't invent a step that isn't on the ramp.

## What's here

| File | What it holds |
|---|---|
| [`tokens/tokens.json`](tokens/tokens.json) | Raw colour ramps, and a semantic layer where every token says what it is for |
| [`docs/design.md`](docs/design.md) | Design decisions, each with its reason |
| [`docs/components.md`](docs/components.md) | Component catalogue: when to use each one, states, content and accessibility |
| [`CLAUDE.md`](CLAUDE.md) | Example instructions: who decides what, and what the agent must not do |
| [`.claude/agents/accessibility.md`](.claude/agents/accessibility.md) | Reviewer that checks WCAG 2.2 AA, by keyboard and by measurement |
| [`.claude/agents/design-consistency.md`](.claude/agents/design-consistency.md) | Reviewer that looks for loose values and duplicated components |

## How the pieces work together

1. The agent reads `CLAUDE.md`, which sends it to the design documents before it touches the interface.
2. It builds with semantic tokens and components from the catalogue. If something is missing, it asks.
3. The reviewers read the change. They start from zero and haven't seen how the code was written, so they judge the result and not the intention.
4. I review the preview and decide. Nothing reaches production without my OK.
5. If a decision was made along the way, it goes into the documents. The next session starts from there.

## What I learned

**A second copy of the truth goes stale.** The app's primary button changed from coral to lilac in September 2026. The JSON file meant for agents still said coral in December. Nobody noticed, because the app looked right. Now a test in the app compares the tokens with the CSS and fails if they disagree.

**More reviewers isn't better.** I once ran nine on a single change. They used about 750,000 tokens and ended the session. With two per change, around 60,000 tokens, they still find real problems. Now each change gets the two to four that fit it.

**Reasons last longer than rules.** "Hover gets lighter" looks like a matter of taste until you add that the label is black, and that the darker hover dropped contrast below 3:1. With the reason next to it, the rule also covers cases nobody wrote down.

## What isn't here

The app's code is private. The component names in the catalogue are the real ones, but the files they describe are not in this repository.

## Using it for your own project

Keep the structure and replace the content. If you only do one thing, add a `$description` to each semantic token saying when to use it and when not to.
