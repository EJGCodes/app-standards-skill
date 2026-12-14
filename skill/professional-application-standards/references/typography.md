# Typography

Read this before choosing any font or styling any text, including titles. For fonts, use one from the Approved list, a font the user specifies, or a font that passes every Font Criteria rule.

## Banned Fonts

Never use these as a UI, display, or body font.

**Original bans:** Inter, Geist, Space Grotesk, and any monospace font as a UI or display font (monospace is allowed only for actual code and for codes, keys, and IDs the user must read or copy).

**Lookalikes:** Inter Tight, Inter Display, Roboto Flex, DM Sans, Manrope, Plus Jakarta Sans, Satoshi, General Sans, Figtree, Outfit, Onest, Instrument Sans, Hanken Grotesk, Albert Sans, Be Vietnam Pro, Sora, Urbanist, Lexend, Geologica, Space Mono, JetBrains Mono, Geist Mono, IBM Plex Mono.

**System stack:** Do not rely on `system-ui`, `-apple-system` or similar system font stacks as the chosen typeface. They may appear only as a fallback.

## Font Criteria

A font not on the Approved list may be used only if it has none of the following:
- A monospace or code-derived design.
- A neutral grotesque or geometric UI design with a very tall x-height, tight apertures and uniform strokes built to resemble Inter, Geist or SF Pro.
- Squared, tech-styled geometric letterforms resembling Space Grotesk.
- A license that blocks free web use or self-hosting.
- Fewer than four weights (at least regular, medium, semibold, and bold) for a primary typeface.
- Poor legibility at 14px and below.
- Missing Latin Extended character support.
- No tabular figures (the `tnum` OpenType feature), which `font-variant-numeric: tabular-nums` needs.
- A novelty, display, or script style when used for body text.

## Approved Fonts

All are open-licensed and work across platforms when self-hosted.

**Sans-serif:**
- Source Sans 3
- IBM Plex Sans
- Libre Franklin
- Fira Sans
- Red Hat Text (with Red Hat Display for headings)
- Lato
- Nunito Sans
- Open Sans
- Noto Sans
- Atkinson Hyperlegible

**Serif:**
- Source Serif 4
- Literata
- Lora
- Merriweather
- Newsreader

## Font Usage

- One main typeface, two maximum only if necessary (for example, a serif for headings with a sans-serif for body text).
- Always self-host font files and serve them from the site itself. Never stream fonts from a font service (such as Google Fonts, Adobe Fonts, or Bunny Fonts). In native apps, bundle the font files with the application.
- When code, recovery codes, API keys or IDs must be displayed, a monospace font may be used for them only. Use the platform's default monospace stack rather than a branded code font from the banned list.

## Text Styling
- A clear size hierarchy, and text that stays in clean contrast with whatever it sits on.
- Tabular numbers wherever numbers are compared, aligned, or change in place (details in `forms-and-data.md`).
- **[Web]** `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs, with fallbacks for browsers that don't support them.
- Left-align any text longer than three lines (align to the start in right-to-left languages). Center only short text: headings, hero taglines, short empty-state messages, and buttons.
- Italics only for titles of works, foreign terms, and quotations. Never italics for emphasis.
- Text under a heading only when it adds information found nowhere else on the page, never a summary that repeats the heading.
- No eyebrow labels (small text or badges above a heading), including on timelines and numbered cards.
- No double-accented phrases: at most one word per title may differ in color, size, or rotation, and only by choice, never by default.
- No orphan words: never single out words from normal text for emphasis, never split a headline word by word, and never strand one word on the last line.

## Titles

- A title (page, section, card, or navbar label) fits on one line on typical displays.
- On small displays (under 768 px), a title may wrap to two lines at most. Never three.
- Never cut a title off with an ellipsis.
- Section and card titles are 2 to 4 words. Hero headlines may run up to 9 words.
- Titles state plainly what follows. No exaggerated adjectives ("revolutionary," "ultimate," "seamless") and no corporate jargon that makes something sound bigger than it is.
- Don't put a low-value subtitle directly under a page title. If the instructions or information are needed at all, they go in their own element or card, separate from the title. Hero sections are the exception: their subtitle is the tagline.
- In apps with a vertical navbar or side menu, nothing appears under the app's title or name in that menu: no subtitle, tagline, or description.
- When supporting text for a section is genuinely helpful, it goes at the bottom of the section, after its content, never at the top under the heading. Hero taglines stay directly under the H1.
- Spacing: 12 px between a title and the text directly under it (16 px under the H1).
- Shrink title sizes slightly on small screens with `clamp()`.
- Titles that come from users or data (a long product name) may wrap to two lines inside cards, and the card leaves room so nothing overlaps.
- Section titles describe the actual content (see `writing.md` for banned vague titles).
