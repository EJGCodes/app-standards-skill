# Lint checks

The lint script runs after every file Claude edits and reports possible rule violations back to Claude. It never blocks an edit or changes a file.

| ID | What it flags |
|---|---|
| `banned-font` | Inter, Geist, Space Grotesk, and fonts that look like them |
| `shadow` | Box, text, and drop shadows, including Tailwind shadow and ring classes |
| `gradient` | CSS gradients and Tailwind gradient classes, skipping loaders |
| `icon-set` | Banned icon sources only: Lucide, and paid Font Awesome styles, packages, or Kit scripts. Other icon sets aren’t flagged |
| `font-stream` | Fonts loaded from a font service such as Google Fonts, Adobe Fonts, or Bunny Fonts instead of self-hosted files |
| `icon-bundle` | The full Font Awesome stylesheet, Font Awesome from a CDN, the Tabler webfont, and Tabler or Solar from a CDN |
| `dash` | Em dashes, and en dashes used as dashes |
| `zoom-disabled` | `user-scalable=no` or `maximum-scale=1` |
| `unsafe-html` | `innerHTML`, `dangerouslySetInnerHTML`, `v-html`, `eval`, and similar, without sanitization |
| `sensitive-storage` | Tokens or user data written to localStorage or sessionStorage |
| `csp-unsafe` | `'unsafe-inline'` or `'unsafe-eval'` for scripts |
| `number-input` | `type="number"` on ZIP, phone, card, or code fields |
| `separator` | Middle dots and bullets used to separate inline items |
| `vague-title` | Section titles such as “Why it matters” or “The bottom line” |
| `encoded-asset` | Images or fonts encoded into the code as `data:` strings, and pasted SVG icon drawings |
| `vercel-config` | A `vercel.json` that isn’t valid JSON, lacks the `$schema` line, or uses legacy properties |
| `transition-all` | `transition: all`, which animates properties that were never meant to move |
| `pastel-card` | Pastel or tinted card backgrounds: unprefixed Tailwind `bg-<color>-50` to `-200` (or a light tinted `bg-[#hex]`) on rounded boxes with a border, padding, or shadow, and light tinted background colors in CSS rules for cards. Neutral grays and fully rounded tags aren’t flagged |
| `not-contrast` | “X, not Y” and “X beats Y” lines in page text. Reads only visible text, and skips code blocks, comments, and developer docs |
| `temporary-content` | Temporary values still marked `app-standards: temporary`, as a reminder to replace them before launch |
| `input-font-size` | Input, textarea, and select text smaller than 16px: CSS font sizes inside rules for those elements, and unprefixed Tailwind `text-xs`, `text-sm`, or small `text-[Npx]` classes on those tags |
| `button-ellipsis` | Button labels ending with an ellipsis (`…` or `...`), such as “Import file…” |
| `title-tooltip` | The HTML `title` attribute used as a tooltip. Runs only when the project file sets `"kind": "app"`, since websites use browser tooltips |
| `outline-removed` | A removed focus outline, which needs a visible replacement |
| `public-secret` | Secret-looking names in frontend environment variables (`NEXT_PUBLIC_`, `VITE_`, and similar, except publishable keys), and secret key values in code |
| `unicode-icon` | Unicode characters such as ✓, ×, and → used as icons in buttons, links, and controls |
| `invisible-char` | Invisible characters: zero-width characters, direction overrides, and Unicode tag characters (emoji sequences are allowed) |
| `uneven-spacing` | Different top and bottom, or left and right, padding or margin on one element, different horizontal and vertical gaps, and CSS shorthands with uneven sides (`auto` and variables are skipped) |

## What the hook skips

The hook skips `node_modules`, build output, lockfiles, and minified files. The writing checks (`dash`, `separator`, `vague-title`, and `not-contrast`) also skip changelogs, READMEs, contributing guides, the `docs/` folder, and comment lines in code, since the writing rules cover only content in the site or app. It sees only the files Claude writes with its edit tools, so files created through shell commands are left to the reviewer at the end of the build. Checks that would go off constantly during normal work, such as clichés, `console.log`, and button wording, are also left to the reviewer.

## The end-of-turn check

Five checks are stricter: `dash`, `separator`, `banned-font`, `encoded-asset`, and `vague-title`. If any of them remain in files Claude changed during a turn, Claude has to fix them, or record an exception you approved, before it can finish. After two attempts the check lets the turn end, and the build summary lists whatever is still open.

## Scanning a whole project

From a terminal, in the repository folder:

```bash
node plugin/app-standards/skills/standards/scripts/lint.js --scan path/to/project
```

The sample page in [examples/lint-demo](../examples/lint-demo/index.html) is the file scanned in the README’s demo.
