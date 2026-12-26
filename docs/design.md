# Design decisions

What was decided and why. The components are in [`components.md`](components.md) and the values in [`../tokens/tokens.json`](../tokens/tokens.json).

Contrast ratios are calculated from the tokens with the WCAG formula.

## Principles

- **The user knows the subject.** They have been to the festival several times and care about the difference between two subgenres. Don't explain what they already know.
- **Context over data.** A genre label isn't enough. Say why a band is worth their time.
- **Dark theme only.** There is no light mode.
- **No dark patterns.** No pre-ticked boxes, misleading buttons or extra steps.
- **Desktop, tablet and phone all matter.** Every screen has to work at 375px, 768px and 1280px.
- **No made-up facts.** Unverified data stays blank.

## Identity

The interface is **a printed technical sheet**: almost black, warm, with paper grain, hairlines, very heavy headlines, monospaced data and registration marks in one red. Everything is square. There is no glass, no shadow and no rounded corner.

- **The red marks.** It doesn't decorate and it isn't read. If it is everywhere, it stops marking.
- **One large light thing per screen:** the main action.
- **A surface is separated by a line,** not by a shadow.
- **Festival posters keep their own colours.** They belong to their illustrators, so they are never tinted or cropped into shapes.
- **Marks can say something.** The row of braille spells the title of the screen, the ruler fills up with the bands you have sorted, and the echoing figure is the countdown.
- **Symbols are checked for what they mean.** Each screen has a dark one: crosses, a moon, thorns, an eye. No runes, no black suns, no cross over a crescent. In heavy music these are easy to confuse with hate symbols.

### Images and movement

Every image is drawn by code in the same grid of dots, all the same size.

- **Nothing moves with the scroll or the pointer.** It was dizzying. The pointer only lights up the dots it passes over.
- Every screen with a live image has a **pause button on the image** (WCAG 2.2.2), and the choice applies to the whole app.
- One curve and three durations (`mineral.motion.*`): it starts fast and settles slowly.

## Colour

**Never hardcode a colour.** Components use semantic tokens. If the one you need doesn't exist, stop and ask.

The interface draws from one ramp, `ash`: a warm grey. Colour appears only where it means something: the red marks, the categories, errors and success. The group called `mineral` in the tokens is the base that the semantic layer points to.

### Surfaces

| Token | Use |
|---|---|
| `surface.page` | Behind everything |
| `surface.raised` | Plates: panels, menus, dialogs |
| `surface.hover` | Under the pointer, image placeholder |

**There is no white.** `text.default` is a warm light grey, 10.8:1 on the page. Pure white glared, and next to it every other grey looked blue.

### One red

`mineral.red` (`coral.325`) is for lines, frames, marks, the current section, the progress bar and the answer to the pointer. It is not a text colour.

It is **not the error colour** either. Errors are lighter and always come with an icon and a sentence:

| Token | Step | Use |
|---|---|---|
| `feedback.error` | `red.250` | Text and icons |
| `input.border-error` | `red.325` | Borders |

As text on `surface.hover`, `red.325` gives 4.05:1 and AA asks for 4.5:1. `red.250` gives 5.74:1. The border keeps the stronger red because borders only need 3:1.

### Disabled is not the same as secondary

`text.disabled` gives between 2.2:1 and 3.2:1, depending on the surface. It was once used for the dash that means "no data", and the dash was almost invisible. That dash is content, so it uses `text.soft`. Keep `text.disabled` for controls that are actually disabled.

### Categories

Users sort bands into four groups. The colours work like printing inks, visible at a glance in a long table.

| Label | Background | Text | Contrast |
|---|---|---|---|
| Sacred | `gold.200` | dark | 10.1:1 |
| Worth it | `sage.325` | dark | 6.1:1 |
| Maybe | `ash.375` | dark | 4.9:1 |
| Nope | `coral.450` | light | 5.4:1 |

Maybe has no colour because it isn't an answer yet. Each one also carries a symbol and its name, so nothing depends on colour alone (WCAG 1.4.1).

The same four labels work across the whole app, for past and future editions. Attendance uses the same sage and rust.

### Links

Links are told apart by their underline, not by colour.

## Buttons

There are three types and no more:

| Type | Look | Use |
|---|---|---|
| Primary | Solid light, dark label | The main action. One per view |
| Secondary | Outline, no fill | Supporting actions |
| Tertiary | No outline or fill until hover | Actions that shouldn't compete |

**The primary turns red on hover.** The label stays dark: 11.4:1 at rest, 5.2:1 on hover.

**There is one exception.** Deleting an account uses an outline and label in `feedback.error`. It is easy to find and doesn't look like the recommended option.

## Typography

| Family | Token | Use |
|---|---|---|
| Archivo | `font.family.body` | Headlines: weight 750, width 112%, capitals, tight. Reading text: regular, sentence case |
| Chivo Mono | `font.family.mono` | Data, labels, tags, navigation and buttons, in capitals |

**Anything that has to be read is set in sentence case.** That covers descriptions, alerts, errors, confirmations and everything irreversible. Legibility comes before tone.

**Headlines shrink to fit their longest word.** Archivo is very wide at this setting, and band names are not up to us: RHODODENDRON didn't fit on a phone. The size is the smallest of the scale's value and the width available divided by the letters of the longest word.

**On phones, small text goes up two steps.** Below 768px, 12px becomes 14, 14 becomes 16 and 16 becomes 18. The desktop scale looked too small on a real phone.

Both fonts are open source (SIL OFL) and served by the app itself, so no third party receives the visitor's IP address.

## Layout

- The page is fluid up to 1920px. Tables and grids use the space.
- **Screen header:** headline, symbol and marks on the left, a column of data on the right. The image goes behind everything, from edge to edge. Below 1024px the column goes underneath.
- **Below 768px,** tables become cards and navigation moves to the bottom. A table that scrolls sideways hid the one thing people came to do, which is sort bands.
- **From 768px to 1279px,** tables drop the secondary columns.
- **From 1280px,** tables show every column.
- Every corner is square.
- **Measure overlaps at 1024px, 1280px and 1366px too.** A symbol sat on top of the data exactly on laptops, and nobody saw it at 375, 768 or 1440.

## Icons

- One icon library, plus a few of our own where the library has nothing suitable.
- Decorative icons are hidden from screen readers.
- Icons inside a field are never semi-transparent. At 0.6 opacity the show-password eye measured 2.6:1; icons need 3:1.

## Voice

The interface is in English. It borrows the language of ritual for something as ordinary as making a list, and it does so with a straight face.

| Too plain | Right | Too much |
|---|---|---|
| "Add up to 5 reference bands" | "Name your totems." | "Summon your five sacred riff-lords 🤘" |
| "Log in" | "Back for the ritual." | "Welcome back, legend!" |
| "Page not found" | "Nothing here." | "Oops! This page went on tour 🎸" |

**The joke is never pointed out.** No emoji, no exclamation marks, no nudging.

**There are places with no jokes at all:** errors, anything that deletes data, privacy and legal text.

- **Errors say three things:** what failed, what is still safe and what to do. "We couldn't build the file. Your account is untouched."
- **Buttons say what will happen.** "Send me the link", not "Submit".
- **Loading states are the verb in progress.** "Signing in…"
- **Numbers in a sentence come from the data.** A headline once said 25 years while the counter on the same screen said 27 editions.

## Accessibility

The bar is WCAG 2.2 AA.

- Every field has a visible label linked to it. The example text doesn't replace it.
  - **Exception:** the sign-in form uses `aria-label` only. This is a known, deliberate gap (WCAG 3.3.2). Don't copy it anywhere else.
- Every screen has one `h1` and its own tab title. Screen changes are announced.
- The first Tab on a screen with a header is "Skip to content".
- Icon-only buttons have an `aria-label`.
- The smallest clickable area is 24×24px.
- The focus ring goes around the whole component, never around a piece of it.
- **Focus never falls into the void.** If a button disappears when pressed, focus moves to the title of what replaced it. When a panel closes, focus returns to what opened it.
- **Nothing with focus hides under what floats.** The scrolling area keeps room for the header and the bottom bar (WCAG 2.4.11).
- Menus and dialogs move focus inside when they open, and Esc closes them.
- Buttons that switch on and off use `aria-pressed`.
- "Reduce motion" turns off animations and transitions.

## Tried and dropped

Don't propose these again without a new reason. The full story of each one, with its date, is in [`decisions/log.json`](../decisions/log.json).

<!-- decisions:start · written from decisions/log.json by npm run decisions:write -->
| Idea | Why it was dropped | Decision |
|---|---|---|
| Blue for everything interactive | It flattened the hierarchy | D-001 |
| A "Save notes" button | People wondered where the note had gone. Notes now save themselves and say so | D-002 |
| `red.300` for error text | It gave 4.47:1 on the surfaces of that time, just short of AA | D-003 |
| Separate category names for past editions | One vocabulary has to work everywhere | D-004 |
| "Skip" as a category | Too bland. "Nope" is just as short and has more character | D-005 |
| "Hard pass" and "Not for me" | Too long for the pill | D-005 |
| Grey skeletons while loading | Replaced by a single loading state for the whole app | D-008 |
| A player-style card for the listen link | It showed a play button and a progress bar that did nothing. It was a link in disguise | D-009 |
| A different background colour for one section | It didn't convince. All sections share the same surfaces | D-010 |
| A table that scrolls sideways on phones | It hid the one thing people came to do | D-011 |
| Coral as the button colour | Replaced when the buttons were reduced to three types | D-012 |
| A single-colour scale for the categories | The steps couldn't be told apart | D-013 |
| Dark category fills with light text | "Nope" got lost on the phone | D-013 |
| Pure white for text | It glared. The lightest thing on screen is now a warm light grey | D-015 |
| A cool light grey | It lasted a few hours. The designer wanted a warm tone | D-015 |
| Blue links | Blue had no place in the new identity, and the underline does the job without it | D-016 |
| Glass panels and pill shapes | Not the look we were after. They lasted one day in production | D-018 |
| A single typeface for everything | Data and reading text need different voices | D-018 |
| Lilac as the button colour | A cold colour next to a warm grey | D-019 |
| Four levels of the same grey | It looked right and said nothing | D-020 |
| Colour only on the symbol and the outline | Quieter, but it warns less | D-020 |
| Lilac for Sacred | It clashes with the warm grey | D-020 |
| A brighter red, `red.325` | The designer chose the quieter one. It is also the colour of the error border | D-021 |
| Backgrounds that move with the scroll | It was dizzying and added nothing | D-022 |
| A cross over a crescent moon | It can be read as a hate symbol | D-023 |
| Leaving work on trial out of the token test | The trial reached production and 66 values stayed out of date | D-024 |
| The image in a framed window | It looked like a video placed there and it delayed what people came to do | D-025 |
| No image outside the personal history | The designer preferred it as a background | D-025 |
<!-- decisions:end -->
