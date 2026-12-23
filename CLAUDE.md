# CLAUDE.md

Example instructions for Claude Code, adapted from the ones I use on The Planner.

## Who does what

I'm the designer. I define the product and the design, review each preview and approve what goes to production.

You build. Make the technical decisions yourself and don't ask me about implementation details.

Tell me when:
- something is ready to review, with the link and what to look at
- there is a product or design decision the documents don't answer
- a technical problem blocks the work

## Before touching the interface

Read these, in this order:
1. `docs/guardrails.md`: what you never do without asking. It wins over everything else
2. `docs/design.md`: decisions and their reasons
3. `docs/components.md`: what already exists
4. `tokens/tokens.json`: values, and what each one is for
5. `docs/definition-of-done.md`: what the result will be checked against

## Design rules

- **Use semantic tokens only.** Never a raw hex, and never a step of a ramp directly in a component.
- **If a value doesn't exist, stop and ask.** Don't pick the closest one and don't create a new one.
- **Before changing a token, run `npm run impact -- <token>`** and say what it reaches.
- **Look in the catalogue before building a component.** If one almost fits, propose extending it.
- **Don't bring back a rejected idea.** `docs/design.md` records what was tried and dropped. If you think the reason no longer holds, say so and wait.
- **Keep the documents up to date in the same change.** A new decision goes in `docs/design.md` and, with its date and what was rejected, in `decisions/log.json`; a new or changed component in `docs/components.md`; a new value in both `tokens/tokens.json` and the CSS.

## Product rules

- Dark theme only.
- Check every screen at 375px, 768px and 1280px.
- No dark patterns: no pre-ticked boxes, no misleading buttons, no extra steps.
- Never invent facts. Unverified data stays blank.

## Branches and commits

- One branch per task: `feature/`, `fix/`, `style/` or `docs/`.
- Never work on `main`. Merge only with my explicit OK.
- Small commits, in the form `type(scope): short description`.

## Before asking for review

1. The build passes, the tests pass and the console is clean. So do `npm run check` and `npm run audit -- <files>`.
2. You have opened the change in a browser and used it.
3. If you built or changed a component, `verify-component` has checked it in a fresh context.
4. The reviewers that fit the change have read it (`.claude/agents/`). Choose the ones whose subject the change touches directly, not all of them.
5. Anything they mark as blocking is fixed.
