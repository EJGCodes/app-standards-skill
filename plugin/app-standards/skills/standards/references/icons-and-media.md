# Icons, Images, and Media

Read this before adding any icon, logo, image, video, or chart.

## Logo and Wordmark
- Use only the user's logo. Never invent, generate, or borrow one.
- Without a logo, the wordmark is the site name set as text in the site's main font, with nothing beside it: no icon, symbol, or placeholder graphic.
- The wordmark looks the same everywhere it appears (navbar, footer, sign-in pages, emails): same text, font, weight, and color treatment.
- Without a favicon, use a generic neutral placeholder and list it in the delivery summary.
- A logo the user provides as an SVG file is used as that file, not pasted inline.

## Icons

### Icon set
- Use **Font Awesome Free** (version 7) by default for every application, professional and creative alike.
- The theme toggle's Lucide `Sun` and `Moon` are the one exception (see `accessibility-and-theming.md`).
- Use another set (such as Material Symbols) only when the user asks for it. Record the choice in the project file's `iconSet` field, and use that one set for the whole project.
- Use only the Free styles: **Classic Solid**, **Classic Regular**, and **Brands**. Never Light, Thin, Duotone, Sharp, Sharp Duotone, or the Pro+ packs, which need a paid license and don't render without one.

| Style | Classes | Coverage | Use |
|---|---|---|---|
| Classic Solid | `fa-solid` | About 1,400 icons, the full set | The main style for every project |
| Classic Regular | `fa-regular` | About 170 icons | The unselected half of on/off pairs; the main style only where every icon needed exists in it |
| Brands | `fa-brands` | About 570 company logos | Brand logos outside sign-in buttons |

### Style by app type
With only the Free styles, the main difference between app types is how icons are colored, sized, and framed.

| App type | Main style | Treatment |
|---|---|---|
| Business, SaaS, dashboards, admin tools, developer tools | Solid | Neutral text color, 16 to 20 px, beside text labels |
| Finance, health, and other sensitive-data apps | Solid | Neutral color, 16 to 20 px. Status icons use the semantic colors and always sit with text |
| E-commerce and consumer apps | Solid | Neutral at rest; active, selected, and added states (cart, wishlist) in the accent color |
| Portfolios, editorial, and luxury brands | Regular, if every icon needed exists in Regular; otherwise Solid | Neutral, used sparingly, a little larger (20 to 24 px) |
| Creative, media, and entertainment apps (including game websites) | Solid | Accent color allowed, and feature icons may sit in a tonal rounded square |
| Playful, kids', and community apps | Solid | Larger (24 px and up), accent color, and feature icons in a tonal rounded square |

### Style rules
- One main style per project. Regular is used alongside a Solid main style only for on/off pairs where both versions exist, such as an outline heart that turns solid when selected, a star or a bookmark.
- Before choosing Regular as the main style, check that every icon the project needs exists in Free Regular. If any is missing, use Solid for everything.
- Icon colors come from the accent color's shades, the neutrals, and the semantic status colors, so the one-accent-color rule still holds.
- Every icon has a meaning. No meaningless icons, such as a pulsing circle next to dates.
- Every icon in one place shares the same size. Icons align with the text beside them.
- Never use emojis as icons.
- Never use a Unicode character as an icon in a button, link, or control: no ✓, ✔, ×, ✕, →, ←, ▶, ▼, ☰, ⋮, or similar. Use the icon set's icon instead, such as `check`, `xmark`, `arrow-right`, `bars`, and `ellipsis-vertical` in Font Awesome.

### Brand logos
- Always use the brand's official logo, never a redrawn or invented version.
- Outside sign-in buttons (social links, integration lists, "works with" sections), show the official logo in the same style as the project's other icons: one color matching the surrounding icons, at the same size. Font Awesome Brands provides official marks in this form; when it doesn't have the brand, use the brand's own one-color logo file.
- Sign-in buttons (Google, Apple, Microsoft, GitHub, Discord, and others) are the exception: they use each provider's official full-color button assets and wording, following the provider's guidelines (see `accounts-and-onboarding.md`).

### Adding icons to a project
- Install through npm and include only the icons used: `@fortawesome/fontawesome-svg-core` with `@fortawesome/free-solid-svg-icons`, `@fortawesome/free-regular-svg-icons` and `@fortawesome/free-brands-svg-icons`, or the official React or Vue component. Alternatively, self-host a subset of the web font.
- Never load the full stylesheet (`all.min.css`), which ships every icon, and never load Font Awesome from a third-party CDN or hosted Kit script (fonts and assets are self-hosted).
- Reference every icon by name, such as `<i class="fa-solid fa-download" aria-hidden="true"></i>` or the component. Never paste an icon's SVG drawing data (`<path d="...">`) into the code.
- Keep the license comments in the Font Awesome files. Font Awesome Free can be used commercially (icons under CC BY 4.0, fonts under SIL OFL, code under MIT), and those comments provide the required credit.

### Icon accessibility
- Font Awesome 7 hides icons from screen readers by default. Leave decorative icons, and icons next to a text label, hidden.
- An icon-only button gets an `aria-label` on the button itself, matching its tooltip.
- An icon that carries meaning on its own (such as a warning icon in a status column) gets a text label, visible or screen-reader-only.

## Images and Media
- Images and media are the user's, or free-to-use stock (no paid license) when none are provided. When none fits, use a neutral, clearly marked placeholder.
- No licensed or unapproved outside media, and no AI-generated media unless the user asks for it.
- When the user does ask for AI-generated images, label each file as AI-generated with the IPTC `DigitalSourceType` value `trainedAlgorithmicMedia` (use `compositeWithTrainedAlgorithmicMedia` when AI edited a real photo). Google Merchant Center requires this label on product images.
- Add creator and copyright details to image files (IPTC or XMP) only when the builder provides them. Never invent them.
- Give images and video `width` and `height`, and give video a poster image and captions.
- Compress all media (details in `web-developer-checklist.md`).

## Image Files and Editing
- Never change an image the builder provides for the site's content without their permission. Crops, filters, retouching, background removal, and any other change to how it looks need approval first. Compressed, resized, and converted copies for the web (WebP, AVIF, `srcset` sizes) are fine, and the original file stays untouched. Images that the app's own users upload follow the upload and preview rules instead.
- Images, logos, and fonts are always separate files referenced by path. Never encode them into the code as `data:` strings (such as `data:image/png;base64,...`).

## Charts
- Charts show real data, in a chart type that fits it, in the accent's shades with colorblind-friendly contrast.
- No decorative charts, stat blocks ("10k+ users"), or diagrams that exist to look busy.
- No inverted bar charts (bars rising for no reason, to suggest growth).
