# Accessibility and Theming

Read this before building any page, control, or theme. Testing tools are in `testing-tools.md`.

## Contrast
- Contrast meets WCAG 2.2 AA: 4.5:1 for body text, and 3:1 for large text and UI elements. Text also passes APCA checks.
- High-contrast mode meets AAA (7:1).
- Never convey information by color alone. Add text, an icon, or a pattern.

## Keyboard
- Every control is reachable and usable by keyboard, in visual order. No positive `tabindex`, and no keyboard traps.
- Focus returns to the control that opened a modal when it closes. Escape closes menus, modals, and popovers.
- Custom widgets follow the WAI-ARIA keyboard patterns.
- Every focusable element shows a visible solid outline on keyboard focus.
- Nothing works only on hover.
- A "Skip to content" link comes first on every page.

## Structure and Semantics
- At least one `<h1>` per page, and headings in order without skipped levels.
- Semantic HTML and native elements before ARIA: lists for lists, real tables with `<th scope>` and `<caption>`, links to navigate and buttons to act, and `<address>`, `<figure>`, and `<time>` where they apply.
- **[Web]** Landmarks (`<header>`, `<nav>`, one `<main>`, `<footer>`, plus `<aside>` and `<search>` where they apply) hold all content. Multiple navs get distinct labels.
- **[Web]** Zero W3C validator errors.
- Alt text on meaningful images, `alt=""` on decorative ones, and `lang` on every page.
- Alt text describes what the image shows and what it means on the page, in about 125 characters or fewer as a guideline. Never a file name, "image of" or "photo of," or a list of keywords.

## Assistive Technology
- Support screen readers (VoiceOver, NVDA, JAWS, and TalkBack), 400% zoom with reflow at 320 px, voice control, and translation tools.
- Announce dynamic updates through live regions.
- Text scales with the user's text size setting everywhere:
  - **Web:** `rem` units that follow the browser's font size.
  - **iOS:** Apple's Dynamic Type text styles (such as `.body` and `.headline` in SwiftUI).
  - **Android:** `sp` units, or Material type styles.
  - **Desktop apps:** the operating system's text scaling.
- Layouts hold up at the largest text sizes, wrapping or stacking instead of cutting text off.

## Accessibility Options
- Offer high contrast, text size, and reduced motion, and apply the device's settings for them automatically.
- The theme toggle lives in the navbar. The other options live in the account section under "Appearance and accessibility" for signed-in users.
- Public sites put the same options on an "Accessibility" page linked from the bottom right of the footer (never the navbar), together with an accessibility statement.
- Never use a floating accessibility widget or overlay button.

## Themes
- Light mode is the default, regardless of the device's setting, unless the builder asks for dark mode as the default.
- The other theme is always available through the navbar theme toggle.
- Remember the choice in an essential preference cookie, render it on the server so the page never flashes the wrong theme, and set `color-scheme` to match.
- Every theme and accessibility option works without breaking the layout.

## Theme Toggle
- Use Tabler's `Sun` and `Moon` icons (`IconSun` and `IconMoon`), in the Outline style, whatever the project's main icon set, unless the user chooses other icons. Native iOS apps use SF Symbols' `sun.max` and `moon`, and native Android apps use Material Symbols' `light_mode` and `dark_mode`. Their sun rays and outlines are drawn as lines, never solid triangles.
- Never custom-drawn or decorative icons.
- The icon shows the mode the user will switch to, and the label matches ("Switch to dark mode").
- It sits at the right edge of the navbar, and on mobile it comes just before the menu icon (see `navigation.md`).
- Switching themes fades the colors smoothly across the whole site: transition `background-color`, `color`, `border-color`, and `fill` (never `transition: all`), or use the View Transitions API. With reduced motion, the change is instant.
- It is a navbar icon button and follows the navbar icon button rules in `navigation.md`.
