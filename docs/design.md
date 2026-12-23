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

## Colour

**Never hardcode a colour.** Components use semantic tokens. If the one you need doesn't exist, stop and ask: the step is created in the design file first and used in code afterwards. The one colour outside the ramps is the focus ring blue.

### Surfaces

Depth comes from lighter surfaces, not from shadows. The closer a layer is, the lighter it gets.

| Token | Use |
|---|---|
| `surface.page` | Behind the content |
| `surface.flat` | Header, footer, public screens |
| `surface.raised` | Cards and inputs |
| `surface.floating` | Navigation, side panels, dialogs, alerts |
| `surface.hover` | Row and ghost-button hover, image placeholder |

### Blue is only for links

`link.default` is for text links and the sort icon in tables. Painting every interactive element blue was tried and reverted, because the hierarchy went flat: when everything calls for attention, nothing does.

Two other blues have their own job. `tag.current` marks the current edition and `feedback.info` marks informative alerts.

### The error red has two steps

| Token | Step | Use |
|---|---|---|
| `feedback.error` | `red.250` | Text and icons |
| `input.border-error` | `red.325` | Borders |

As text on `surface.floating`, `red.325` gives 3.78:1 and AA asks for 4.5:1. `red.300` gives 4.47:1, still short. `red.250` gives 5.36:1. The border keeps the stronger red because borders only need 3:1.

### Disabled is not the same as secondary

`text.disabled` gives between 1.2:1 and 1.8:1, depending on the surface. It was once used for the dash that means "no data", and the dash was almost invisible. That dash is content, so it uses `text.soft`. Keep `text.disabled` for controls that are actually disabled.

### Categories

Users sort bands into four groups. The colours work as a muted rating scale: visible in a long table without shouting.

| Label | Background | Text | Contrast |
|---|---|---|---|
| Sacred | `lilac.325` | black | 6.0:1 |
| Worth it | `sage.250` | black | 8.8:1 |
| Maybe | `gold.300` | black | 7.5:1 |
| Nope | `coral.450` | white | 6.3:1 |

The same four labels work across the whole app, for past and future editions. A separate set for past editions was tried and dropped the same day.

## Buttons

There are three types and no more:

| Type | Look | Use |
|---|---|---|
| Primary | Lilac fill, black label | The main action. One per view |
| Secondary | Outline, no fill | Supporting actions |
| Tertiary | No outline or fill until hover | Actions that shouldn't compete |

**The primary gets lighter on hover, not darker.** The label is black. The earlier hover, `lilac.550`, dropped the contrast to 2.3:1. The current one gives 10:1.

**There is one exception.** Deleting an account uses an outline and label in `feedback.error`. It is easy to find and doesn't look like the recommended option.

## Typography

| Family | Token | Use |
|---|---|---|
| Montserrat | `font.family.body` | All interface text |
| Grenze Gotisch | `font.family.display` | Page headlines, empty states, wordmark |
| Cinzel | `font.family.title` | Editorial section titles, in spaced capitals |
| Federo | `font.family.label` | Small editorial labels, in spaced capitals |
| Bodoni Moda | `font.family.figure` | Years and big figures |

**Anything that has to be read uses Montserrat.** That covers alerts, errors, confirmations and everything irreversible. Legibility comes before tone.

**On phones, small text goes up two steps.** Below 768px, 12px becomes 14, 14 becomes 16, 16 becomes 18 and 11 becomes 13. The desktop scale looked too small on a real phone.

Fonts are served by the app itself, so no third party receives the visitor's IP address.

## Layout

- The page is fluid up to 2200px. Tables and grids use the space.
- **Below 768px,** tables become cards and navigation moves to the bottom. A table that scrolls sideways hid the one thing people came to do, which is sort bands.
- **From 768px to 1279px,** tables drop the secondary columns.
- **From 1280px,** tables show every column.
- Corners: 4px on buttons and tags, 8px on inputs, 12px on cards and dialogs. Editorial boxes and edition cards are square.

## Icons

- One icon library, plus a few of our own where the library has nothing suitable.
- Decorative icons are hidden from screen readers.
- A semi-transparent icon never goes below 0.6 opacity. At 0.5, the show-password eye measured 2.87:1; icons need 3:1.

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
| `red.300` for error text | It gives 4.47:1, just short of AA | D-003 |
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
<!-- decisions:end -->
