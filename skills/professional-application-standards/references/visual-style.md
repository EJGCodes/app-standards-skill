# Visual Style

Read this before choosing colors or styling any surface, border, tag, or effect. These rules apply to every component and page, except where Exempt Elements says otherwise. Spacing is in `spacing.md`.

## Color
- One main color, usually the user's brand color. Use lighter and darker shades of that one hue instead of a second color, unless the user specifies another.
- Build one shade scale of about 9 to 11 steps from the main color (such as 50 to 900), and take every shade used from it.
- Balance color with the 60-30-10 rule as a general guide:
  - **60%:** neutral backgrounds.
  - **30%:** elements in the main color's shades: buttons, links, selected and active states, icons, and navigation highlights.
  - **10%:** the accent, which is a strong shade of the main color, or a separate accent color when the user specifies one.
- Cards and other surfaces that display information use the page background or a neutral surface, separated by a border. Never fill them with pastel colors or pale tints of the main color (such as a faded blue).
  - Test: a surface fails when its background is neither the page background nor a neutral (white, a gray, or a near-black with almost no color).
- Neutrals (grays, near-white, and near-black) and the semantic status colors (error, success, warning) don't count as a second color. Use status colors only for status.
- Neutrals may be tinted slightly toward the main color's hue (warmer or cooler grays) instead of pure gray.
- Charts use the main color's shades first, then neutrals, with colorblind-friendly contrast between neighboring series.
- Use the user's brand colors. Without them, offer a few main color options and let the user choose. Never pick a color scheme without asking, and never copy another brand's colors.

## Contrast and Tinting
- Keep clean contrast throughout, meeting the targets in `accessibility-and-theming.md`.
- On colored backgrounds, tint borders and text toward the background's hue instead of using plain gray or black.
- Interaction states always have more contrast than the resting state (see the interaction table in `components.md`).
- Focus rings use `outline` with `outline-offset`, never `box-shadow` (including Tailwind's `ring` classes, which are drawn with shadows).

## Layers and Depth
- Separate layers with borders, dividers, tonal background shades, and spacing.
- Dashed borders (such as upload areas) use a thin, short dash in the same color as input borders, never a harsh dark or thick dash.
- Put a scrim behind modals: solid and semi-transparent, or with a backdrop blur.
- Depth never comes from shadows (see Banned Effects).
- In dark mode, raised layers use slightly lighter surfaces than the layer below them, still with no shadows. Adjust the main color's shades for dark backgrounds instead of reusing the light mode shades as is.

## Corner Radius
- Define one radius scale for the whole app, such as small for inputs, medium for cards, and large for modals.
- Take every radius from that scale, and choose each element's curve to fit what it is, following common practice:

| Element | Radius |
|---|---|
| Buttons with text | Fully rounded ends (pill-shaped), never a full circle |
| Icon-only buttons, tags, notification badges, toggles, and avatars | Fully rounded (icon-only buttons, badges, and avatars may be circles) |
| Text inputs, dropdowns, and text areas | About 8 px |
| Menus, popovers, and tooltips | About 8 to 12 px |
| Toasts | About 8 px on corners away from the screen edge |
| Cards | About 12 to 16 px |
| Modals and sheets | About 16 to 24 px |

- Never round every element the same way. Cards, panels, tables, and images (other than avatars) are never fully rounded.
- A child element's radius is never larger than its parent's. When elements are nested with padding between them, make the curves concentric: inner radius = outer radius minus the padding (never below zero).

## Tags, Badges, and Chips
These are three different things:
- **Tags** label an item with a category, topic, or status, such as "Design" on a post or "Shipped" on an order. They are allowed.
  - Tags have a colored background (a tonal shade from the main color's scale, or a status color) with darker text of the same hue, never just a colored border.
  - Tags sit under the text they describe, never on the same line.
  - In a table, a tag may sit in its own column (such as Status), with nothing but the tag in that cell.
  - Icons inside a tag (such as its remove X) use the tag's own text color: a blue tag never has a red X.
  - A "New" tag appears only when the item really is new, and disappears after a set time. Tags on posts must mean something, such as real categories.
- **Badges** are small markers on a button or icon that show something new, such as a dot on the bell. They are allowed only for that purpose, never as decoration.
  - A badge may be a plain dot with no number.
  - Notification badges show a number once there is more than one notification. A single notification may show as a plain dot. Badges for other things, such as new messages or likes, may stay a plain dot.
  - Numbers have a maximum: past it, the badge shows the maximum with a plus, such as "99+" (or "9+" where space is tight).
- **Chips** are small interactive pills, such as removable filters or selectable options. They are banned. Use checkboxes, a dropdown, or a segmented control instead.
- No decorative pills, and no highlighter pills (colored rounded backgrounds behind words in text or titles).

## Banned Effects
- No shadows of any kind: `box-shadow`, `text-shadow`, `filter: drop-shadow()`, and Tailwind shadow and ring classes, including subtle ones.
- No gradients, gradient blobs, liquid glass (frosted, translucent glass panels), radial orbs, dot grids, or grain textures. The exceptions are the landing page gradient in `layout-patterns.md` and the text overlays under Exempt Elements.
- No colored strips on the left, top, or right edge of any element, including cards, alerts, callouts, list items, nav indicators, and blockquotes. Show an active nav item with a tonal background, text color, or weight. An underline under the active tab is the one standard exception.
- No faint or low-contrast textures or shapes in backgrounds that are basically invisible to the user.

## Exempt Elements
- **Loaders:** skeletons, spinners, and other loaders aren't bound by these visual rules, and animate in their standard way (such as a shimmering gradient across a skeleton). The loader rules in `ux-patterns.md` still apply.
- **Text over images:** a soft gradient overlay may sit behind text on a photo or video to keep it readable. It is never harsh: it fades smoothly into the image, in neutrals or the main color's shades. `text-shadow` is still banned.
- **Operating system shadows:** shadows that the platform draws for windows and native menus are allowed. The app never adds its own.
- **The user's own assets:** these rules cover the styling the AI writes, not the logos, photos, and other images the user provides, which may contain gradients or shadows.

## Illustrations
- Prefer illustrations that can be recolored to the main color's shades and the neutrals.
- Avoid multicolor illustrations unless the user provides them.
