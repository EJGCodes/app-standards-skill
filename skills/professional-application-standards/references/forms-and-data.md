# Forms and Data

Read this before building any form, input, data display, or database schema. Form result toasts are in `notices-and-toasts.md`.

## Input Reference

| Field | `type` | `inputmode` | `autocomplete` | `enterkeyhint` | `spellcheck` |
|---|---|---|---|---|---|
| Email | email | | email | next | false |
| Phone | tel | | tel | next | false |
| Website | url | | url | next | false |
| Full name | text | | name | next | false |
| First / last name | text | | given-name / family-name | next | false |
| Street address | text | | address-line1 | next | false |
| Postal code (US only) | text | numeric | postal-code | next | false |
| Postal code (international) | text | | postal-code | next | false |
| Card number | text | numeric | cc-number | next | false |
| Card expiry | text | numeric | cc-exp | next | false |
| Card security code | text | numeric | cc-csc | next | false |
| One-time code | text | numeric | one-time-code | done | false |
| Quantity or age | number | | | next | |
| Birthday | date | | bday | next | |
| Search | search | | off | search | false |
| Username | text | | username | next | false |
| New password | password | | new-password | done | |
| Current password | password | | current-password | go | |
| Message, comment, or description | textarea | | off | (see Enter Key) | true |

- The last field in a form uses `enterkeyhint="send"`, `"go"`, or `"done"` to match its action.
- Never use `type="number"` for digit-only values that aren't quantities (ZIP codes, card numbers, phone numbers).
- Every field has a visible label. Placeholder text never replaces a label.
- Placeholders show an example of the expected format (such as "name@example.com"). They never end with an ellipsis.
- A checkbox or radio and its label share one generous click area. Clicking a label focuses or toggles its control, with no dead space between them.
- Fields that aren't for signing in (such as search) never use reserved names like `password`, so password managers don't offer to fill them. One-time code fields use `autocomplete="one-time-code"` and always accept pasting.
- Set `background-color` and `color` explicitly on native `<select>` elements, which avoids a dark-mode contrast bug on Windows.
- One input per line. The only exception is closely related fields in a form (first and last name, or city, state, and ZIP), which may share a line (see `spacing.md` for the gap).
- Explainer text for an input sits below the input, as one short, plain sentence with no commas. Explanations for checkboxes stay within 2 lines.
- Input and textarea text is never smaller than 16px (smaller text makes iPhones zoom the page on focus).
- Every field brings up the keyboard that fits it on touch devices (`inputmode`, `type`, and `enterkeyhint`), and handles input the way the field needs it.
- Capitalization fits the field: `autocapitalize="words"` for names, `"sentences"` for messages, and `"none"` with `autocorrect="off"` and `spellcheck="false"` for emails, usernames, URLs, and codes. Fields for codes whose letters are always uppercase (such as two-factor backup codes or voucher codes) convert letters to uppercase as the user types or pastes.

## Flexible Input Formats
Accept every correct format, then normalize on the server.

| Field | Accepted examples | Stored as |
|---|---|---|
| Phone | (555) 123-4567, 555-123-4567, 555.123.4567, 555 123 4567, +1 555 123 4567 | E.164 (+15551234567), parsed with libphonenumber-js or similar |
| Card number | 4242 4242 4242 4242, 4242424242424242 | Never stored by the app; handled by the payment provider |
| Email | " Name@Example.com " | See email storage in `accounts-and-onboarding.md` |
| Dates typed as text | 10/20/2026, 2026-10-20, Oct 20 2026 (following the user's locale) | ISO 8601 |
| Postal code | 12345, 12345-6789, "sw1a 1aa" | Uppercased and trimmed for the country |

- Trim leading and trailing spaces from every text value before validating it. Some keyboards and text replacements add a trailing space, and the user should never see an error caused by one.
- Block characters that can never be valid in a field, so they never appear: letters in a phone number, card number, numeric code, or quantity. Show a short hint the first time a character is blocked, so the user knows why nothing appeared.
- Never block characters the field accepts. A value typed in the wrong format or order (such as a phone number with too few digits, or a date written in another order) is accepted as typed, then explained.
- Separator characters that carry no meaning in a field (spaces and dashes in a code or card number) are removed automatically.
- Pasted text follows the same rules: never-valid characters are dropped, and the rest is kept.
- Pasting works in every field. A pasted one-time code fills every box of a split code field at once, ignoring spaces, dashes, and surrounding text, and codes offered by the device from a message (`autocomplete="one-time-code"`) fill the field the same way.
- Format values for display after the user leaves the field, not while typing.
- Backspace removes exactly one character at a time in every field, even when the field formats while typing. It never clears a whole field. This covers:
  - search bars and command palettes, including ones that show suggestions or a selected result
  - masked and formatted fields (phone, date, card, and currency)
  - split code fields, where Backspace clears one box and moves to the previous one
  - fields with autocomplete or inline suggestions, where Backspace removes the suggestion first and then one typed character
  - rich text editors and comment boxes
- In tag inputs, Backspace removes one tag at a time, never all of them.
- Clearing a whole field happens only through a visible clear button or select-all, never a single key press.

## Length Limits
- Every text field and upload has a maximum size suited to its purpose, enforced in the browser with `maxlength` and on the server. Never rely on the browser limit alone.
- Defaults, unless the content needs more:

| Field | Maximum |
|---|---|
| Names | 100 characters |
| Email | 254 characters |
| Password | 128 characters (minimum and rules in `accounts-and-onboarding.md`) |
| Search | 200 characters |
| Titles and subjects | 150 characters |
| Bios and short descriptions | 500 characters |
| Messages, comments, and posts | 5,000 characters |
| URLs | 2,048 characters |
| Uploads | A size limit for each file type (see Uploads) |

- Show a character counter once the user is close to the limit (such as within the last 20%), and explain the limit instead of silently cutting text off.
- Count characters the way people see them (grapheme clusters), so an emoji counts as one.

## Validation
- Validate each field when the user leaves it. Once an error shows, re-check live as the user types to fix it.
- Never show errors on fields the user hasn't touched.
- Show each error next to its field. When the form is submitted with errors, move focus to the first one.
- Password fields validate on every keystroke, with the requirement checklist underneath (requirements in `accounts-and-onboarding.md`) and a show/hide toggle.
- Validate on the server as well. Client validation is only for fast feedback.

## Submit Button
- Never disable the submit button because the form is incomplete or invalid. Clicking it on an incomplete form shows what's missing.
- The submit button is disabled only in two cases:
  - While the data the form needs is still loading (see Load Order in `ux-patterns.md`).
  - After it is clicked, while the submission is in progress, with an idempotency key (see `ux-patterns.md`). The submitting state follows While a Form Submits below.

## While a Form Submits
While a form is submitting:
- The submit button turns a light gray and looks and acts unclickable: no hover or pressed effect, and a `not-allowed` cursor.
- The whole page takes a light gray tint (a semi-transparent neutral overlay), so nothing else can be clicked either.
- A spinner appears in the middle of the screen, not inside the button.
- Like every loader, the tint and spinner wait 150 to 300 ms before appearing, so fast submissions show nothing, and once shown they stay at least 300 to 500 ms.
- Set `aria-busy` on the form and announce that it is submitting through a live region. Focus stays where it was.
- When the response arrives, the tint and spinner fade away, and the result replaces them: the next page, or a form result toast (see `notices-and-toasts.md`) plus any errors beside their fields.

## Error Shake
An input shakes briefly when something the user did in it is wrong. It is on by default. The user can turn it off for a project, recorded as an exception for the rule `"error-shake"` (see `project-file.md`).

**When it fires:**
- On submit, when fields have errors, and when the server rejects a field after submitting (such as "email already in use").
- When a character that can never be valid is blocked (see Flexible Input Formats).
- When a one-time code or other code is wrong. A split code field shakes as one unit.

**Which field:** only the first incorrect field shakes, the one focus moves to. Other fields with errors show their error text without moving.

**How it looks:**
- A small side-to-side movement of about 4 to 6 px, with 3 or 4 swings over about 300 to 400 ms, using `transform` only, so nothing around the field moves.
- It plays once per trigger and never loops. A new trigger during a shake doesn't restart it.
- After a submit, it plays in this order: the tint and spinner clear, the error toast slides in, then the first incorrect field shakes.

**What comes with it:**
- The shake is always extra. The error text beside the field, the error toast, and the screen reader announcement still appear, because a shake alone tells screen reader users nothing.
- With reduced motion on, the field doesn't move. Its border pulses its error color once instead.
- In native apps, pair the shake with the platform's error vibration where available (such as the error notification haptic on iOS), following the device's vibration settings. Websites don't vibrate.

## Long Forms
A form with more than 8 fields that cover 2 or more topics (such as contact details and shipping) is split into expandable sections:
- Each section has a short title naming its topic, and opens and closes like an accordion, with motion (see `ux-patterns.md`). The first section starts open.
- Several sections can be open at once. Opening one never closes another.
- Each section's header shows its status: nothing yet, "Done" when its required fields are filled, or "2 fields need attention" when it has errors.
- The form has one submit button, after the last section, and it is never disabled for an incomplete form (see Submit Button).
- On a failed submit, every section with an error opens, and focus moves to the first incorrect field (which shakes, as in Error Shake).
- Progress saves as a draft, following Sessions and Storage in `security.md`.
- Onboarding keeps its own steps with a progress bar (see `accounts-and-onboarding.md`). Shorter forms stay on one page without sections.

## Enter Key
- In a form with a single text field, Enter submits.
- In a form with several fields, Enter in the last field submits. In a long form with sections, that's the last field of the last section.
- Textareas follow the convention for their purpose:
  - **Message and prompt composers** (chat, comments in a conversation, AI prompts): Enter sends; Shift + Enter adds a new line.
  - **Long-form text** (descriptions, notes, articles, bios): Enter adds a new line; ⌘ + Enter (Mac) or Ctrl + Enter (Windows and Linux) submits.
- Show the shortcut near the field when it isn't obvious, with the right key symbol for the platform.

## Search
- Results appear 300 ms after the last keypress.
- Pressing Enter searches immediately and cancels any pending delayed search.
- Clean up the query before searching: trim it, collapse repeated spaces, and ignore case.
- Ignore accents and other diacritics, so "cafe" finds "café" and "resume" finds "résumé" (in Postgres, `unaccent` on both the query and the indexed text).
- Tolerate small typos (Postgres `pg_trgm` similarity, or the search service's fuzzy matching), and suggest a corrected search when nothing matches.
- Match words in the content's languages, using language-aware stemming (such as Postgres full-text search configurations for each language), and normalize Unicode (NFC) so the same text typed on different keyboards matches.

## Dates and Times
- Use the native date input for simple dates.
- Match the field to what it needs: a date only (birthdays, due dates), a time only (opening hours), a date and time (appointments), or a duration. Never ask for a time a field doesn't use.
- Store date-only values as `date`, with no time zone, so a birthday never shifts by a day. Store moments as `timestamptz` in UTC, and store a time zone alongside events that happen at a local time (such as a meeting in another city).
- Pickers block impossible or invalid choices: a birth date in the future, an end before its start, or a booking in the past.
- Show dates and times in the user's locale and time zone, and name the time zone when it could be unclear.
- Use a custom picker only for ranges or bookings, and it must be fully keyboard and screen reader accessible.

## Age and Birthday
- **[Accounts]** Collect age at sign-up, or a full birthday for apps handling sensitive data (health, financial, precise location, government ID, or anything involving minors).
- The minimum age follows the regions the builder gives in the legal questions (some regions set the age of digital consent at up to 16). Default to 13 when no region is known.
- Sign-up methods that skip the field (such as Google) collect it as the first onboarding step, and the app stays locked until it is provided.

## Uploads
- **[Uploads]** Enforce a file size limit (10 MB per file unless specified).
- Check file format and size in the browser for fast feedback, then again on the server to block dangerous files.
- Strip location (GPS) and camera data from uploaded images on the server before storing or showing them, so users never share where a photo was taken by accident.

## Data Display
- Format dates, numbers, and currency with the `Intl` APIs in the user's locale.
- Never show ambiguous dates such as 10/11/26. Write "Oct 11, 2026" or follow the user's locale.
- Show currency with its symbol or code. Within one context, use either 0 or 2 decimal places for every price, never a mix.
- Put machine-readable values in `<time datetime>` and `<data value>`.
- Center table headers and cell content. Number columns stay right-aligned, with tabular numbers, so digits line up, and text cells longer than one line are left-aligned.

## Chunking Numbers
- Group long numbers the way people read them, both when shown and while typing: phone numbers ((555) 123-4567), card numbers (4242 4242 4242 4242), one-time codes (123 456), and account or reference numbers in groups of 3 or 4.
- Store them without the grouping (see Flexible Input Formats).

## Tabular Numbers
Use tabular (fixed-width) numbers with `font-variant-numeric: tabular-nums` wherever numbers are compared, aligned, or change in place, so digits line up and nothing shifts:
- Table columns, lists of amounts, and any numbers stacked in a column.
- Prices, totals, balances, and order summaries.
- Stats, counters, scores, ratings, and percentages.
- Timers, countdowns, clocks, durations, and progress values.
- Dates and times shown in lists or tables.
- Numbers that update live (such as a cart count, a stock level, or a running total).
- Numeric inputs (quantities, amounts, codes).

Keep the font's default proportional numbers for numbers inside running text (such as "founded in 2019" or "3 new messages"), where they read more naturally.

The chosen font must support tabular figures. Check that `tabular-nums` changes the digit widths in the chosen font before relying on it (see `typography.md`).
- Use one display format for each data type across the whole application.
- File sizes never use a thousands separator. Below 1 MB, show kilobytes as a plain number ("850 KB"). From 1 MB up, switch to the larger unit with at most one decimal ("1.5 MB," "2.3 GB").

## Data Storage
Backend and database formatting must be as clean as the frontend.
- Store timestamps as `timestamptz` in UTC. Convert to the user's time zone only for display.
- Never rely on the device's clock for any check: trial and subscription access, streaks, daily rewards, expiry, cooldowns, or ordering. The device clock can be wrong or changed on purpose. Take the time from the server, and use the user's time zone to decide where a day starts and ends. The device clock is only for displaying times and running countdowns.
- Store money as integer minor units (cents) or `numeric`, always with a currency code. Never as floating point.
- Store phone numbers in E.164.
- Use consistent `snake_case` names for tables and columns.
- Use foreign keys, `NOT NULL`, `CHECK`, and unique constraints so invalid data cannot be saved.
- Use enums or lookup tables for fixed values such as statuses.
- Make every schema change through a versioned migration.
- API responses use one consistent JSON shape across all endpoints, with ISO 8601 dates and no fields the screen doesn't need.

## Deleted Data
- When something is deleted, delete the data that belongs only to it with it: a post's images, attachments, drafts, reactions, and saved copies, including files in storage. Use foreign keys with `ON DELETE CASCADE` or a cleanup job, so nothing is left behind.
- Content other people added to it (such as comments and replies) stays, shown under a "[deleted]" placeholder where the original was.
- Remove notifications about deleted content. If the user opens one that is still showing, or follows any link to deleted content, show a clear message that it is no longer available instead of a 404 page or an error.
- Remove deleted content from search results, feeds, caches, and the sitemap, and return `410 Gone` for its old public URL.
- Account deletion follows `legal-and-privacy.md`.
