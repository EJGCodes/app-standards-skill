---
name: professional-application-standards
description: Design, UX, writing, accessibility, SEO, legal, security, sign-in, and performance standards for building, editing, or reviewing any website, web app, or software application. Use whenever creating or changing an application's interface, content, accounts, or backend, including landing pages, dashboards, SaaS products, admin tools, desktop and mobile apps, even if the user does not mention standards or quality. Does not apply to in-game UIs.
metadata:
  version: 2.3
---

# Professional Application Standards

These rules keep applications professional, secure, and clean, and avoid the common pitfalls of AI-built sites. Apply them to every website, web application, or software application you build, edit, or review. This file holds the key rules. The reference files hold the details, and each must be read at the moment the table below names.

## How to Apply This Skill

**Precedence.** Explicit user instructions come first. Any rule in this skill may be set aside when the user asks for something that breaks it: mention the conflict once, follow the user, and record the exception in `.app-standards.json` so the lint stops flagging it. This skill comes second. Other design guidance (general frontend or artifact design skills) comes third; where it suggests something this skill bans, this skill wins.

**Scope.** Every type of web or software application: websites, web apps, desktop apps, and mobile apps. Not in-game UIs (HUDs, menus inside a game, in-game stores). Everything around a game is included: its website, launcher, account system, admin tools, and analytics dashboards.

**Applicability tags.** A tagged rule applies only when its trigger is true. Untagged rules always apply. Never add a feature only to satisfy a rule.
- **[Accounts]**: sign-up, login, or user profiles.
- **[Data]**: personal data, or non-essential cookies or trackers.
- **[Payments]**: anything can be purchased.
- **[Trials]**: a free trial, with or without a card.
- **[Uploads]**: users can upload files.
- **[Messaging]**: the build sends email or text messages.
- **[Backend]**: a server, database, or API.
- **[Public]**: publicly accessible pages, or public user content.
- **[Web]**: runs in a browser. Native apps skip these rules.

**Writing scope.** The writing rules (Section 7) apply to everything you create in the application: visible content, code comments, commit messages, READMEs, documentation, email templates, and legal pages. They don't apply to your delivery summary or chat messages.

**Each rule lives in one place.** Sections cross-reference each other instead of repeating rules.

### Reference Files

| File | Read before |
|---|---|
| `references/workflow.md` | Starting any build: project setup, frontend and hosting, native apps, existing projects, plugin tools, verification, and the delivery summary |
| `references/visual-style.md` | Choosing colors, or styling any surface, border, badge, or effect |
| `references/typography.md` | Choosing any font, or styling any text or title |
| `references/layout-patterns.md` | Laying out any page or app shell, or a landing page |
| `references/icons-and-media.md` | Adding any icon, logo, image, video, or chart |
| `references/ux-patterns.md` | Building loading states, interactions, motion, notices, flows, or error handling |
| `references/forms-and-data.md` | Building any form, input, data display, or database schema |
| `references/writing.md` | Writing any content, labels, messages, or emails |
| `references/navigation.md` | Building a navbar, mobile menu, dropdown, footer, or breadcrumbs |
| `references/accessibility-and-theming.md` | Building any page, control, or theme |
| `references/legal-and-privacy.md` | Building legal pages, cookie consent, deletion, messaging, or analytics |
| `references/trials-and-subscriptions.md` | Building a free trial, a subscription, or any plan that renews automatically |
| `references/security.md` | Building any backend, authentication, session, or data storage |
| `references/accounts-and-onboarding.md` | Building sign-up, sign-in, onboarding, or account pages |
| `references/components.md` | Building buttons, cards, bento grids, timelines, tooltips, or download buttons |
| `references/web-developer-checklist.md` | Building any [Web] project |
| `references/testing-tools.md` | Testing performance, accessibility, or security |
| `references/verification-checklist.md` | Delivering any build |
| `references/audit-and-fix.md` | Auditing a project or fixing audit findings |
| `references/project-file.md` | Reading or writing `.app-standards.json` |
| `references/launch-task-guide.md` | Explaining builder launch tasks |

### Every Build
1. Read `references/workflow.md` and follow it: project start questions, setup, and tools.
2. Build to the rules below, reading each reference file when the table says.
3. Verify with `references/verification-checklist.md` (through the `standards-reviewer` agent when available). Never report an unrun check as passed.
4. End with the delivery summary defined in `references/workflow.md`.

When the user asks to audit, review, check, or fix a project against these standards, follow `references/audit-and-fix.md`.

## 1. Color and Visual Style

Read `references/visual-style.md` first.

### Musts
- One main color and its shades, balanced as a general guide at 60% neutral backgrounds, 30% main color surfaces and elements, and 10% accent. Neutrals and status colors don't count as a second color.
- Use the user's brand colors. Without them, offer main color options and let the user choose. Never pick a color scheme without asking.
- Separate layers with borders, tonal shades, spacing, and a solid scrim behind modals. One corner radius scale and one spacing scale (4 or 8 px steps).

### Don'ts
- No shadows of any kind, including subtle ones. Focus rings use `outline`, never `box-shadow`.
- No gradients, gradient blobs, liquid glass, radial orbs, dot grids, or grain textures, except the landing page gradient, soft overlays behind text on images, and loaders (see `references/visual-style.md`).
- No highlighter pills, decorative pills or badges, or colored edge strips on any element.
- No faint, nearly invisible textures or shapes in backgrounds.

## 2. Typography

Read `references/typography.md` first.

### Musts
- One main typeface, two at most: an approved font, the user's font, or one that passes every criterion. Always self-host font files. Never stream fonts from a font service.
- A clear size hierarchy, with text in clean contrast with whatever it sits on.
- Tabular numbers (`font-variant-numeric: tabular-nums`) wherever numbers are compared, aligned, or change in place.
- Monospace only for code, and for codes, keys, and IDs the user must read or copy.

### Don'ts
- No Inter, Geist, Space Grotesk, monospace UI fonts, or any listed lookalike. The system font stack is only a fallback.
- No title longer than one line on typical displays, or two lines on small displays (under 768 px), and never an ellipsis.
- No eyebrow labels (small text or badges above a heading), including on timelines and numbered cards.
- No italics for emphasis, no double-accented phrases, and no orphan words.

## 3. Layout and Responsiveness

Read `references/layout-patterns.md` first.

- Follow the standard layout for the app type and the standard element placement. Any other layout needs the user's approval.
- Every element resizes with the screen and window, using relative units, with consistent spacing and no layout broken by long text.
- Spacing is symmetric: equal space above and below each section, equal margins on the left and right, and the same gap between items horizontally and vertically where that fits the layout.
- No dead space, no horizontal page scroll, and table rows that become cards on mobile.
- Verify at 320, 375, 768, 1024, 1440, and 1920 px, and while resizing between them.

## 4. Icons, Images, and Media

Read `references/icons-and-media.md` first.

### Musts
- Icons come from Font Awesome Free (Classic Solid, Classic Regular, and Brands only), unless the user asks for another set. One set and one main style per project, referenced by name. The theme toggle's Lucide `Sun` and `Moon` are the one exception.
- Brand logos are always the official logo, styled like the other icons outside sign-in buttons.
- Use only the user's logo. Without one, the wordmark is the site name in the main font, with nothing beside it.
- Images are the user's or free-to-use stock, or a clearly marked placeholder. Never visually change an image the builder provides without permission.
- Images, logos, and fonts are separate files: never pasted SVG drawing data or `data:` strings.

### Don'ts
- No emojis as icons, no other icon sets unless the user asks (Lucide, Feather, Heroicons, and similar), and no paid Font Awesome styles.
- No meaningless icons, such as a pulsing circle next to dates.
- No licensed or unapproved media, and no AI-generated media unless requested.
- No decorative charts, stat blocks, or diagrams that exist to look busy.

## 5. Motion, Loading, and Interaction

Read `references/ux-patterns.md` and the interaction state table in `references/components.md` first.

### Musts
- Every interactive element has visible hover, pressed, focus, disabled, and loading states, with more contrast than at rest.
- Prevent double-clicks from creating duplicate actions (IMPORTANT): lock the control, send an idempotency key, and roll back with a clear message if the server refuses. Irreversible actions wait for the server.
- Animate with `transform` and `opacity`, only to show cause and effect or for deliberate delight. Never `transition: all`. Respect reduced motion.
- Anything that changes state or content because of a user action animates (IMPORTANT): checkboxes, switches, the theme change, tabs, and content swaps. Opening and closing (or on and off) use the same type of animation at the same speed.
- Loaders follow the timing rules, view state lives in the URL, and every gesture has a click, tap, and keyboard alternative with 44×44 px tap targets.

### Don'ts
- No looping arrow loaders, and no thin bar along the top edge of the page for any purpose.
- No popups, modals, or prompts on page load, except the allowed notices. One-time feature introductions and non-invasive popups after the page has loaded follow `references/ux-patterns.md`.
- No dark or harmful UX patterns.

## 6. Forms and Input

Read `references/forms-and-data.md` first.

- Follow its input table for every field, with a visible label, text of at least 16 px, and placeholders that show an example format without an ellipsis.
- Accept every correct way of typing a value, trim stray spaces, never block keystrokes, and normalize on the server.
- Validate when a field is left, never on untouched fields. Never disable submit in advance; on submit, show errors beside their fields and focus the first.
- Follow its rules for Enter, search timing, passwords, dates, age, and uploads.

## 7. Writing and Content

Read `references/writing.md` first.

### Musts
- All content is truthful about the site. When real content isn't available, use clearly marked placeholders.
- Every call to action, button, and instruction says exactly what to do or what happens next. Actions use buttons, not links in a sentence.
- Every message says what happened and the next step, in a positive tone.
- The Oxford comma, curly quotes, title case for footer section titles and navbar labels, and proper punctuation in titles.

### Don'ts
- No em dashes, en dashes used as dashes, or spaced hyphens used as dashes.
- No separator characters between inline items (middle dot, bullet, vertical bar).
- No vague or dramatic section titles (such as "Why it matters"), and no numbers in section titles.
- No clichés, banned calls to action ("Get Started," "Learn More"), or padded content.
- No raw error codes or stack traces shown to users.
- No fake reviews, testimonials, user counts, logos, statistics, or other unsupported claims.

## 8. Navigation, Structure, and Search

Read `references/navigation.md` and `references/web-developer-checklist.md` first.

- A navbar in the standard order and spacing (links centered by default, the theme toggle at the right edge), a mobile menu panel, a logo linking home (or to the dashboard when signed in), and a working footer with an automatic copyright year.
- Link text matches its destination and makes sense alone. New-tab links follow the link rules.
- Custom 404, 500, and **[Backend]** 503 pages, with real status codes.
- Page titles in the form "Site Name - Page Name."
- **[Web]** Clean, extension-free URLs without trailing slashes, canonical tags, accurate meta descriptions, real `<a href>` links, and `noindex` on private pages.
- **[Web] [Public]** JSON-LD (never microdata), Open Graph tags, a sitemap, robots.txt, and humans.txt. Never put placeholders in machine-readable data.
- Choose the starting language from browser settings, never by IP address, with a visible way to change it.

## 9. Accessibility and Theming

Read `references/accessibility-and-theming.md` first.

- Contrast meets WCAG 2.2 AA and passes APCA checks for text. High-contrast mode meets AAA. Never convey information by color alone.
- Full keyboard access in visual order, with a visible solid focus outline on every focusable element. Nothing works only on hover.
- Semantic HTML before ARIA, landmarks, ordered headings, a skip link, alt text, and `lang`.
- Support screen readers, 400% zoom, voice control, and translation tools.
- Accessibility options in the standard places, never a floating accessibility widget.
- Light mode by default, regardless of the device's setting, unless the builder asks for dark. The other theme is always available through the navbar toggle, and switching fades the colors smoothly.

## 10. Legal, Privacy, and Compliance

Read `references/legal-and-privacy.md` first.

- **[Data]** A privacy policy, terms of service, and a data deletion system. **[Web] [Data]** A cookie policy and consent banner with per-category toggles whenever non-essential cookies are used. **[Payments]** A refund policy and the full total shown before paying.
- Legal pages contain only confirmed details. Never invent names, addresses, jurisdictions, retention periods, or services.
- Collect only the data a feature requires.
- **[Messaging]** One-click unsubscribe in every message. **[Accounts] [Messaging]** A production email setup for account emails.
- **[Trials] [Payments]** Read `references/trials-and-subscriptions.md` first. Disclose the price, renewal terms, and how to cancel before taking payment details, track trials on the server, and recommend collecting a card.

## 11. Security

Read `references/security.md` first.

- **[Backend]** Supabase by default, with row-level security on every table. Logged-out visitors can't reach any account data.
- Authentication and authorization on every API endpoint, secrets on the server, server-side authority, and server-protected admin routes.
- Rate limits everywhere possible, strictest on sign-in, sign-up, password reset, forms, and external API calls.
- Sanitize user content, encode output, and never render user HTML without DOMPurify. Protect against CSRF.
- HttpOnly, Secure, SameSite session cookies over HTTPS. Never expose user data or tokens in browser storage, URLs, page source or logs.
- **[Web]** A strict Content-Security-Policy and the full security header set.
- Cover the OWASP Top 10, scan dependencies and secrets, and ship nothing on the Never Ship list.

## 12. Performance and Reliability

- Handle failures cleanly with limited retries, no fixable console errors, no memory leaks, and a clear offline message (details in `references/ux-patterns.md`).
- **[Web]** PageSpeed or Lighthouse scores of 90+ (SEO on indexable public pages), Core Web Vitals in the "good" range, and at most 170 KB of first-party initial JavaScript (techniques in `references/web-developer-checklist.md`).
- **[Backend]** Create, update, and delete requests finish in under 500 ms.
- **[Accounts]** Sessions follow the idle timeouts and logout rules in `references/security.md`.

## 13. Web Compatibility and Delivery

Read `references/web-developer-checklist.md` first. All rules here are **[Web]**.

- Support the last two versions of every major browser on every major platform, with feature detection and fallbacks, never browser sniffing.
- **[Public]** Public pages work with clean formatting when JavaScript fails.
- The standard viewport meta tag on every page. Never disable zoom.
- Print styles on every page, and dedicated print layouts for receipts, invoices, tickets and legal pages.
- Correct caching and security headers, a full favicon set, and a valid Vercel configuration.

## 14. Accounts, Sign-In, and Onboarding

Read `references/accounts-and-onboarding.md` first. All rules here are **[Accounts]**.

- Email and password sign-in plus the provider sign-ins that fit the app type, with official provider buttons.
- Passwords of 12 or more characters with a capital letter, number and symbol, checked against breached passwords. Two-factor authentication offered in every app, and required for admins and sensitive data.
- Sign-in, sign-up, and reset never reveal whether an account exists.
- Interactive onboarding that asks only what's needed, a dedicated account section with data download and deletion, and cancelling or deleting in no more steps than signing up.

## 15. Components

Read `references/components.md` first.

- Cards only for collections of separate items. Most cards include a visual, never a tilted or animated icon. Cards in a group match in structure, height, and button placement, and cards that aren't clickable don't animate on hover.
- Grids of cards never leave an empty space where a card could go, and never stretch a card to fill one.
- Popouts from a screen corner sit flush against the nearest screen edges.
- Break up large blocks of text with bento grids and visuals. A page that is mostly a timeline or a list of steps uses a card for each step.
- Downloads use a button with a download icon and a label naming the file and format, without the size.
- Inline help first. Tooltips only for short hints and icon-button names, on hover and focus, with a touch equivalent, never the HTML `title` attribute.
