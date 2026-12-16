# Spacing

Read this before setting any margin, padding, or gap. Every spacing value in the skill lives here, grouped by element type, so spacing can be checked one element type at a time.

## The Scale
- Use a spacing scale in 4 or 8 px steps, and take every margin, padding, and gap from it.
- Leave clear space between text, icons, and buttons, following standard spacing conventions.
- Keep spacing consistent across elements of the same type.
- Spacing is symmetric: equal space above and below each section, and equal margins on the left and right of each section and its content.
- Where it fits the layout, use one `gap` value so items (such as buttons and cards) have the same space between them horizontally and vertically.

## By Element Type
- Check spacing by element type, not by section: buttons to buttons, tags to tags, inputs to inputs, and so on, each consistent across the whole app.
- Different kinds of elements are separated more than elements of the same kind. A button next to a group of tags sits at least 24 px from them, so it never looks like one of them.
- Defaults: 12 px between buttons and 8 px between tags.

### Titles
- 12 px between a title and the text directly under it (16 px under the H1).

### Hero Sections
- 16 px from the H1 to the tagline, 32 px from the tagline to the buttons, and 48 px from the buttons to the visual. On wide screens, the visual may sit beside the text instead.
- The order of hero elements is in `layout-patterns.md`.

### Forms
- Closely related inputs that share a line have 24 px between them.
- Dropdowns keep their chevron 12 to 16 px from the right edge.

### Cards
- One padding size for all cards, from the spacing scale (16 px on mobile and 24 px on wider screens unless the design system says otherwise).
- Use the same gap between cards as the spacing scale defines for grids, horizontally and vertically.

### Footer
- Columns are at least 40 px apart on desktop and 32 px on small screens, so text never looks connected across columns. Long link text wraps inside its own column.
