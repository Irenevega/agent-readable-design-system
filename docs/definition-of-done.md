# Definition of done

The contract for any component. Read it **before** writing code: most of these points are decided at the start and are expensive to add at the end.

Whoever builds the component doesn't approve it. The [`verify-component`](../.claude/agents/verify-component.md) reviewer checks this list, and the designer gives the final OK.

## Before writing code

State in one paragraph:
- Which entry of [`components.md`](components.md) it follows, or that it is new and already approved.
- Which variants and states it covers.
- What happens when the content is too long: it wraps, it is cut or it scrolls.

## 1. Tokens

- [ ] `npm run audit -- <files>` finds nothing. Every exception carries `ds-ignore` and its reason.
- [ ] Each token does the job its description gives it. The right colour from the wrong token is a mistake.

## 2. States

- [ ] Every state in the catalogue exists: hover, pressed, focus, disabled, loading, error, empty.
- [ ] Loading always ends, also when the request fails.

## 3. Difficult content

- [ ] Three lines of text where one was expected.
- [ ] A 40-character word with no spaces.
- [ ] Nothing at all: no optional slot, empty list, missing data.
- [ ] Many items.

## 4. Sizes

- [ ] 375px, 768px and 1280px.
- [ ] 320px wide without horizontal scrolling (WCAG 1.4.10).
- [ ] Browser zoom at 200%, with nothing cut off (WCAG 1.4.4).

## 5. Accessibility

- [ ] The rules in the Accessibility section of [`design.md`](design.md).
- [ ] The whole task can be done with the keyboard, and focus never gets lost.
- [ ] Contrast is measured on the rendered page, not assumed from the token.
- [ ] "Reduce motion" is respected.

## 6. Documents

- [ ] The catalogue describes what was actually built.
- [ ] New decisions are in `decisions/log.json`.
- [ ] `npm run check` passes.
