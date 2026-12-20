---
name: professional-application-standards
description: Design, UX, writing, accessibility, SEO, legal, security, sign-in, and performance standards for building, editing, or reviewing any website, web app, or software application. Use whenever creating or changing an application's interface, content, accounts, or backend, including landing pages, dashboards, SaaS products, admin tools, desktop and mobile apps, even if the user does not mention standards or quality. Does not apply to in-game UIs.
license: MIT
metadata:
  version: "3.0"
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
- **[MCP]**: the app offers an MCP server that AI tools connect to.

**Writing scope.** The writing rules (Section 7) apply to content that appears in the site or app: visible content, email templates, and legal pages, including Markdown content such as blog posts. They don't apply to changelogs, dev logs, READMEs, commit messages, code comments, developer docs, your delivery summary, or chat messages, unless the user asks.

**Each rule lives in one place.** Sections cross-reference each other instead of repeating rules.

### Reference Files

| File | Read before |
|---|---|
| `references/platforms.md` | Anything else: read it first, every time. It explains the neutral names the rules use for tools (question tool, reviewer agent, lint hook, commands) and what each means on your platform |
| `references/workflow.md` | Starting any build: project setup, the default stack, frontend and hosting, native apps, existing projects, platform tools, verification, and the delivery summary |
| `references/visual-style.md` | Choosing colors, or styling any surface, border, badge, or effect |
| `references/typography.md` | Choosing any font, or styling any text |
| `references/titles-and-headings.md` | Writing or styling any title or heading, or the text around it |
| `references/layout-patterns.md` | Laying out any page or app shell, or a landing page |
| `references/spacing.md` | Setting any margin, padding, or gap |
| `references/icons-and-media.md` | Adding any icon, logo, image, video, or chart |
| `references/ux-patterns.md` | Building loading states, interactions, motion, permission requests, or flows |
| `references/notices-and-toasts.md` | Adding any toast, banner, popup, notice, or edge popout |
| `references/connectivity-and-requests.md` | Building anything that calls a server or API, saves the user's work, or takes payments |
| `references/forms-and-data.md` | Building any form, input, data display, or database schema |
| `references/writing.md` | Writing any content, labels, or messages |
| `references/navigation.md` | Building a navbar, mobile menu, dropdown, footer, or breadcrumbs |
| `references/accessibility-and-theming.md` | Building any page, control, or theme |
| `references/legal-and-privacy.md` | Building legal pages, cookie consent, deletion, or analytics |
| `references/email.md` | Sending any email or text message |
| `references/trials-and-subscriptions.md` | Taking any payment, or building a free trial, a subscription, or any plan that renews automatically |
| `references/security.md` | Building any backend, authentication, session, or data storage |
| `references/accounts-and-onboarding.md` | Building sign-up, sign-in, onboarding, or account pages |
| `references/components.md` | Building buttons, cards, bento grids, timelines, tooltips, or download buttons |
| `references/web-developer-checklist.md` | Building any [Web] project |
| `references/seo.md` | Building any [Public] page: URLs, page titles, structured data, sitemaps, link previews, or articles |
| `references/testing-tools.md` | Testing performance, accessibility, or security |
| `references/verification-checklist.md` | Delivering any build |
| `references/audit-and-fix.md` | Auditing a project or fixing audit findings |
| `references/project-file.md` | Reading or writing `.app-standards.json`, or working out the project type when there isn't one |
| `references/launch-task-guide.md` | Explaining builder launch tasks |

### Every Build
1. Read `references/platforms.md` first.
2. Read `references/workflow.md` and follow it: project start questions, setup, and tools.
3. Build to the rules below, reading each reference file when the table says.
4. Verify with `references/verification-checklist.md` (through the reviewer agent when available). Never report an unrun check as passed, and never estimate a measured value. Confirm third-party package details from the installed package or official docs, never from memory.
5. End with the delivery summary defined in `references/workflow.md`. List any items you're unsure you judged correctly under Items to double-check and ask whether anything looks off. List each unverified check with its reason, then ask the user which ones to check again.

When the user asks to audit, review, check, or fix a project against these standards, read `references/platforms.md` first, then follow `references/audit-and-fix.md`.

## 1. Color and Visual Style

Read `references/visual-style.md` first.

- One main color and its shades, balanced as a general guide at 60% neutrals, 30% main color elements, and 10% accent. Never pastel or pale tinted card backgrounds. Use the user's brand colors, or offer options for them to choose. Never pick a color scheme without asking.
- No shadows of any kind (focus rings use `outline`), and no gradients outside the listed exceptions.
- Curves fit each element: pill-shaped buttons (never a full circle with text), about 8 px inputs, and moderately rounded cards and modals, never everything fully round.
- No liquid glass, radial orbs, dot grids, grain textures, highlighter pills, decorative badges, colored edge strips, or faint background textures.

## 2. Typography

Read `references/typography.md` and `references/titles-and-headings.md` first.

- One main typeface, two at most: an approved font, the user's font, or one that passes every criterion, always self-hosted. Never Inter, Geist, Space Grotesk, monospace UI fonts, or a listed lookalike.
- Tabular numbers wherever numbers are compared, aligned, or change in place.
- Titles fit on one line (two on small screens), with no eyebrow labels, italics for emphasis, double-accented phrases, or orphan words.
- Section and card titles are 2 to 4 words (hero headlines up to 9). No low-value subtitle under a page title, under the app's name in a side menu, or under the title of an app's welcome screen. Only complex sections get supporting text, and it goes at the bottom of the section.

## 3. Layout and Responsiveness

Read `references/layout-patterns.md` and `references/spacing.md` first.

- The standard layout for the app type, unless the user approves another.
- Fully responsive with relative units and symmetric spacing, at the standard breakpoints. No dead space and no horizontal page scroll. Verify at the widths it lists.
- Anything that can't work the same way on a small screen (hover reveals, pinned sections, heavy animations, wide comparisons) gets its own small-screen version.
- The layout stays stable when content loads or changes: reserved space, nothing inserted above what the user is reading, and font fallbacks sized to match. Long text (over three lines) is left-aligned.

## 4. Icons, Images, and Media

Read `references/icons-and-media.md` first.

- Icons come from Font Awesome Free (Classic Solid, Classic Regular, and Brands) by default, then Tabler Icons, then Solar (which needs a footer credit), with Tabler's `Sun` and `Moon` for the theme toggle. Native iOS apps use SF Symbols and native Android apps use Material Symbols. Never Lucide, emojis, Unicode symbols, or paid Font Awesome styles as icons. Official logos stay in their official places, such as sign-in buttons.
- Only the user's logo. Without one, the wordmark is the site name in the main font, with nothing beside it.
- The user's images or free stock, never AI-generated or licensed media unless requested, and never a visual change to the builder's images without permission.
- Image files have descriptive names, stay under their size flags, and carry no location data.
- Images, logos, and fonts are separate files, never pasted SVG drawing data or `data:` strings. No decorative charts or stat blocks.

## 5. Motion, Loading, and Interaction

Read `references/ux-patterns.md`, `references/notices-and-toasts.md`, and the interaction state table in `references/components.md` first.

- Every control has visible hover, pressed, focus, disabled, and loading states.
- Prevent double-clicks from repeating an action: lock the control, send an idempotency key, and roll back with a clear message if the server refuses.
- Handle every content and state change cleanly, with no abrupt jumps in layout. Animate with `transform` and `opacity`, with the same type of animation at the same speed in both directions. Never `transition: all`, and always respect reduced motion.
- No looping arrow loaders, bars along the top edge of the page, popups on page load beyond the allowed notices, or dark patterns.
- Every screen and component has a design for each of its states. After submitting, the user lands on a designed result with a way forward and back, and pressing Back never sends it again.
- Scroll reveals on at most one in three sections, with the animation chosen by content. Uploads and AI generations show progress in numbers.
- Every empty state teaches the first action with one clear button. In apps, the main action stays in the same spot, and a fully quit app reopens on the home screen.
- Text that changes because of a button ("Copied," "Nothing saved yet") sits under that button, in space reserved for it, never in a toast.
- After 30 minutes without interaction, the app returns to the home screen, and every kind of temporary data has a lifetime.

## 6. Forms and Input

Read `references/forms-and-data.md` first.

- Every field follows its input table, with a visible label, text of at least 16 px, the right keyboard, and a length limit enforced on the server.
- Accept every correct format and block only characters that can never be valid. Validate when a field is left, and never disable submit because a form is incomplete (only while loading or submitting, when the page tints and a spinner shows in the middle of the screen).
- An input's explainer text sits below it as one short sentence with no commas. Phone, card, and code numbers are grouped the way people read them, both shown and while typing.
- Form results, especially errors, also show a toast from the top of the screen with a short summary and the next step, while field errors stay beside their fields.
- The first incorrect field shakes briefly on a failed submit, a blocked character, or a wrong code, except with reduced motion.
- Backspace never clears a whole field, and search ignores case, accents, extra spaces, and small typos.
- Never rely on the device's clock for any check.
- Deleting something deletes the data that belongs only to it.
- Forms with more than 8 fields across 2 or more topics are split into expandable sections, several of which can be open at once.

## 7. Writing and Content

Read `references/writing.md` and `references/titles-and-headings.md` first.

- Content is truthful: never fake reviews, testimonials, user counts, logos, or statistics. Before writing facts the user hasn't given, ask whether they want temporary values (marked in the code) or placeholders, and list every fact and placeholder under Content sources in the delivery summary.
- Every button and call to action says exactly what happens, and actions use buttons, not links in a sentence. Every message says what happened and the next step.
- The Oxford comma, curly quotes and apostrophes (including ’90s), the real ellipsis (…) and multiplication sign (×), and title case for footer section titles and navbar labels.
- No em dashes, en dashes, or spaced hyphens used as dashes, and no separator characters (middle dot, bullet, vertical bar) between inline items.
- No vague or dramatic section titles (such as "Why it matters"), numbers in section titles, clichés, banned calls to action ("Get Started," "Learn More"), padded content, or raw error codes.

## 8. Navigation, Structure, and Search

Read `references/navigation.md`, `references/web-developer-checklist.md`, and `references/seo.md` first.

- The standard navbar order and spacing, a mobile menu panel, a logo linking home, and a working footer.
- A "go back" link always sits at the top left of the content, above the page title.
- Link text that matches its destination, custom error pages with real status codes, and page titles in the form "Site Name - Page Name," with a one- or two-word page name.
- **[Web]** Clean URLs, canonical tags, meta descriptions of one or two sentences, and real `<a href>` links. **[Web] [Public]** JSON-LD, Open Graph tags with a clean preview image made for sharing, a sitemap, robots.txt, and humans.txt.
- The starting language comes from browser settings, never the IP address.
- Articles show a real author only when the user names one, published and updated dates, and a table of contents when long. No `llms.txt` or AI-specific files for Google, which uses the normal SEO rules for AI search.

## 9. Accessibility and Theming

Read `references/accessibility-and-theming.md` first.

- WCAG 2.2 AA contrast that also passes APCA, AAA in high-contrast mode, and never color alone.
- Full keyboard access with a visible solid focus outline, nothing that works only on hover, semantic HTML before ARIA, and support for screen readers, zoom, and the device's text size.
- Accessibility options in the standard places, never a floating accessibility widget.
- Light mode by default, regardless of the device's setting, unless the builder asks for dark. The other theme is always available through the navbar toggle.

## 10. Legal, Privacy, and Compliance

Read `references/legal-and-privacy.md` first, and `references/email.md` for any email or text message.

- **[Data]** A privacy policy, terms of service, and a data deletion system. **[Web] [Data]** Cookie consent with per-category toggles for non-essential cookies. **[Payments]** A refund policy, and the full total shown before paying.
- Legal pages contain only confirmed details. Never invent names, addresses, jurisdictions, retention periods, or services.
- Collect only the data a feature requires, with a short collection notice under the submit button wherever personal data is collected. **[Messaging]** One-click unsubscribe in every message.
- **[Trials] [Payments]** Read `references/trials-and-subscriptions.md` first: take payments through Stripe's own features, disclose the price, renewal terms, and how to cancel before taking payment details, send every billing email, and track trials on the server.

## 11. Security

Read `references/security.md` first.

- **[Backend]** Supabase by default, with row-level security on every table, and authorization on every endpoint on the server.
- Secrets never reach the frontend in any form. Only keys a service designs to be public (such as Supabase's anon key and Stripe's publishable key) may.
- Rate limits by user and IP address (Upstash by default, behind the host's firewall), and every input treated as data, never code.
- HttpOnly, Secure, SameSite session cookies, short-lived access tokens renewed with rotating refresh tokens, and no user data or tokens in browser storage, URLs, page source, or logs.
- **[MCP]** MCP servers run on the backend, with OAuth sign-in and a consent screen the first time an AI tool connects (see `references/security.md`).
- **[Web]** A strict Content-Security-Policy and the full security header set. Cover the OWASP Top 10, and ship nothing on the Never Ship list.

## 12. Performance and Reliability

Read `references/connectivity-and-requests.md` first for anything that calls a server.

- The app keeps working through connection loss and network changes, resumes from the background without losing the user's place, never charges twice, and handles failing APIs without an endless spinner.
- Requests run only as often as needed, and slow work goes to background jobs. Sentry reports production errors, with personal data stripped.
- **[Web]** PageSpeed or Lighthouse scores of 90+, Core Web Vitals in the "good" range, and at most 170 KB of first-party initial JavaScript (see `references/web-developer-checklist.md`). **[Backend]** Create, update, and delete requests in under 500 ms.
- **[Accounts]** Sessions follow the idle timeouts in `references/security.md`, ending only when the user is truly inactive.

## 13. Web Compatibility and Delivery

Read `references/web-developer-checklist.md` first. All rules here are **[Web]**.

- The last two versions of every major browser, with feature detection and fallbacks. **[Public]** Public pages still work when JavaScript fails.
- Never disable zoom. Print styles on every page.
- Third-party embeds load on click or after consent, reserve their space, and fall back to a plain link when they fail.
- Correct caching and security headers, a full favicon set, and a valid Vercel configuration.

## 14. Accounts, Sign-In, and Onboarding

Read `references/accounts-and-onboarding.md` first. All rules here are **[Accounts]**.

- Email and password sign-in plus the provider sign-ins that fit the app type, with official provider buttons, strong passwords checked against breaches, and two-factor authentication.
- Sign-in, sign-up, and reset never reveal whether an account exists.
- Interactive onboarding that asks only what's needed, an account section with data download and deletion, and cancelling or deleting in no more steps than signing up.

## 15. Components

Read `references/components.md` first.

- Cards only for collections of separate items, mostly with a visual. Information cards match the page background with a border, never pastel tints. Avoid rows of three cards. Cards in a group match in structure, height, and button placement, and grids never leave an empty space where a card could go.
- Break up large blocks of text with bento grids and visuals.
- Inline help first. Tooltips only for short hints and icon-button names, and only for what the page doesn't already say. Websites use the browser's `title` tooltips; apps use custom tooltips, never `title`.
