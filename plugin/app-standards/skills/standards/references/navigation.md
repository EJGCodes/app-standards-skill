# Navigation

Read this before building a navbar, mobile menu, dropdown, footer, or breadcrumbs. Link behavior, page titles, and error pages are in `web-developer-checklist.md`.

## Navbar

**Desktop order, left to right:**
1. Logo (links home, or to the dashboard when signed in).
2. Main navigation links, ordered from most to least used.
3. Right-hand group: search, cart, notifications, account menu.
4. The main call to action (such as "Start free trial" or "Book a demo").
5. The theme toggle, at the right edge.

**Mobile:** the logo at the left edge, and the theme toggle then the menu icon at the right edge. The gap between the toggle and the menu icon is small, just enough to separate them (about the same as the space between the menu icon and the screen edge). The link spacing rules don't apply on mobile. The menu holds the main links, then the utility links, then the call to action (see Mobile Menu below).

**Layout and spacing:**
- Every navbar item is vertically centered on the same center line.
- The gap between the navigation links is the same everywhere.
- The logo sits at the left edge.
- Links are centered horizontally by default. Left-aligned links are used only when the user asks for them or the design clearly needs them.
- With left-aligned links, the gap between the logo and the first link, and between the last link and the right-hand group, is 1.5 times the gap between the links.
- The gap before the theme toggle is 3 times the gap between the links.
- Buttons sit on the right, with no outlines (see Navbar Icon Buttons below).
- The accessibility page is never linked from the navbar.

**Rules:**
- Keep the main navigation to about 7 links or fewer. Group the rest under a menu.
- Show the current page in the navigation with weight or a tonal background, never a colored side strip.

## Navbar Icon Buttons

Icon buttons in the navbar (search, theme toggle, menu, account, cart, notifications):
- Show only the icon at rest: no border, outline, or background.
- On hover and keyboard focus, grow slightly (to about 1.08) and show a tonal rounded square behind the icon.
- Keep an invisible tap area of at least 44×44 px.
- Have an accessible name (`aria-label`) and a tooltip with the same text.
- Use the project's icon set, referenced by name.

## Mobile Menu
- The menu drops down from the navbar as a full-width panel. Never a small popup.
- It animates in and out with the same type of animation at the same speed.
- Separator lines divide its options.
- The menu icon never morphs into an X by moving its lines. When the menu is open, swap it for a close icon from the icon set.
- It follows the mobile order under Navbar.

## Dropdowns
- Dropdowns animate in and out with the same type of animation at the same speed.
- Use a simple chevron arrow from the icon set, never a solid triangle.

## Footer

- Columns of grouped links (such as Product, Company, Resources, Legal) with title case section titles.
- On smaller screens, fit as many columns side by side as the width allows (such as `repeat(auto-fit, minmax(10rem, 1fr))`), instead of stacking them with empty space beside them. Keep clear spacing between columns.
- Columns are at least 40 px apart on desktop and 32 px on small screens, so text never looks connected across columns. Long link text wraps inside its own column.
- The accessibility link sits at the bottom right.
- Projects using Solar icons show "Icons by Solar (480 Design)" in the footer, linked to the license (see `icons-and-media.md`).
- Bottom row: copyright with the year generated automatically, legal links, and cookie settings.
- Every footer link works and leads where its text says.
- Footer links open their page smoothly, without the browser's loading bar: use the framework's client-side navigation with prefetching, plus the View Transitions API where supported. Where that isn't possible, scroll smoothly to the top of the new page. Links stay real `<a href>` links that work without JavaScript, and reduced motion turns the effect off.
- Social links use official brand logos styled like the other icons (see `icons-and-media.md`).

## Breadcrumbs
- Add breadcrumbs to any page more than two levels deep.
