# Component catalogue

Every component here can also be seen working, with all its states: `npm run storybook`. The only exception is account deletion, which is a process and not a piece.

What already exists. Look here before building anything new.

Every entry answers the same questions: what it is for, its variants and states, how it behaves, how to write its content and what makes it accessible. The decisions behind them are in [`design.md`](design.md).

## Screen header

**Use it for** the top of every screen.

**Anatomy.** Small label, headline, dark symbol, a line of marks that ends in the pause button, and a column of data. The live image goes behind everything, from edge to edge and as tall as the window, and fades out at the bottom.

**Rules**
- The headline shrinks to fit its longest word.
- The image is faint (50%), or a little stronger (65%) when the screen has nothing below the header.
- Whatever is read on top of it uses `text.default`, never `text.soft`: over a lit dot the grey dropped to 1.4:1.
- One symbol per screen. A row of small ones was tried as decoration and removed.
- Marks and symbols are hidden from screen readers.

## Pause button

**Use it for** anything that moves on its own for more than five seconds.

**Rule.** It sits on the image it stops. The choice applies to the whole app and is remembered.

## Button

**Use it for** a direct action. One primary per view.

| Variant | Use |
|---|---|
| Primary | The main action |
| Secondary | Supporting actions, or the second button of a pair |
| Tertiary | Actions that shouldn't compete |
| Destructive | Deleting an account, and nothing else |

**Sizes.** 56px high in forms and panels, 40px in table toolbars.

**States**
- Hover: the primary takes the print red; the secondary fills up from left to right.
- Pressed: it goes down 2px.
- Focus: `shadow.focus-ring`.
- Disabled: `button.*.text-disabled` and the "not allowed" cursor.
- Loading: disabled, with the label changed to "Saving…". It must always come back, also when the request fails.

**Content.** Verb and object, no full stop: "Save changes", not "Save".

## Text field

**Use it for** one line of text.

**Anatomy.** A visible label above, the field, and an optional icon (search on the left; clear or show password on the right).

| State | Change |
|---|---|
| Enabled | `input.background`, hairline |
| Hover | `input.border-hover` |
| Pressed | `input.background-pressed` |
| Focused | `input.background-focus` and a 1.5px `input.border-focus` |
| Error | `input.border-error`, with a form error below |
| Success | `input.border-success` |
| Disabled | `input.text-disabled`, ignores the pointer |
| Read-only | Always looks enabled. Shows the focus ring by keyboard only |

**Accessibility.** The label is linked to the field. Set `autocomplete` to its purpose (`email`, `current-password`…).

## Checkbox

**Use it for** turning an option on or off.

**Anatomy.** A square, crossed when it is on.

**Rule.** Never ticked by default.

## Category dropdown

**Use it for** sorting a band from a table row into Sacred, Worth it, Maybe or Nope.

**Behaviour**
- Empty, it is an outline that says "Select". Once chosen, it takes the category's ink.
- Choosing the current option again only closes the menu. "Unclassified" is what clears it. Clearing on a second click was changed after testing it in production.
- The menu opens above the table, so the table never cuts it off.

**Accessibility.** The button names its band: "Category for Neurosis: Select". `listbox` with `option`. Opening moves focus to the current option. Arrows move through the list and wrap around, Home and End go to the ends, Esc and Tab close, and focus returns to the button.

## Filter chip

**Use it for** adding or removing a table filter.

**Anatomy.** 40px high. An outline when it is off, solid light when it is on, with a cross that takes it off.

**Rule.** It looks like a tag and does a different job: a tag is never interactive.

**Content.** One or two words.

**Accessibility.** Each cross names its filter: "Remove Friday 16 filter".

## Tag

**Use it for** a small fact: genre, day, country, or whether you were there.

| Tone | Use |
|---|---|
| Data | Genre, day, country. Thin outline, monospaced |
| Solid (`tag.neutral`) | "Going", or a band that plays this year seen from anywhere else |
| Positive (`tag.positive`) | "Attended". Only when the answer is yes: with 27 editions, marking every "no" would weigh too much |

**Rule.** 22px high and never interactive.

**Content.** One or two words.

## Flag

**Use it for** a band's country.

**Rule.** The country name goes next to it. A project from several countries shows overlapping flags without a name, because no single name would be right.

## Avatar

**Use it for** the user, in the header and the account panel.

**Rule.** Two initials at most. Guests get "XX". Only registered users can upload a photo.

**Accessibility.** In the header it is a button, and its accessible name includes the visible one: "Ada Vale, AV, my account".

## Band search

**Use it for** finding a band in any edition, from any screen.

**Behaviour.** It covers the whole screen at every size. Results are grouped by band, with one chip per year. What was typed stays as a filter when it closes over the lineup.

**Accessibility.** Focus stays inside, Esc closes it from anywhere, and focus returns to the button that opened it, also after closing a band opened from here.

## Alert

**Use it for** information that stays on the page. It is not a notification that disappears.

| Variant | Anatomy |
|---|---|
| Alert | Icon, title and optional description |
| Inline alert | Icon, one sentence, optional action and a close button |

**Content.** The title names the fact. If the action leads nowhere, leave it out.

**Accessibility.** `role="note"`, with the icon hidden from screen readers.

## Form error

**Use it for** something that failed, below a form or after an action.

**Rule.** Error text always has the alert icon on its left. Colour is never the only signal.

**Content.** One sentence, no jargon, no blame: "The passwords don't match."

**Accessibility.** `role="alert"`. Success messages use `role="status"`.

## Side panel

**Use it for** detail that shouldn't take people away from where they are: a band's page, the account.

**Anatomy.** `scrim.default` behind, `surface.raised` panel on the right at full height, close button at the top. 834px wide at most for a band, 511px for the account.

**Accessibility**
- `role="dialog"` with `aria-modal` and a name.
- Focus goes in when it opens, stays inside, and returns to the trigger when it closes.
- Esc and a click on the scrim close it. The page behind doesn't scroll.

## Dialog

**Use it for** a short task or decision in the centre of the screen.

**Anatomy.** 480px wide, `surface.raised` with an outline, close button at the top right.

**Rule.** Never open one on top of another panel. Deleting an account replaces the content of the panel it starts from.

**Accessibility.** Same as the side panel. The most useful element can receive focus first.

## Data table

**Use it for** the list of bands in an edition.

**Behaviour**
- Headers sort in a cycle: ascending, descending, unsorted.
- The band name is a button that opens the side panel. Only the name is underlined on hover, so the row doesn't look like one big button.
- Missing data shows "—" in `text.soft`.
- The columns change with the width (see [Layout](design.md#layout)).

**States.** Loading, error with "Try again", empty and with data. All four are required.

## Edition card

**Use it for** one past edition in the archive grid.

**Anatomy.** Square poster with a hairline that turns red on hover, year as a headline, number of bands and the attendance tag if you went.

**Behaviour.** If the poster fails to load, the placeholder takes its place.

## Attended toggle

**Use it for** marking whether you went to an edition.

| Edition | Yes | No |
|---|---|---|
| Past | Attended | Unattended |
| Current or future | Going | Not going |

**Why it changes.** "Attended" makes no sense for something that hasn't happened yet. There it is an intention, not a memory.

**Colour.** For a past edition, "yes" is sage and "no" is rust. For the next one there is no colour: "Going" is solid light and "Not going" is dark with a light border.

**Behaviour.** While the answer is loading neither is marked: for a moment it used to show a "no" that wasn't true.

**Accessibility.** `radiogroup`, with one tab stop. The arrows move between the two.

## Related bands

**Use it for** discovery inside a band's panel.

**Rules**
- Each row shows the genre the two bands share, so people see why they are related.
- Going from band to band leaves a "Back to…" link at the top of the panel. Closing the panel clears the trail.

## Rotating loader

**Use it for** loading a whole page. It is the only page-loading state.

**Behaviour.** A short phrase changes every 1.5 seconds, in random order: "Waking up the drummer…"

**Don't use it in** buttons. A button says what it is doing.

**Accessibility.** One fixed message is announced once. The rotating phrases are hidden from screen readers, because hearing twelve in a row is noise.

## Account deletion

**Use it for** leaving. It has to be as clear as signing up.

**Rules**
- It says what will be lost and the exact date, not "in 30 days".
- It offers a download of the user's data first.
- The button works only after typing DELETE.
- There are 30 days to change your mind. During that time a banner stays at the top with no close button, because a grace period you have to go looking for isn't one.

## Symbol

**Use it for** giving a screen its own sign, next to the headline.

**Rules**
- One per screen, large. Never in a row, never as a bullet or an icon.
- It takes the colour of the text, never red.
- Before drawing a new one, check that it can't be read as a sign used by the far right.

## Figure

**Use it for** the corner of a screen header.

**Rules**
- One per screen, and a different one on each: the globe on all of them was a mistake.
- Always red, solid and decorative.
