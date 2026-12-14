# Components

Read this before building buttons, cards, bento grids, timelines, tooltips, or download buttons. Every component also follows `visual-style.md` and `typography.md`. Navbar controls are in `navigation.md`, icons in `icons-and-media.md`, and the theme toggle in `accessibility-and-theming.md`.

## Interaction States

Every interactive element has every state below that applies to it. A component with no visible hover, pressed, and focus response is incomplete.

| Component | Hover | Pressed | Keyboard focus | Disabled | Loading |
|---|---|---|---|---|---|
| Primary button | Darker shade of the accent | Scales to about 0.97 | Solid outline with an offset | Faded, `not-allowed` cursor | As a form's submit button: light gray and unclickable, with a centered spinner over a tinted page (see `forms-and-data.md`). Otherwise the spinner replaces the label; width stays the same |
| Secondary button | Tonal background appears or darkens | Scales to about 0.97 | Solid outline with an offset | Faded, `not-allowed` cursor | Spinner |
| Icon button | Grows to about 1.08 and a tonal rounded square appears behind the icon | Scales to about 0.95 | Solid outline around the rounded square | Faded | Spinner in place of the icon |
| Clickable card | Border or background shade changes, and the card lifts 2 px with `transform` | Scales to about 0.99 | Solid outline around the whole card | Faded | Skeleton matching the card |
| Card that isn't clickable | No hover animation (see Cards) | Not applicable | Not applicable | Not applicable | Skeleton matching the card |
| Link | Underline appears or thickens | Darker shade | Solid outline | Not applicable | Not applicable |
| Input | Border darkens | Not applicable | Accent border plus solid outline | Faded, neutral background | Not applicable. On an error, the first incorrect field shakes (see Error Shake in `forms-and-data.md`) |
| Toggle, checkbox, radio | Tonal ring or background | Scales slightly | Solid outline | Faded | Not applicable |

- Hover, pressed, and focus states always have more contrast than the resting state, never less.
- Transitions last 120 to 200 ms with an ease-out curve, using `transform`, `opacity`, `background-color`, `border-color`, and `color` only. Name each property; never `transition: all`.
- States never use shadows (`visual-style.md`). Depth comes from shade, border, and movement.
- With reduced motion on, keep the color changes and remove the movement and scaling.
- Pointer-only states (hover) never carry information that keyboard and touch users can't get.

## Cards

### When to use cards
- Use cards for collections of separate items people browse or compare: products, projects, articles, team members, plans.
- Do not use a card for a single block of text, for data people compare across columns on desktop (use a table), or for long lists of simple items (use list rows).

### Structure
- Cards that display information match the page background (or a neutral surface) with a border, and follow the color rules in `visual-style.md`. Never pastel or pale tinted card backgrounds.
- Content made of a title and more than 2 lines of text is shown as cards, organized in a grid or list, never as plain stacked paragraphs.
- Cards rarely contain only a heading and text. Use a text-only card only when the layout calls for simple cards. Most cards include a visual: a small icon from the project's icon set, an image, or an animated or interactive visual of what the card's text describes.
- When the user hasn't provided visuals, fill the space with free stock images and animated or interactive cards instead of large blocks of text. Every visual shows what the card is about; decorative filler is still banned (`icons-and-media.md`).
- Images use one fixed aspect ratio across a group (16:9 or 4:3), fill their area with `object-fit: cover` without stretching, and have alt text. When an item has no image, show a relevant icon in the same space.
- Icons in cards are never tilted or rotated, and never animated.
- Every card in a group has the same internal order: image or icon, title, details, actions.
- At most one primary and one secondary action. More actions go in a "More options" menu.
- Cards in the same section, or covering the same topic, have buttons of identical size in the same position, so they line up across the row.

### Clickable cards
- When the whole card opens something, the card title is the one real link, stretched over the whole card with a positioned `::after`. Never put a link or button inside another link.
- Secondary buttons on the card sit above the stretched link (with `position: relative` and a higher `z-index`) and work on their own.
- The card shows the card states in the interaction table.

### Grids
- Use CSS grid with `repeat(auto-fill, minmax(<min>, 1fr))` so columns adjust to the available width.
- Cards in a row are the same height. Make each card a flex column and push the actions to the bottom with `margin-top: auto`, so actions line up even when the text above them differs in length.
- Use the same gap between cards as the spacing scale defines for grids, horizontally and vertically.
- Grids and cards in a designated layout never leave an empty space where a card could go, such as a shorter card with blank space under it beside a taller one, or a gap in a bento grid.
- Avoid rows of three cards as much as possible. Card grids default to 2 or 4 columns on wide screens, so 6 cards become 2 columns of 3 rows. When there are exactly three items, use a bento layout (one large card beside two smaller ones) or a stacked list instead of three in a row. Choose the layout that presents the content in a clear order, never one picked just to make a neat row of three.
- When the cards don't fill the last row, first choose a column count (2 or 4) that divides them evenly. Otherwise, let the last card span the row only when its design works at that width (such as a horizontal layout with the image beside the text), or rebalance the card sizes as a bento grid. Cards never look stretched: images keep their aspect ratio, and text lines stay a readable length.

### Hover and animation
- Clickable cards use the clickable card states in the interaction table.
- Cards that aren't clickable never animate on hover unless the user asks for it. When the user asks vaguely for animation in an area, fade the section in as it enters the screen instead.
- When the user does ask for hover animation on cards, it plays once, or has a cooldown before it can play again.

### Spacing and text
- One padding size for all cards, from the spacing scale (16 px on mobile and 24 px on wider screens unless the design system says otherwise).
- One consistent gap between every element inside a card.
- Never position text absolutely inside a card. Text must never overlap images, badges, icons, or other text.
- Body text in cards uses a line height between 1.4 and 1.6.
- Descriptions longer than the card allows are shortened in the content itself, not hidden behind an ellipsis.
- Test every card group with text 40% longer than normal, with the browser text size at 200%, and at every test width.

## Bento Grids and Timelines
- Use bento grids (cards of different sizes in one grid) where they fit the content, especially to break up what would otherwise be a wall of text.
- A page that is entirely or mostly a timeline or a list of steps shows each step as a card.
- Timeline and step cards never use eyebrow labels such as "Step 1" above their title.

## Tooltips

### Which kind
- **Websites:** use the browser's own tooltips (the HTML `title` attribute) by default.
- **Apps**, including web apps that run in the browser (dashboards, SaaS products, admin tools), as well as desktop and mobile apps: use custom tooltips, following the rules below.
- The project file's `kind` field records which one the project is.

### When to use them
- Inline help comes first. Anything the user needs to complete a task goes in a visible label, helper text, or instructions, never only in a tooltip.
- Use tooltips only for short supplementary hints and to name icon-only buttons.
- A tooltip only says what the page doesn't already say. Never a "Label: description" tooltip with a colon, and never a repeat of the visible label. The same goes for descriptions shown for a selected option.
- Every tooltip's information is also available on touch devices, which have no hover: through a visible label, or a help button that opens a popover when tapped.

### Behavior (custom tooltips)
- Show on hover after about 500 ms, and immediately on keyboard focus.
- Once one tooltip has been shown, moving to a neighboring element shows its tooltip with no delay.
- Stay open while the pointer moves from the element onto the tooltip.
- Close on Escape, when the pointer leaves both the element and the tooltip, and when focus moves away.
- Never cover the element being described, and never take focus.

### Accessibility
- A tooltip that names an icon-only button uses the same text as its `aria-label`.
- A tooltip that adds a description is connected with `aria-describedby` and has `role="tooltip"`.
- On websites, the `title` attribute is the tooltip, so anything a keyboard, touch, or screen reader user needs is also on the page or in an `aria-label` (icon-only buttons always have one).
- In apps, never use the `title` attribute as a tooltip: it is slow to appear, can't be styled, and doesn't work for keyboard or touch users.

### Content
- A few words to one short sentence.
- No links, buttons, or other interactive elements. Content that needs them goes in a popover.

### Position and style
- Open above the element by default, and flip to another side near the edges of the screen so the whole tooltip stays visible.
- Start the appear animation from the side nearest the element.
- Use the theme's colors with a contrasting background or a border (never a shadow), meet the contrast requirements in light and dark mode, and use a radius from the scale.

## Corner and Edge Popouts
- A popout that slides out from a screen corner or edge (such as a toast, a chat panel, or a cookie notice in a corner) sits flush against the screen edges nearest to it, with no gap.
- Its corners that touch a screen edge are square, unless the user asks for them rounded. Its corners away from the edges may be rounded.
- The content inside keeps its padding and respects safe areas (`env(safe-area-inset-*)`).
- Dropdowns and tooltips are anchored to a control, not the screen, and aren't affected.

## Download Buttons

- Downloads use a real button with the icon set's download icon (`download` in Font Awesome) and a label naming the file and format, such as "Download report (PDF)". Never show the file size in the button.
- The link uses the `download` attribute, and the server sends `Content-Disposition: attachment` with the correct `Content-Type`, so the file saves instead of opening.
- Large files show download progress.
- Never a bare text link such as "here" or "download."

