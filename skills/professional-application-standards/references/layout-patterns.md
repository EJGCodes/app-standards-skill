# Layout Patterns

Read this before laying out any page or app shell. The navbar and footer are in `navigation.md`, and spacing values in `spacing.md`. People expect a product to work the way the other products they use already work (Jakob's law). Follow the standard layout for the app type and the standard placement for each element. Any layout that departs from these standards requires the user's approval.

## Layout by App Type

| App type | Standard layout |
|---|---|
| Marketing site or landing page | Header, hero, content sections, footer |
| Portfolio or personal site | Header, introduction, work grid, about, contact, footer |
| Blog or content site | Header, article list or grid, article page with a single readable column, footer |
| Dashboard or SaaS app | Left sidebar navigation, top bar with search and account, main content area |
| E-commerce | Header with search and cart, product grid with filters on the left, product page with the gallery on the left and buy options on the right |
| Documentation | Header with search, left navigation, content, on-this-page links on the right |
| Settings | Category list on the left, settings panel on the right (stacked on mobile) |
| Mobile app | Top app bar, content, bottom tab bar with at most 5 tabs |
| Desktop app | Platform-standard window chrome and menus, sidebar navigation, content area |

## Responsive Layout
- Every element resizes with the screen and window. Use relative units (`%`, `fr`, `rem`, `clamp()`, and viewport units); fixed pixels only for borders, hairlines, and minimum tap targets.
- Align elements of the same type, and make sure long text never breaks the layout.
- When an onscreen keyboard opens, scroll the focused input into view above it. Nothing fixed or sticky may cover it, and only the scroll position changes: no layout shift.
- On mobile and narrow windows, table rows become cards with the same fields, in the same order, labeled with the column headers.
- Table rows never wrap text. Keep row content short.
- No dead space: purposeless empty areas such as oversized hero padding, empty columns on wide screens, or sections stretched to fill the viewport.
- No horizontal page scroll at any width.
- Verify at 320, 375, 768, 1024, 1440, and 1920 px, and while resizing between them.

### Breakpoints
- Use the standard breakpoints: 640, 768, 1024, and 1280 px (Tailwind's defaults), designing for small screens first. Add a breakpoint only where the content itself starts to break.
- Tell devices apart by what they can do, not only by width: `@media (hover: hover)` for hover effects, and `@media (pointer: coarse)` for touch-sized controls.

### Small-Screen Alternatives
Content that can't work the same way on a small screen gets its own designed version, never a squeezed or cut-off copy of the large one:
- Hover reveals and hover-only details are visible, or open with a tap.
- Pinned, sideways-scrolling, and scroll-driven sections become stacked sections, which may use the scroll reveals in `ux-patterns.md`.
- Heavy or large-scale animations get a simpler version, or a still frame.
- Wide comparisons (plans, features, specs) become tabs or one card per option.
- Large interactive visuals (3D models, maps, diagrams) become an image with one control to open the full version.
- Multi-column layouts stack in reading order.

## Layout Stability
The layout stays put when content loads, changes, or moves:
- Reserve space for anything that arrives late: images and video by their dimensions, and loading content with skeletons the same size as what replaces them.
- Never insert content above what the user is reading or about to click. Add it below, or announce it ("3 new posts") and let the user choose to load it.
- Use fallback fonts adjusted to the real font's size (`size-adjust` and the other `@font-face` metric overrides), so text doesn't shift when the font loads.
- Numbers that change in place have a fixed width, with tabular numbers.
- Banners, notices, and toasts overlay the page instead of pushing it down.
- **[Web]** Cumulative Layout Shift stays in the "good" range (see `web-developer-checklist.md`).

## Hero Sections
- Spacing between hero elements is in `spacing.md`.
- A clear order: the H1 is the largest text on the page, then the tagline, then one or two buttons, then the visual (below or beside the text).

## Settings
- Use progressive disclosure: common settings first, grouped by topic, and advanced settings behind an "Advanced" section that expands.

## Main Action Placement in Apps
- In apps (not websites), the main action button stays in the same place on every screen of the same kind, as long as that fits the screen's layout: such as the top right of the page header on desktop, and a sticky bottom bar or floating button on phones.
- Follow the platform's convention for where that is, and never move the main action between similar screens.

## Element Placement

| Element | Standard place |
|---|---|
| Logo | Top left |
| Search | Header (center or right); in dashboards, the top bar |
| Cart | Top right |
| Account and sign-in | Top right; the account menu holds profile, settings, billing, and sign out |
| Notifications | Next to the account menu |
| Theme toggle | Right edge of the navbar, after the call to action |
| Accessibility options | Account section under "Appearance and accessibility" when signed in; on public sites, an "Accessibility" page linked from the bottom right of the footer |
| Settings | Account menu, opening the account section |
| Help and FAQ | Footer and account menu |
| Legal links and copyright | Bottom of the footer |
| Cookie settings | Footer |
| Primary page action | Top right of the page header in apps; below the hero copy on marketing pages |
| Form submit button | Below the last field, aligned with the fields |
| Destructive actions | Last in their group, separated from safe actions, with confirmation |
| Back navigation | Top left |

## Common Pages
- Recommend a FAQ page for any application that may benefit from one (products, services, pricing, accounts, bookings). Answers come from the builder or are clearly marked placeholders.

## Landing Pages
Landing pages are the one place these effects are allowed:
- **An animated background gradient** across the whole page: slow and soft (waves or softly blended color fields), using the accent color's shades and the neutrals. Never gradient blobs, straight-line gradients, or harsh multicolor gradients. It stops with reduced motion.
- **Smooth scrolling** (such as Lenis), as long as keyboard scrolling, anchor links, and the browser's scroll position keep working. It turns off with reduced motion.

**Every landing page and home page** opens with:
- The title (the product or site name, or a short headline) and a short tagline.
- One or two buttons below them, such as a primary "Buy now" and a secondary "See features." Two is the maximum.
- A grand visual the user can look at, even when the product isn't physical: a product photo, a screenshot or device mockup of the app, or an animated or interactive visual that shows what the product does. It follows the image rules in `icons-and-media.md`, so no AI-generated images unless the user asks.

**Physical products** follow the style of a new phone or laptop launch page:
- The opening shows a large picture of the product as its grand visual.
- Scrolling then presents each part or feature of the product in turn.
- On small screens, where scroll-driven animation may not work well, the feature sections stack instead (see Small-Screen Alternatives).

