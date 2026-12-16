# Project File

Read this before reading or writing `.app-standards.json`. The file lives in the project root. The new-app command creates it (see `platforms.md`); the lint hook, the reviewer agent, and every later session read it.

## Format

```json
{
  "schemaVersion": 1,
  "kind": "website",
  "appType": "professional",
  "platforms": ["web"],
  "tags": ["Web", "Public", "Accounts", "Backend", "Data", "Messaging"],
  "sensitiveData": false,
  "frontend": "Next.js",
  "host": "Vercel",
  "backend": "Supabase",
  "iconSet": "font-awesome-free",
  "regions": ["United States"],
  "legalDetails": "pending",
  "brand": {
    "accentColor": "user-chosen",
    "logo": "provided",
    "favicon": "placeholder",
    "defaultTheme": "light"
  },
  "exceptions": [
    {
      "rule": "banned-font",
      "value": "Inter",
      "reason": "User asked for Inter to match their existing brand",
      "date": "2026-10-21"
    }
  ]
}
```

## Fields

| Field | Values | Meaning |
|---|---|---|
| `schemaVersion` | `1` | Format version of this file |
| `kind` | `"website"` or `"app"` | Websites present content (marketing sites, blogs, portfolios, documentation). Apps are used to do things, and `"app"` covers web apps (dashboards, SaaS products, admin tools, anything people sign in to work in) as well as desktop and mobile apps. Decides tooltips (browser tooltips on websites, custom tooltips in apps) and the app-only rules, such as main action placement |
| `appType` | `"professional"` or `"creative"` | Decides the icon treatment, 404 tone, and session length |
| `iconSet` | `"font-awesome-free"` (default), `"tabler"`, `"solar"`, `"sf-symbols"` (native iOS), `"material-symbols"` (native Android), or another set's name | The project's one icon set. Solar projects also need the footer credit (see `icons-and-media.md`). Web projects use Tabler's `Sun` and `Moon` for the theme toggle whatever the set |
| `platforms` | Any of `"web"`, `"desktop"`, `"ios"`, `"android"` | Where the application runs |
| `tags` | Any of `"Accounts"`, `"Data"`, `"Payments"`, `"Trials"`, `"Uploads"`, `"Messaging"`, `"Backend"`, `"Public"`, `"Web"`, `"MCP"` | Applicability tags that are true for this project |
| `trial` | `{ "cardRequired": true, "lengthDays": 14, "priceAfter": "$12 per month" }` | **[Trials]** The trial setup. Present only when the app offers a trial |
| `sensitiveData` | `true` or `false` | Health, financial, precise location, government ID, or anything involving minors |
| `frontend` | Framework name | The chosen frontend |
| `host` | Host name | The chosen host (Vercel by default) |
| `backend` | Backend name | The chosen backend (Supabase by default) |
| `regions` | List of countries or regions | Decides legal content and minimum age |
| `legalDetails` | `"provided"`, `"pending"`, or `"declined"` | Whether the builder has answered the legal questions. When `"pending"`, ask again after the first build |
| `brand.accentColor` | `"user-chosen"` or `"ai-chosen"` (older files may say `"claude-chosen"`, which means the same) | Whether the user picked the accent color. `"ai-chosen"` means the user didn't answer, so offer the options again at the next chance |
| `brand.logo` | `"provided"` or `"text"` | Whether the header uses the user's logo or the site name as text |
| `brand.favicon` | `"provided"` or `"placeholder"` | Whether the favicon is the user's or a generic placeholder |
| `brand.defaultTheme` | `"light"` or `"dark"` | The theme shown on first visit. Light unless the builder asked for dark; the other theme is always available |
| `exceptions` | List | Rule exceptions the user explicitly approved |

Never store legal business details, personal information, or secrets in this file. Legal details go directly into the legal pages.

Whenever this file holds exceptions, add `.app-standards.json` to the project's `.gitignore`, so the exceptions stay out of the repository.

Audit findings and fix progress are kept separately, in `.app-standards/audit.json` (see `audit-and-fix.md`). That folder is listed in `.gitignore`.

## Without a Project File
When there's no `.app-standards.json`, work out the project type from the code and the user's description using the criteria below. Then confirm `kind`, `appType`, `platforms`, and the tags with the user (with the question tool where available) before applying any rules, and save the confirmed values to a new `.app-standards.json`, saying so in one line. When nobody can answer, such as in a scheduled run, state your guesses at the top of the report, mark them as guesses, and don't save them.

### Kind
- **Website:** most pages present content (marketing pages, a blog, a portfolio, documentation), visitors can use it without signing in, and forms are limited to contact, newsletter, or search.
- **App:** people use it to do something: they sign in, create or edit their own data, or work in dashboards, editors, settings, or multi-step tools. Every desktop and mobile app is an app, and so is any web app (SaaS products, admin tools, dashboards).
- A product with a marketing site and a signed-in app is an app; its public pages still follow the [Public] rules.

### App type
- **Creative:** the main purpose is art, design, media, games, entertainment, or personal expression (see Creative Applications in `workflow.md`).
- **Professional:** everything else, including tools for creative work that are used for business (a project tracker for a design agency is professional).

### Platforms
- **web:** runs in a browser (HTML pages, a web framework such as Next.js, Vite, or Astro).
- **desktop:** a Qt, Electron, or Tauri project, or other native desktop code.
- **ios:** an Xcode project, or Swift or SwiftUI code.
- **android:** a Gradle project, or Kotlin or Jetpack Compose code.

### Tags
| Tag | Signs in the project |
|---|---|
| Accounts | A sign-in library or auth provider (Supabase Auth, Auth.js, Clerk), or sign-up, login, or profile pages |
| Data | A database or ORM storing personal data, analytics or tracking scripts, or cookies beyond the essential ones |
| Payments | Stripe or another payment library, checkout or pricing pages with a buy button, or in-app purchases |
| Trials | Trial periods in the pricing or billing code, or "free trial" in the content |
| Uploads | File inputs that send files to the server, or a storage bucket for user files |
| Messaging | An email or text message service (Resend, SendGrid, Twilio), or email templates |
| Backend | Server routes, API endpoints, a database, or server functions |
| Public | Pages anyone can reach without signing in, or user content that others can see |
| Web | Runs in a browser |
| MCP | An MCP server SDK, or code that exposes tools for AI clients |

## Exceptions

Each exception has:
- `rule`: a lint check ID from the table below, or a short name of the SKILL.md rule (such as `"single-accent-color"`).
- `value` (optional): limits the exception to one value, such as a font name. Without it, the whole rule is excepted.
- `paths` (optional): limits the exception to files whose path starts with one of these prefixes, relative to the project root.
- `reason`: what the user asked for, in plain words.
- `date`: when the user approved it.

Record an exception only when the user explicitly asks for something a rule bans. Never add one to silence a flag on your own.

## Lint Check IDs

| ID | What it flags |
|---|---|
| `banned-font` | Inter, Geist, Space Grotesk, and their lookalikes in font declarations and imports |
| `shadow` | Box, text, and drop shadows, including Tailwind shadow and ring classes (focus rings use `outline`) |
| `gradient` | CSS gradients and Tailwind gradient classes. Lines that mention skeletons, shimmer, loaders, or spinners are skipped; soft overlays behind text on images and the landing page gradient are flagged for review and recorded as exceptions when approved |
| `icon-set` | Banned icon sources only: Lucide (packages, imports, and CDN links), and paid Font Awesome styles, packages, and Kit scripts. Other icon sets aren't flagged |
| `font-stream` | Fonts loaded from a font service (Google Fonts, Adobe Fonts, Bunny Fonts, Fontshare, and similar) instead of self-hosted files. including Material Symbols loaded from Google Fonts |
| `icon-bundle` | The full Font Awesome stylesheet, Font Awesome from a CDN, the Tabler webfont, and Tabler or Solar loaded from a CDN or the Iconify online API |
| `dash` | Em dashes, and en dashes used as dashes |
| `zoom-disabled` | `user-scalable=no` or `maximum-scale=1` |
| `unsafe-html` | `innerHTML`, `dangerouslySetInnerHTML`, `v-html`, `{@html}`, `set:html`, `eval`, and similar, without visible sanitization |
| `sensitive-storage` | Tokens or user data written to localStorage or sessionStorage |
| `csp-unsafe` | `'unsafe-inline'` or `'unsafe-eval'` in a script source |
| `number-input` | `type="number"` on ZIP, phone, card, code, or PIN fields |
| `separator` | Middle dots, bullets, and dot operators used as inline separators, including their HTML entities |
| `vague-title` | Banned vague or dramatic section titles in headings |
| `encoded-asset` | Images or fonts encoded as `data:` strings, and pasted SVG icon drawing data |
| `vercel-config` | A `vercel.json` that is not valid JSON, lacks the `$schema` line, or uses legacy properties |
| `transition-all` | `transition: all` or `transition-property: all` |
| `pastel-card` | Pastel or tinted card backgrounds: unprefixed Tailwind `bg-<color>-50` to `-200` (or a light tinted `bg-[#hex]`) on rounded boxes with a border, padding, or shadow, and light tinted background colors in CSS rules for cards. Neutral grays and fully rounded tags aren’t flagged |
| `not-contrast` | “X, not Y” and “X beats Y” lines in page text. Reads only visible text, and skips code blocks, comments, and developer docs |
| `temporary-content` | Temporary values still marked `app-standards: temporary`, as a reminder to replace them before launch |
| `input-font-size` | Input, textarea, and select text smaller than 16px: CSS font sizes inside rules for those elements, and unprefixed Tailwind `text-xs`, `text-sm`, or small `text-[Npx]` classes on those tags |
| `button-ellipsis` | Button labels ending with an ellipsis (`…` or `...`), such as "Import file…" |
| `title-tooltip` | The HTML `title` attribute used as a tooltip. Runs only when the project file sets `"kind": "app"`, since websites use browser tooltips |
| `outline-removed` | `outline: none` or `outline: 0`, which needs a visible `:focus-visible` replacement |
| `public-secret` | Secret-looking names in frontend environment variables (`NEXT_PUBLIC_`, `VITE_`, and similar, except publishable keys), and secret key values in code |
| `unicode-icon` | Unicode characters such as ✓, ×, and → used as icons in buttons, links, and controls |
| `invisible-char` | Invisible characters: zero-width characters, direction overrides, and Unicode tag characters (emoji sequences are allowed) |
| `uneven-spacing` | Different top and bottom, or left and right, padding or margin on one element, different horizontal and vertical gaps, and CSS shorthands with uneven sides (`auto` and variables are skipped) |

The end-of-turn check requires fixes for `dash`, `separator`, `banned-font`, `encoded-asset`, and `vague-title` in files changed during the turn. All other checks only flag.
