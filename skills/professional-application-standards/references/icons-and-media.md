# Icons, Images, and Media

Read this before adding any icon, logo, image, video, or chart.

## Logo and Wordmark
- Use only the user's logo. Never invent, generate, or borrow one.
- Without a logo, the wordmark is the site name set as text in the site's main font, with nothing beside it: no icon, symbol, or placeholder graphic.
- The wordmark looks the same everywhere it appears (navbar, footer, sign-in pages, emails): same text, font, weight, and color treatment.
- Without a favicon, use a generic neutral placeholder and list it under Content sources in the delivery summary.
- A logo the user provides as an SVG file is used as that file, not pasted inline.

## Icons

### Icon set
Three recommended sets, in this order:
1. **Font Awesome Free** (version 7; check the current docs), the default for every application, professional and creative alike.
2. **Tabler Icons**, when the user wants different icons but doesn't name a set.
3. **Solar**, when the user wants a softer, rounder look, or two-tone icons.

- Record the choice in the project file's `iconSet` field (`"font-awesome-free"`, `"tabler"`, `"solar"`, or for native apps `"sf-symbols"` and `"material-symbols"`), and use that one set for the whole project.
- Other sets are allowed when the user asks for one or the project already uses one. They aren't recommended, but they aren't banned either.
- **Banned:** Lucide, the paid Font Awesome styles below, emojis, and Unicode characters used as icons.
- The theme toggle always uses Tabler's `Sun` and `Moon`, whatever the project's set (see `accessibility-and-theming.md`). Native iOS and Android apps are the exception and use their platform icons (see Native apps).

### Native apps
Native mobile apps use their platform's own icons instead, so they feel at home on the device:
- **iOS:** Apple's **SF Symbols**. Match each symbol's weight to the text beside it, use the monochrome or hierarchical rendering modes, and use the filled variant for the selected tab bar item. SF Symbols may only be used in apps for Apple platforms.
- **Android:** Google's **Material Symbols**, in the Outlined style, with the filled version for selected and active states. Add only the icons used, as vector assets.
- Desktop apps (Qt) and every web project use the three sets above.
- Brand logos still follow the brand logo rules below.

### Font Awesome Free
- Use only the Free styles: **Classic Solid**, **Classic Regular**, and **Brands**. Never Light, Thin, Duotone, Sharp, Sharp Duotone, or the Pro+ packs, which need a paid license and don't render without one.

| Style | Classes | Coverage | Use |
|---|---|---|---|
| Classic Solid | `fa-solid` | About 1,400 icons, the full set | The main style for every project |
| Classic Regular | `fa-regular` | About 170 icons | The unselected half of on/off pairs; the main style only where every icon needed exists in it |
| Brands | `fa-brands` | About 570 company logos | Brand logos outside sign-in buttons |

### Tabler Icons
- About 6,900 icons under the MIT license: Outline (the default, drawn with a 2 px line on a 24 px grid) and Filled.
- Outline plays the role of Font Awesome Regular and Filled the role of Solid. Use one line width across the whole project.
- Tabler includes brand icons (`brand-github` and similar) for brand logos outside sign-in buttons.

### Solar
- About 1,700 icons by 480 Design, each in six styles. Use **Linear** (the default, like Font Awesome Regular) and **Bold** (like Solid). Use **Line Duotone** and **Bold Duotone** only when the user asks, since they add a second shade to every icon. Never Broken or Outline.
- **Credit is required** (CC BY 4.0): show "Icons by Solar (480 Design)" in the footer, linked to the license, and add the same credit to `humans.txt`. Native apps put it in their About or Acknowledgments screen.
- **Templates and UI kits:** 480 Design's terms don't allow Solar in a template, theme, or UI kit made for sale or distribution without their permission. For those projects, use Font Awesome, then Tabler. If the user asks for Solar anyway, explain why it can't be used there and offer those two instead.
- Solar has no brand icons, so Solar projects use each brand's official logo file.

### Style by app type
With only the Free styles, the main difference between app types is how icons are colored, sized, and framed.

| App type | Font Awesome | Tabler | Solar | Treatment |
|---|---|---|---|---|
| Business, SaaS, dashboards, admin tools, developer tools | Solid | Outline | Linear | Neutral text color, 16 to 20 px, beside text labels |
| Finance, health, and other sensitive-data apps | Solid | Outline | Linear | Neutral color, 16 to 20 px. Status icons use the semantic colors and always sit with text |
| E-commerce and consumer apps | Solid | Outline, Filled for active states | Linear, Bold for active states | Neutral at rest; active, selected, and added states (cart, wishlist) in the accent color |
| Portfolios, editorial, and luxury brands | Regular, if every icon needed exists in Regular; otherwise Solid | Outline with a thinner line (1.5 px) | Linear | Neutral, used sparingly, a little larger (20 to 24 px) |
| Creative, media, and entertainment apps (including game websites) | Solid | Filled | Bold, or Bold Duotone when asked | Accent color allowed, and feature icons may sit in a tonal rounded square |
| Playful, kids', and community apps | Solid | Filled | Bold, or Bold Duotone when asked | Larger (24 px and up), accent color, and feature icons in a tonal rounded square |

### Style rules
- One main style per project. A second style (Regular with Solid, Outline with Filled, or Linear with Bold) is used alongside the main one only for on/off pairs where both versions exist, such as an outline heart that turns solid when selected, a star or a bookmark.
- Before choosing Regular as the main style, check that every icon the project needs exists in Free Regular. If any is missing, use Solid for everything.
- Icon colors come from the accent color's shades, the neutrals, and the semantic status colors, so the one-accent-color rule still holds.
- Every icon has a meaning. No meaningless icons, such as a pulsing circle next to dates.
- Every icon in one place shares the same size. Icons align with the text beside them.
- Never use emojis as icons.
- Never use a Unicode character as an icon in a button, link, or control: no ✓, ✔, ×, ✕, →, ←, ▶, ▼, ☰, ⋮, or similar. Use the icon set's icon instead, such as `check`, `xmark`, `arrow-right`, `bars`, and `ellipsis-vertical` in Font Awesome, or the matching icons in Tabler and Solar.

### Brand logos
- Always use the brand's official logo, never a redrawn or invented version.
- Official logos are always used in their official places: sign-in buttons, app store badges, payment marks, and anywhere a provider's guidelines require their own assets.
- Outside those places (social links, integration lists, "works with" sections), show the official logo in the same style as the project's other icons: one color matching the surrounding icons, at the same size. Font Awesome Brands and Tabler's brand icons provide official marks in this form. When the set has no icon for the brand, or the project uses Solar, use the brand's own one-color logo file.
- Sign-in buttons (Google, Apple, Microsoft, GitHub, Discord, and others) are the exception: they use each provider's official full-color button assets and wording, following the provider's guidelines (see `accounts-and-onboarding.md`).

### Adding icons to a project
- Install through npm and include only the icons used: `@fortawesome/fontawesome-svg-core` with `@fortawesome/free-solid-svg-icons`, `@fortawesome/free-regular-svg-icons` and `@fortawesome/free-brands-svg-icons`, or the official React or Vue component. Alternatively, self-host a subset of the web font.
- Never load the full stylesheet (`all.min.css`), which ships every icon, and never load Font Awesome from a third-party CDN or hosted Kit script (fonts and assets are self-hosted).
- **Tabler:** install the official package for the framework (`@tabler/icons-react`, `@tabler/icons-vue`, `@tabler/icons-svelte`, and others, or `@tabler/icons` for plain SVG files) and import only the icons used. Never the webfont (`@tabler/icons-webfont`) or a CDN link.
- **Solar:** install the framework package (`@solar-icons/react`, `@solar-icons/vue`, and others) or `@iconify-json/solar` with an offline Iconify component, and import only the icons used. Never a CDN link or the Iconify online API.
- **Theme toggle:** every project installs Tabler's package for its `Sun` and `Moon`, even when the main set is Font Awesome or Solar.
- Reference every icon by name, such as `<i class="fa-solid fa-download" aria-hidden="true"></i>` or the component. Never paste an icon's SVG drawing data (`<path d="...">`) into the code.
- Keep the license comments in the Font Awesome files. Font Awesome Free can be used commercially (icons under CC BY 4.0, fonts under SIL OFL, code under MIT), and those comments provide the required credit.

### Icon accessibility
- Font Awesome 7 hides icons from screen readers by default. With Tabler and Solar, add `aria-hidden="true"` to decorative icons yourself. Leave decorative icons, and icons next to a text label, hidden.
- An icon-only button gets an `aria-label` on the button itself, matching its tooltip.
- An icon that carries meaning on its own (such as a warning icon in a status column) gets a text label, visible or screen-reader-only.

## Images and Media
- Images and media are the user's, or free-to-use stock (no paid license) when none are provided. When none fits, use a neutral, clearly marked placeholder, and list it under Content sources in the delivery summary.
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
