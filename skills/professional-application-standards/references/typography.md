# Typography

Read this before choosing any font or styling any text. Titles and headings are in `titles-and-headings.md`. For fonts, use one from the Approved list, a font the user specifies, or a font that passes every Font Criteria rule.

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
- No orphan words: never single out words from normal text for emphasis, never split a headline word by word, and never strand one word on the last line.

Title and heading rules, including the text around them, are in `titles-and-headings.md`.
