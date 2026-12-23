# Component catalogue

What already exists. Look here before building anything new.

Every entry answers the same questions: what it is for, its variants and states, how it behaves, how to write its content and what makes it accessible. The decisions behind them are in [`design.md`](design.md).

## Button

**Use it for** a direct action. One primary per view.

| Variant | Use |
|---|---|
| Primary | The main action |
| Secondary | Supporting actions, or the second button of a pair |
| Tertiary | Actions that shouldn't compete |
| Destructive | Deleting an account, and nothing else |

**Sizes.** 48px high in forms and panels, 36px in table toolbars, 32px in compact controls.

**States**
- Hover and pressed: the primary gets lighter; the others take `surface.hover`.
- Focus: `shadow.focus-ring`.
- Disabled: `button.*.text-disabled` and the "not allowed" cursor.
- Loading: disabled, with the label changed to "Saving…". It must always come back, also when the request fails.

**Content.** Verb and object, no full stop: "Save changes", not "Save".

## Text field

**Use it for** one line of text.

**Anatomy.** A visible label above, the field, and an optional icon (search on the left; clear or show password on the right).

| State | Change |
|---|---|
| Enabled | `input.background`, no visible border |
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

**Rule.** Never ticked by default.

## Category dropdown

**Use it for** sorting a band from a table row into Sacred, Worth it, Maybe or Nope.

**Behaviour**
- Empty, it looks like an input. Once chosen, it takes the category's colours.
- Choosing the current option again only closes the menu. "Unclassified" is what clears it. Clearing on a second click was changed after testing it in production.
- The menu opens above the table, so the table never cuts it off.

**Accessibility.** `listbox` with `option`. Opening moves focus to the current option. Arrows move through the list and wrap around, Home and End go to the ends, Esc and Tab close, and focus returns to the button.

## Chips and tags

They look alike and do different jobs.

| Type | Use | Interactive |
|---|---|---|
| Filter chip | Adds or removes a table filter | Yes |
| Status tag | "Attended" (`tag.positive`), "Going" (`tag.current`) | No |
| Current edition tag | A band that plays this year, seen from anywhere else | No |
| Editorial pill | Dates and venue in a page header. Thin outline, label family | No |

**Sizes.** Tags 22px high, filter chips 32px.

**Content.** One or two words.

## Flag

**Use it for** a band's country.

**Rule.** The country name goes next to it. A project from several countries shows overlapping flags without a name, because no single name would be right.

## Avatar

**Use it for** the user, in the header and the account panel.

**Rule.** Two initials at most. Guests get "XX". Only registered users can upload a photo.

**Accessibility.** In the header it is a button, and its accessible name includes the visible one.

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

**Anatomy.** `scrim.default` behind, `surface.floating` panel on the right at full height, close button at the top. 834px wide at most for a band, 511px for the account.

**Accessibility**
- `role="dialog"` with `aria-modal` and a name.
- Focus goes in when it opens, stays inside, and returns to the trigger when it closes.
- Esc and a click on the scrim close it. The page behind doesn't scroll.

## Dialog

**Use it for** a short task or decision in the centre of the screen.

**Anatomy.** 480px wide, `surface.floating`, 12px corners, close button at the top right.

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

**Anatomy.** Square poster, year in the display family, number of bands and an optional status tag. Square corners and a thin line.

**Behaviour.** If the poster fails to load, the placeholder takes its place.

## Attended toggle

**Use it for** marking whether you went to an edition.

| Edition | Yes | No |
|---|---|---|
| Past | Attended | Unattended |
| Current or future | Going | Not going |

**Why it changes.** "Attended" makes no sense for something that hasn't happened yet. There it is an intention, not a memory.

**Accessibility.** `radiogroup`.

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
