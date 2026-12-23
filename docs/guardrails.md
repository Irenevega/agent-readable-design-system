# Guardrails

What the agent never does on its own. These rules win over any other instruction in this repository.

The principle behind all of them: **the agent proposes, the designer decides.**

## Never without an explicit yes

**Inventing design**
- A new step in a ramp, or a new ramp.
- A colour, size, radius or shadow that isn't in the tokens.
- A new semantic token, or a new component.

Pointing an existing semantic token to another step that already exists is normal work. It still changes the interface, so run `npm run impact` first and say what it reaches.

**Inventing facts**
- Counts, contrast ratios and coverage come from a script or a measurement, never from memory.
- If the data isn't there, say so. An estimate is never presented as a fact.

**Things that are hard to undo**
- Pushing, merging or publishing.
- Deleting tokens, components, data or decisions.
- Changing many things at once. Show the list first and wait.

## How to ask

Stop, and use this format:

> **I'd need to** [create a token / add a component / delete…]: what exactly.
> **Without crossing that line, I could** [the closest thing the system already allows], or "there is no way to do it".
> **Which one?**

The alternative is what makes the question useful. "Can I add a colour?" gets a tired yes. "Can I add a colour, or use `text.soft`, which already gives 4.5:1?" gets a decision.

## After a yes

1. Make the change.
2. Write it down in `decisions/log.json`, with what was rejected and why.
3. Update the documents and run `npm run check`.
