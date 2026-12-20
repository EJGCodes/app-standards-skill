# Changelog

## 3.0

### New
- Codex support. The plugin now installs in Codex (the ChatGPT desktop app and Codex CLI) from this repository with `codex plugin marketplace add EJGCodes/app-standards-skill`, using a new portable manifest (`plugin/app-standards/plugin.json`) and a Codex marketplace file (`.agents/plugins/marketplace.json`). The Claude files are unchanged, and both platforms install from the same plugin folder.
- Codex hooks: the lint check after edits, the end-of-turn check, and the session start note run in Codex once the user trusts them, from a new `hooks/codex-hooks.json` that points at the same scripts.
- The lint script reads Codex edits. Codex reports an edit as patch text, so the lint now finds every added, updated, or moved file in the patch, checks each one, and records it for the end-of-turn check. Claude edits work as before.
- Codex versions of the reviewer and fixer agents, in `plugin/app-standards/codex/agents/`, to copy into `~/.codex/agents/` or a project's `.codex/agents/`. Codex plugins can't include agents, so this step is optional; without it, Codex runs audits and fixes in chat mode.
- A short entry point, `build-professional-apps`, sends Codex to the rules. Recent Codex CLI versions choose skills by name only, and "standards" doesn't say what the skill is for. Claude never loads it on its own, so nothing changes there. The install guide also explains Codex's `omit_skill_descriptions` setting as another option.
- Every skill has an `agents/openai.yaml` with its Codex display name and default prompt. The four commands are explicit-only in Codex, so they only run when named (`$app-standards:audit` and so on).
- `platforms.md` has an "OpenAI" section, with Codex (`request_user_input` as the question tool, the hooks once trusted, the optional agents, and the `$` commands) and ChatGPT (questions in text, chat mode, and the lint script only when its code environment can run Node.js).
- The install guide covers Codex (installing, trusting the hooks, the optional agents, and an `AGENTS.md` snippet) and ChatGPT, and the README's table of where each part runs has Codex and ChatGPT columns.
- Antigravity support. The plugin installs in Antigravity (the Antigravity App, Antigravity CLI, and the Antigravity IDE) from the plugin folder's GitHub link with `agy plugin install`, using a new Antigravity manifest (`plugin/app-standards/.antigravity-plugin/plugin.json`) that Antigravity reads ahead of the Codex one. The commands run as `/audit`, `/fix`, `/new-app`, and `/launch-tasks`.
- Antigravity hooks: the lint check after edits, the end-of-turn check, and the session start note, from a new `hooks.json` at the top of the plugin folder that points at the same scripts.
- The lint and session start scripts read Antigravity's hook input and reply in its format. After an edit, the findings are added to the end of the edit tool's output, in versions that send that output (App 2.38 and CLI 1.5.22 or later). The end-of-turn check counts edits made by subagents, and doesn't run when a subagent finishes.
- Antigravity versions of the reviewer and fixer agents, in `plugin/app-standards/antigravity/agents/`, to copy into `~/.gemini/config/agents/` or a project's `.agents/agents/`. Antigravity can't read the Claude agent files, so this step is optional; without it, Antigravity runs audits and fixes in chat mode.
- An upload zip for chat apps: `app-standards-upload-3.0.zip` holds the standalone skill with `SKILL.md` at the top, `LICENSE` renamed to `LICENSE.txt`, and the Codex-only files left out, so it uploads on the Skills page of the Gemini app and the Grok app.
- `platforms.md` has a "Google" section, with Antigravity (`ask_question` as the question tool, the hooks, the optional agents, and the `/` commands), the Gemini app (questions in text, chat mode, and the lint script only when scripts can run), and Gemini CLI (the fallbacks).
- The install guide covers Antigravity and the Gemini app, and notes that Gemini CLI now works only with enterprise licenses and API keys. The README's table has Antigravity and Gemini app columns.
- Grok Build CLI support. Grok's terminal app reads the Claude version of the plugin, so it installs from the same marketplace with `grok plugin marketplace add EJGCodes/app-standards-skill` and gets the rules, commands, agents, and hooks with no new manifest. The lint hook's matcher also names Grok's edit tools (`search_replace` and `write`).
- Cursor and Grok Build desktop app support, through a new Cursor manifest (`plugin/app-standards/.cursor-plugin/plugin.json`), a Cursor marketplace file (`.cursor-plugin/marketplace.json`), and `hooks/cursor-hooks.json`, which runs the same scripts on Cursor's events. Both apps read the Claude agents directly.
- The lint and session start scripts reply in Cursor's format (`additional_context` and `followup_message`) when Cursor or the Grok Build desktop app sends the event.
- `platforms.md` has an "xAI" section, with Grok Build CLI (`ask_user_question` as the question tool, the plugin's agents, and the hooks once trusted), the Grok Build desktop app and Cursor, and the Grok app (chat mode).
- The install guide covers Grok Build CLI, the Grok Build desktop app and Cursor, and the Grok app. The README's table of where each part runs is split into three tables (Claude, other coding tools, and chat apps), since one table no longer fit.
- Every State in `ux-patterns.md`: every screen and component has a design for each of its states. After submitting data, the user lands on a designed result with a way forward and a way back, and pressing Back never sends the data again (the Post/Redirect/Get pattern).
- Scroll Reveals in `ux-patterns.md`: at most one in three sections on a page animates as it scrolls into view, nothing visible on first load does, and the animation is chosen by the content (staggered cards, scaled images, ordered steps, plain fades for text).
- Progress in Numbers in `ux-patterns.md`: upload progress shows the percentage and size, AI text streams in, and longer AI generations show the provider's percentage or a step count with the stage's name.
- Breakpoints and Small-Screen Alternatives in `layout-patterns.md`: the standard breakpoints (640, 768, 1024, and 1280 px), and a designed small-screen version of anything that can't work the same way on a phone.
- The default link preview image in `seo.md` is made for sharing: the logo or name and at most one short line, readable when small, PNG or JPEG under 5 MB.
- Collection Notices in `legal-and-privacy.md`: a one-line notice under the submit button wherever personal data is collected, the standard sign-up wording, and marketing consent as a separate unchecked box.
- Payments with Stripe in `trials-and-subscriptions.md`: Checkout or the Payment Element, Stripe Billing, Smart Retries, the Customer Portal, Stripe Tax, Radar, and refunds through Stripe. The file now applies to every payment build.
- Emails and Notifications in `trials-and-subscriptions.md`: a table of every billing event, with its email, who sends it (Stripe for receipts, invoices, failed payments, and expiring cards; the app for the rest), and what the app shows.
- Third-Party Embeds in `web-developer-checklist.md`: embeds load on click or after consent, reserve their space, use titled, lazy, sandboxed iframes listed in the CSP, and fall back to a plain link.
- Long Forms in `forms-and-data.md`: forms with more than 8 fields across 2 or more topics are split into expandable sections, several of which can be open at once, each showing its status.
- Refresh Tokens in `security.md`: short-lived access tokens with rotating refresh tokens and reuse detection, revoked on sign-out, never extending a session past its idle timeout.
- Sentry and Upstash join the default stack: Sentry for error monitoring (personal data stripped, no cookies, Session Replay off, so it loads before consent) and Upstash for server-side rate limits, with the host's firewall still handling DDoS protection.
- New launch tasks: create the Sentry and Upstash projects, and set up Stripe's billing features in the live account.
- New verification checks for each of these rules.

### Changed
- The session start note is sent as JSON, which both Claude Code and Codex accept, and names "the plugin's new-app command" instead of the Claude command.
- The Codex reviewer agent's description has a missing space restored.
- The audit command names the fix command the way `platforms.md` gives it for the current platform, instead of always using the Claude name.
- The command skills refer to the standards skill's folder by its place next to them (`../standards/`), so their paths work in Codex as well as Claude Code.
- CONTRIBUTING covers keeping all four manifests, all four hook files, and all three sets of agents in step.
- The Claude reviewer agent states that it's read-only in its instructions too, for platforms that load it without enforcing its tool limits.
- Supporting text under a section title is allowed only in complex sections. Simple forms, lists, and information pages get none.
- Meta descriptions are one or two sentences that say what the page offers, without repeating the title or listing keywords.
- The required transactional messages in `email.md` now include every billing email.
- The Sentry DSN is listed among the keys designed to be public, and the Sentry SDK is bundled with its ingest domain in `connect-src`.
- A vague request for card animation now gets a scroll reveal that fits the content, and scroll-driven product sections stack on small screens instead of animating in.

## 2.5

### New
- Five new reference files gather rules that were spread across several files, so each topic lives in one place:
  - `spacing.md`: the spacing scale and every spacing value, grouped by element type (titles, hero sections, forms, cards, and the footer).
  - `notices-and-toasts.md`: allowed notices, toasts, form result toasts, status text, feature introductions, popups, and edge popouts.
  - `titles-and-headings.md`: title length, case and punctuation, the text around titles, and section title wording.
  - `seo.md`: URLs, page titles, crawlability, AI search, structured data, multilingual pages, sitemaps, Open Graph, and articles.
  - `email.md`: messaging, email deliverability, and email standards.
- New reference file `platforms.md`, read first. The rules use neutral names for tools (the question tool, the reviewer and fixer agents, the lint hook, the end-of-turn check, and the new-app, audit, fix, and launch-tasks commands), and `platforms.md` explains each one, gives a fallback for platforms without it, and maps them to Claude's tools in its own "Claude" section. Other AI platforms get their own sections later.
- Coverage evidence: each section in an audit's coverage list names the checks actually run for it, and a section only counts as passed when that list isn't empty. Otherwise it's unverified.
- Third-party details: package components, class names, icon names, config keys, and install commands are confirmed from the installed package or official docs, never from memory. Rules that name versions or dated specs (Tailwind 4 for Basecoat and DaisyUI, Font Awesome 7, the MCP authorization spec, and the email bulk-sender limits) say to check the current docs.
- Measured values (scores, contrast ratios, file sizes, timings) are reported only from tool output, with the tool named, and are never estimated.
- Unverified checks are listed after every build, audit, and fix report, each with its reason (tool not available, no network, needs a person, needs a live site or real accounts, or blocked by the environment), along with a note that this means the skill is working as intended. Claude then asks which ones to check again, runs those it can, and explains how to run the rest. Unverified entries in the findings file now record the check and its reason.
- Many rules that need judgment have a "Test" line: pastel surfaces, exaggerated adjectives, corporate jargon, low-value subtitles, helpful supporting text, strings of short sentences, and split instructions.
- Items to double-check: rules that need judgment are applied every time, and when the AI is unsure it applied one correctly, it lists the item (with what it did and why it's unsure) and asks the user whether anything looks off. Items it's confident about aren't listed.
- Without a project file, the AI works out the project type with new criteria for `kind`, `appType`, `platforms`, and each tag, then confirms them with the user before applying rules. In unattended runs, it states its guesses at the top of the report.
- Confirmed project types are saved to a new `.app-standards.json`, so the lint hook and later sessions use them.
- Before writing stats, prices, testimonials, or other facts the user hasn't given, the AI asks whether they want temporary values or placeholders (placeholders in unattended runs). Temporary values are marked `app-standards: temporary` in the code and become a launch task. The delivery summary lists every factual claim under "Content sources" (which replaces "Open content placeholders"), with temporary values and placeholders marked "replace before launch," and the reviewer reports any claim with no source.
- Audits list stats, prices, testimonials, and other facts with no known source under "Facts to confirm" and ask the user, instead of reporting them as findings. The audit command's own report now includes items to double-check, facts to confirm, and the unverified follow-up.
- New lint checks: `input-font-size` (input, textarea, and select text smaller than 16px), `pastel-card`, `not-contrast`, and `temporary-content`.
- Long-form pages (articles, blog posts, documentation, legal pages, and FAQs) are exempt from the 2 to 4 word title limit, from turning text into cards, and from moving supporting text to the bottom of a section. Their headings still use plain words with no jargon or corporate buzzwords.
- The accent color value `"claude-chosen"` is now `"ai-chosen"`; older files with the old value still work.

### Changed
- The SKILL.md reference table, section pointers, the reference files' opening lines, and the lint labels point to the new files.
- The good section title examples now follow the 2 to 4 word limit.
- Misplaced rules moved: title case and title punctuation to `titles-and-headings.md` (with an example that fits the word limit), "Go Back Links" to `navigation.md`, and the button ellipsis rule to the button section. Writing's two button sections and its two punctuation sections are each merged into one, and workflow's "Platform Limits" is now "Environment Limits," so it isn't confused with `platforms.md`.
- Clearer section names: "Unsubscribing and Preferences" (email), "Error and Info Messages" (writing), "Submit Button" and "While a Form Submits" (forms), "Cancelling and Deleting" (accounts), "Link Behavior" (web checklist), "Clean Code and Failures" (connectivity), and "Web Testing Tools" and "Native and Desktop Testing Tools" (testing tools). "Status Text" is its own section instead of sitting under the allowed notices, and the "(IMPORTANT)" labels are gone from the motion heading and SKILL.md.
- Outdated lines updated: SKILL.md's truthfulness line now covers temporary values and Content sources, placeholder images, favicons, and logos are listed under Content sources, the README's section table covers temporary values, toasts, tags, and badges, the install guide points other AI tools to the standalone skill, and CONTRIBUTING covers the version badge, the lint docs tables, and neutral tool names.
- Missing lines added: SKILL.md summarizes status text, input explainers, grouped numbers, and the "go back" position, and the checklist covers DaisyUI setup, package details confirmed against the installed version, and tags in tables.
- The verification checklist starts with a table of contents linking its 16 sections.
- The README banners and social preview follow the skill’s own rules: cards match the page color with a neutral border instead of a pastel fill, the card title is 2 to 4 words, and padding is even on every side. The banner’s alt text is under 125 characters.
- The docs are updated for 2.5: the project file example includes `kind`, `iconSet`, and `brand`, the README’s table of where each part runs covers other AI tools, the usage guide covers audit coverage, and every doc uses curly quotes and apostrophes.
- The standalone skill includes its own MIT `LICENSE` file, and both copies of `SKILL.md` declare `license: MIT`, so the license travels with the skill wherever it's installed.
- The skill's `version` is stored as text (`"2.5"`), as the Agent Skills format expects, so stricter tools accept it.
- The install guide covers other AI tools that read `SKILL.md`: Codex, Gemini CLI, Cursor, GitHub Copilot, VS Code, the Gemini app, and ChatGPT.
- The standalone skill moved from `skill/` to `skills/`, the folder the Skills CLI (`npx skills add EJGCodes/app-standards-skill`) and `gh skill install` look in. The plugin's skills are marked internal, so the Skills CLI offers only the standalone skill, because the plugin's skills only work inside the Claude plugin.

## 2.4

### New
- AI search: no `llms.txt`, AI-specific markup, or rewritten content for Google, whose AI Overviews and AI Mode use the normal SEO rules. These are added only when the user asks for another service that uses them.
- Images: descriptive lowercase file names, size goals and flags by image type (100 KB for thumbnails, 150 KB for content images, and 250 KB for heroes), the served format and size judged from the network, no lazy loading on the main above-the-fold image, `decoding="async"` on the rest, and no location or camera data in any image served.
- Uploaded photos have their location and camera data removed on the server.
- AI-generated images, made only when the user asks, carry the IPTC label that marks them as AI-generated. Creator and copyright details go in image files only when the builder provides them.
- Alt text describes the image in about 125 characters or fewer, never a file name, "image of," or a keyword list.
- Articles: a real author only when the user names one, published and updated dates (also in the Article markup), a table of contents for articles with 5 or more sections or over about 1,500 words, the main topic in the title, H1, and first paragraph, readable sentence and paragraph lengths, and sources linked for factual claims.
- Never hide text from readers for search engines.
- Lint check: `invisible-char` flags zero-width characters, direction overrides, and Unicode tag characters in text and code, allowing emoji sequences.
- Icon sets: Font Awesome Free stays the default, followed by Tabler Icons (MIT) and Solar (CC BY 4.0), with install rules, style mappings for each app type, and Solar's required footer credit. Solar isn't used in templates or UI kits for sale, and Claude explains why when asked. Official logos stay in their official places, such as sign-in buttons.
- The theme toggle now uses Tabler's `Sun` and `Moon` in every project, replacing Lucide.
- Information cards match the page background or a neutral surface with a border, never pastel or pale tinted fills. The 30% in the 60-30-10 color balance now goes to elements (buttons, links, selected states, icons, and navigation highlights) instead of surfaces.
- Card grids avoid rows of three: 2 or 4 columns by default, and a bento layout or stacked list for exactly three items.
- Lint check: `uneven-spacing` flags different top and bottom, or left and right, spacing on one element, mismatched horizontal and vertical gaps, and uneven CSS shorthands. The reviewer also measures rendered spacing in the browser.
- Default stack for new projects: Tailwind CSS; Next.js for full web apps, Vite for simple apps and internal dashboards, and Astro for content-focused sites; Basecoat UI for simple components and layout; animation tooling chosen to fit the project; Supabase; Stripe; Resend with React Email; PostHog; the Vercel AI Gateway (or OpenRouter) for AI model calls; and Vercel hosting. React is used for application logic, not hand-built everywhere. Existing projects keep their stack.
- Email standards: plain-text versions, accessible templates that work in dark mode, a monitored reply-to address, sending as background jobs with idempotency keys, bounce and complaint handling, no tracking on transactional email, and for marketing email, double opt-in, a physical address, one-click unsubscribe headers, and a spam complaint rate under 0.3%.
- PostHog runs cookieless until the visitor consents, and session replay masks inputs.
- Corner radius by element: pill-shaped text buttons (never full circles), about 8 px inputs, about 12 to 16 px cards, and about 16 to 24 px modals. Never every element fully round.
- Layout stability: reserved space for late content, nothing inserted above what's being read, size-matched font fallbacks, and notices that overlay instead of push.
- Text longer than three lines is left-aligned.
- Typography: leading apostrophes (’90s), the real ellipsis (…), and the multiplication sign (×).
- Page titles read "Site Name - Page Name" with a one- or two-word page name, and the home page uses the site name alone.
- Empty states teach the first action with an icon, a heading, a short explanation, and one button, with separate first use, no results, and all done states.
- In apps, the main action stays in the same spot, and a fully quit app reopens on the home screen.
- Native stacks: Swift with SwiftUI for iOS, Kotlin with Jetpack Compose for Android, and Qt 6 for desktop, with Expo used only for previewing layouts. Store payment rules and Qt licensing are covered.
- Native apps use their platform icons: SF Symbols on iOS and Material Symbols (Outlined) on Android, including for the theme toggle. Desktop and web projects keep Font Awesome, Tabler, and Solar.
- MCP servers (new **[MCP]** tag): served from the backend, with OAuth 2.1 sign-in and a consent screen on first connection per the current MCP authorization spec, separate read and write permissions, confirmation for destructive tools, and a "Connected apps" list to disconnect them.
- Tooltips: websites use the browser's own `title` tooltips by default, and apps keep custom tooltips. Tooltips say only what the page doesn't already say. A new project file field, `kind` (`"website"` or `"app"`, where `"app"` includes web apps), records which one a project is, and the `title-tooltip` lint check runs only for apps.
- Tags, badges, and chips are defined. Tags are allowed, with a colored background, placed under their text. Badges are allowed on buttons and icons to show something new, and may be a plain dot. Notification badges show a number once there is more than one, up to a maximum such as "99+". Chips are banned. In tables, a tag may sit alone in its own column.
- Titles: section and card titles are 2 to 4 words and hero headlines up to 9, with no exaggerated adjectives or corporate jargon. No low-value subtitle directly under a page title (hero taglines are fine), nothing under the app's name in a vertical navbar or side menu, no tagline under the title of an app's welcome screen, helpful section text placed at the bottom of the section instead of the top, and a title with more than 2 lines of text becomes cards.
- Writing: no "X, not Y" or "X beats Y" lines, no strings of short sentences or fragments, and no instructions split into several sentences when one would do.
- Spacing by element type: 12 px between buttons, at least 24 px between a button and a group of tags, 24 px between inputs on one line, 12 px under titles (16 px under the H1), and dropdown chevrons 12 to 16 px from the right edge. The reviewer checks each element type separately.
- Hero sections: the H1, then the tagline, then one or two buttons, then the visual, with 16, 32, and 48 px between them.
- Toasts: placed by type (form results at the top, background events at the bottom right on desktop and the bottom on phones), the card color instead of pastel, about 8 px radius, about 400 ms fades, success toasts closing about 4 seconds after fading in, and a close button highlight that covers the toast's full height.
- Status text that changes with a button ("Copied," "Nothing saved yet") sits under that button in reserved space.
- Forms: one input per line except closely related fields, explainer text below the input as one short sentence with no commas, and checkbox explanations within 2 lines.
- Long numbers are grouped as people read them (phone, card, and code numbers), both shown and while typing.
- Tables center headers and cells, with number columns right-aligned and long text left-aligned.
- "Go back" always sits at the top left, above the page title. Settings use progressive disclosure, with an expandable "Advanced" section.
- The navbar's active-item highlight fills the navbar's full height. Icons inside colored elements use that element's text color, and dashed borders are thin and match the input border color.
- Audits report every section and every element type, including those that passed, and check every instance instead of a sample. The reviewer returns a `coverage` list for the 15 sections, which is saved in the findings file, and measures rendered spacing by element type when a browser is available.
- Building a new app from the user's old one fixes every conflict with the rules instead of copying it over.
- Button labels never end with an ellipsis, including import and upload buttons. New lint check: `button-ellipsis`.
- Pages built without React use DaisyUI from its official npm package, with depth and noise turned off and a theme mapped to the color rules.
- When `.app-standards.json` holds exceptions, it is added to `.gitignore`.

### Changed
- FAQPage and HowTo markup: Google no longer shows FAQ rich results (since May 2026) or HowTo rich results, so neither is added for Google.
- The motion rule now reads "handle every content and state change cleanly, with no abrupt jumps in layout," with animation as the usual way to do it.
- The lint flags only sources the rules explicitly ban. The `icon-set` check now flags only Lucide and paid Font Awesome styles, packages, and Kits; other icon sets are no longer flagged. Lucide is banned outright, and Material Symbols loaded from Google Fonts is reported as font streaming. The `icon-bundle` check also covers the Tabler webfont and Tabler or Solar loaded from a CDN.
- The writing rules now apply only to content in the site or app (including emails and legal pages), not changelogs, READMEs, developer docs, commit messages, or code comments, unless the user asks. The lint's writing checks skip those files and comment lines, and the reviewer and fixer agents follow the same scope.
- The bash lint now runs the `title-tooltip` check on `.js` and `.ts` files, matching the Node lint.

## 2.3

Several rules in this release are adapted from Vercel's [Web Interface Guidelines](https://vercel.com/design/guidelines).

### New
- Tooltip rules: inline help first, hover and keyboard focus behavior, touch device equivalents, accessibility setup, content limits, position and style, and no HTML `title` tooltips.
- Loading states wait before appearing and stay visible long enough to avoid flicker.
- View state (filters, tabs, pagination, search, expanded panels) lives in the URL, and Back and Forward restore scroll position.
- Autofocus for single-input pages on desktop only.
- No dead zones on controls, drag and gesture alternatives, and keyboard shortcuts that work on every keyboard layout.
- Motion rules: animate with a purpose, matching easing and transform origin, no `transition: all`, Safari-safe SVG animation, sharp scaled text, and pause controls for long automatic motion.
- Form rules: Enter key behavior (including composer-style textareas that send on Enter), no blocked keystrokes, submit never disabled in advance, errors focused on submit, placeholders as format examples, spellcheck settings, password manager behavior, trimmed values, and Windows dropdown colors.
- Writing rules: curly quotes, `translate="no"` for names and code, positive framing, and matching currency decimals. A short general message opening is allowed when the next sentence gives the cause and next step.
- Visual rules: nested corner radius, hue-tinted borders and text, stronger contrast for interaction states, APCA contrast checks alongside WCAG, `color-scheme`, and `theme-color` matching the page background.
- Web rules: no desktop rubber-banding, only needed scrollbars, CSS-driven layout, language chosen from browser settings, font subsetting, Web Workers, list virtualization, fast inputs, re-render checks, a 500 ms target for write requests, and Safari looping video.
- Builders can choose dark mode as the default theme; the other theme always remains available.
- Font Awesome Free is now the default icon set for every application, replacing Material Symbols for professional apps. Only the Free styles are used (Classic Solid, Classic Regular, and Brands), with a style and treatment chosen by app type. Another set is used only when the user asks, and is recorded in the project file's new `iconSet` field.
- Brand logos are always the official logo. Outside sign-in buttons they match the style of the project's other icons; sign-in buttons keep each provider's official assets.
- Icon rules for installing only the icons used, license comments, and icon accessibility under Font Awesome 7.
- Free trials and subscriptions (`trials-and-subscriptions.md` and a new **[Trials]** tag): server-side trial tracking, disclosure and consent before payment details, reminders before the first charge, an in-app trial banner, easy cancellation, early upgrades, what happens when a trial ends (including 30-day data retention for trials without a card), one trial per person, renewal and price change notices, failed payment handling, and lifecycle testing. Claude always recommends collecting a card for trials, and the rules are written to meet US federal law and California's automatic renewal law.
- Tabular numbers wherever numbers are compared, aligned, or change in place (tables, prices, stats, counters, timers, dates in lists, numeric inputs), with proportional numbers kept in running text. Fonts must support tabular figures.
- Lint checks: `transition-all`, `title-tooltip`, `outline-removed`, and `icon-bundle`, and the `icon-set` check now also flags paid Font Awesome styles.
- Testing conditions: throttling, macOS Safari, iOS Low Power Mode, and always-visible scrollbars.
- Layout rules for the navbar: one vertical center line, equal gaps between links, 1.5 times that gap next to the logo and the buttons, links centered or starting from the left, and buttons on the right. On mobile, the theme toggle comes before the menu icon.
- The accessibility page is linked from the bottom right of the footer, never the navbar.
- The mobile menu drops down from the navbar as a full-width panel with separator lines, animates in and out at the same speed, and swaps its icon for a close icon instead of morphing. Dropdowns animate in and out at the same speed with a simple chevron.
- Footer links change pages smoothly, without the browser's loading bar, and footer columns sit side by side on small screens as far as the width allows.
- Card rules: most cards include a visual (icon, image, or an animated or interactive visual of the content), card icons are never tilted or animated, buttons line up across cards in a section, and cards that aren't clickable don't animate on hover. Vague animation requests fade the section in, and requested hover animations play once or have a cooldown.
- Bento grids and visuals break up large blocks of text, and pages that are mostly a timeline or a list of steps use a card for each step.
- Landing pages may use a slow, soft, animated gradient and smooth scrolling. Physical products get a launch-style landing page, with sections animating in on small screens.
- The theme toggle uses Lucide's `Sun` and `Moon`, and switching themes fades the colors smoothly.
- Writing rules: the Oxford comma, title case for footer section titles and navbar labels, properly punctuated titles, no numbers in section titles, and buttons instead of links in a sentence for actions.
- File sizes have no thousands separators and switch from KB to MB at 1 MB.
- Images the builder provides are never visually changed without permission; web-ready copies are fine.
- A spacing scale in 4 or 8 px steps.
- Without a logo, the wordmark is the site name in the main font with nothing beside it, and it looks the same everywhere.
- Lint check: `font-stream`, which flags fonts loaded from a font service.
- Visual style clarifications: focus rings use `outline`, never `box-shadow`; loaders animate in their standard way and aren't bound by the visual style rules; soft gradient overlays may sit behind text on images; backdrop blur is allowed behind modals; shadows drawn by the operating system and the user's own images are exempt; pill-shaped controls are fine within the radius scale; colored strips are banned on any edge except the active tab underline; counts, statuses, real "New" labels, and meaningful post tags are allowed badges; and neutrals may be tinted slightly.
- Color balance: one main color with a single shade scale of 9 to 11 steps, balanced as a general guide at 60% neutral backgrounds, 30% main color surfaces, and 10% accent. Dark mode raises layers with lighter surfaces and adjusts the shades.
- Landing pages and home pages open with a title, a tagline, one or two buttons, and a grand visual, even when the product isn't physical.
- Any rule can be set aside when the user asks for something that breaks it, with the exception recorded in the project file.
- The `shadow` lint check now flags Tailwind `ring` classes, and the `gradient` check skips loaders.
- Popups: one-time feature introductions may appear the first time a user opens a page or tab they've never visited, used rarely and mainly for features that work differently from the rest of the app. Newsletter, discount, and permission popups may appear after the page has loaded if they animate in cleanly and close easily; only discount prompts may block the content.
- Navbar: the logo at the left edge, links centered by default (the 1.5 times gap applies only to left-aligned links), and the theme toggle at the right edge after a gap 3 times the link gap. On mobile, a small gap separates the theme toggle from the menu icon.
- Every change of state or content caused by the user animates, with durations of about 150 to 250 ms for small controls and 200 to 350 ms for panels and content swaps. Opening and closing use the same type of animation at the same speed.
- Symmetric spacing: equal space above and below sections, equal side margins, and matching horizontal and vertical gaps where that fits.
- Grids never leave an empty space where a card could go, and never stretch a card to fill one.
- Popouts from a screen corner sit flush against the nearest edges, with square corners on those sides unless rounded ones are requested.
- Footer columns are at least 40 px apart on desktop and 32 px on small screens.
- The README is rewritten, with a quick start, a table of common AI defaults and what the rules do instead, a real lint demo, and a diagram of the audit and fix flow. Installation, usage, the project file, and lint checks moved to a `docs/` folder, and the folder layout moved to `CONTRIBUTING.md`.
- A marketplace file at the top of the repository, so the plugin installs straight from GitHub with `/plugin marketplace add EJGCodes/app-standards-skill`.
- The plugin's marketplace owner and author are filled in, replacing a placeholder.
- The lint scan summary uses singular words for a count of one ("1 file checked").
- A new `connectivity-and-requests.md` reference for anything that calls a server: unsent work saved encrypted on the device through connection loss and network changes, payments that check their status after a dropped connection, background and resume without losing the user's place, tabs kept in sync with version checks on saves, data-saving and power-saving modes, failing and blocked APIs, fast responses, deduped and cancelled requests, and background jobs. The offline and reliability rules moved there from `ux-patterns.md`.
- Security: secrets never reach the frontend in any form, and server functions read them at runtime (keys a service designs to be public are the exception). Rate limits by user and IP address behind the host's DDoS protection. Injection rules for every kind of input. Account changes need a two-factor check when it's on and send security emails, including to the old address on an email change. Links and codes expire after 15 minutes, with a cooldown after 5 wrong attempts. Security headers on API responses.
- Forms and data: length limits on every field, Backspace rules for every kind of field, pasted codes that fill split code fields, capitalization that fits each field, search that ignores case, accents, extra spaces, and small typos, date and time fields matched to what they need, no device clock for any check, and rules for deleting data and what's connected to it.
- Deleting an account turns off subscription renewal at once and ends the subscription when the deletion finishes.
- Interface: media placeholders while loading, load order, permission responses, language switching that keeps the user's place, no Unicode characters as icons, and text that follows the device's text size (Dynamic Type on iOS).
- Lint checks: `public-secret` flags secrets in frontend environment variables and secret key values in code, including `.env` files, and `unicode-icon` flags Unicode characters used as icons in controls.
- Returning after inactivity: after 30 minutes without interaction, the app opens fresh at the home screen with feeds refreshed, the way TikTok resets its feed, while the user stays signed in. Checkouts and held reservations expire after 15 minutes. Content websites opened from a link stay on their page.
- Every kind of temporary data has a lifetime (such as 7 days for offline work, 30 days for drafts and carts, and 90 days for recent searches), so a user who returns after a long time never has to clear out old leftovers.
- Idle timeouts: 45 minutes for business and productivity apps, and sessions end only when the user is truly inactive. Only financial, health, and admin apps keep a maximum session length.
- Characters that can never be valid in a field are blocked, with a short hint. Values in the wrong format are still accepted, then explained.
- The submit button may be disabled only while the form's data is loading, or after a click while the submission is in progress. While a form submits, the button turns light gray and unclickable, the page takes a light gray tint, and a spinner shows in the middle of the screen.
- Form results show a toast from the top of the screen: errors give a short summary and the next step and stay until closed, while field errors stay beside their fields. Success toasts close after about 5 seconds.
- Error shake: the first incorrect field shakes once on a failed submit, a blocked character, or a wrong code, with a color pulse instead under reduced motion and an error vibration in native apps. It's on by default.
- Accounts lock only after the sign-in or code cooldown has been triggered 3 times in a row. A lockout blocks password and code sign-in, emails the owner an unlock link, and lifts after 24 hours.

### Changed
- SKILL.md now holds the key rules only, cut from about 6,500 words to about 3,200. Setup, tools, verification, and the delivery summary moved to a new `references/workflow.md`, and details that were repeated in SKILL.md now live only in their reference files. Every rule was checked to still exist after the move.
- Fonts are always self-hosted and never streamed from a font service.
- Navbar icon buttons now grow slightly on hover as well as showing the tonal rounded square.
- No eyebrow labels on timelines or numbered cards either.
- The skill's own text now uses the Oxford comma.
- SKILL.md is down to about 2,600 words. Its sections now hold the key rules, and the details moved to five new reference files: `visual-style.md` (color, contrast, layers, radius, spacing, badges, and banned effects), `typography.md` (replacing `fonts.md`, and adding text styling and title rules), `icons-and-media.md` (logo and wordmark, icons, images, and charts), `navigation.md` (navbar, icon buttons, mobile menu, dropdowns, footer, and breadcrumbs), and `accessibility-and-theming.md` (contrast, keyboard, semantics, assistive technology, accessibility options, themes, and the theme toggle). Each moved rule was checked against the old version to confirm nothing was lost.
- `components.md` now covers interaction states, cards, bento grids, timelines, tooltips, and download buttons, and `layout-patterns.md` now holds the responsive layout rules. Section 15 is renamed Components, and the navbar and footer checks moved to Section 8 of the verification checklist.
- A conflict sweep fixed rules that disagreed after this release's additions: drafts for logged-out users, the browser storage bans and their exception for encrypted unsent work, disabled submit buttons during loading, the code cooldown, URL state during the inactivity reset, the password minimum in the length table, and stale checklist items.
- SKILL.md is trimmed to about 2,150 words. Each section keeps its key rules and points to its reference file, and every moved detail was checked to exist in a reference file.

## 2.2

### New
- `/app-standards:fix` fixes audit findings in small phases, and runs an audit first when there isn't one, so a single command can find and fix problems.
- `standards-fixer` agent fixes one phase at a time in a fresh context, changing only the listed findings and never making judgment calls on its own.
- `audit-and-fix.md` reference: one procedure for every environment. Claude Code and Cowork run all phases automatically with fresh agents; regular chat runs one phase per message and suggests a new chat after about 8 phases.
- Findings are saved with evidence (file, line, and exact text) to `.app-standards/audit.json`, which is added to `.gitignore`. Fixes locate each problem by its evidence and skip anything that moved or needs an unmade decision.
- Every judgment call is asked once, before any fixing starts.
- The standalone skill follows the same audit and fix procedure when asked, without slash commands.
- The findings file is deleted once every finding is fixed or kept on purpose, and kept when work remains. `/app-standards:fix clear` deletes it on demand.
- The plugin folder includes its own README, license, and changelog, so it works as a repository on its own.

### Changed
- `/app-standards:audit` now saves its findings for `/app-standards:fix`.
- `standards-reviewer` has audit, verify, and build review modes, returns structured results, and is the only one that can confirm a fix.
- The lint script moved into the standards skill (`skills/standards/scripts/`), so it is available in chat and in the standalone skill. The hooks call that copy.
- The lint skips the `.app-standards/` folder.

## 2.1

### New
- Section 15, Components and Layouts, with two reference files: `components.md` (cards, interaction states, titles, navbar icon buttons, theme toggle, download buttons, icons, and image data) and `layout-patterns.md` (standard layouts by app type, navbar order, and element placement).
- Card rules: when to use cards, an image or icon on every card, single-link clickable cards, equal-height grids, consistent padding, no overlapping text, and testing with longer text and larger text sizes.
- An interaction state table defining hover, pressed, focus, disabled, and loading for every control.
- Brand colors and the logo are now project-start questions; Claude no longer picks a color scheme without asking.
- Titles stay on one line on typical displays and two lines at most on small ones, without ellipses.
- Writing rules for counts that match their titles, separator characters, and banned vague section titles.
- Rules against encoded images and fonts, and pasted SVG icon drawings.
- Accessibility settings and the theme toggle follow standard placement, with standard sun and moon icons and no floating widgets.
- Download buttons with a download icon and a file name and format label.
- Rewritten Vercel rules with a validated template, the `$schema` line, no legacy properties, and a build check.
- New lint checks: `separator`, `vague-title`, `encoded-asset`, and `vercel-config`.
- End-of-turn check that requires fixes for dashes, separator characters, banned fonts, encoded assets, and vague titles before a turn ends, with a two-attempt limit.
- `brand` fields in the project file, and launch tasks for checking deployed headers and replacing a placeholder favicon.

## 2.0

The standards skill is now the app-standards plugin.

### New
- `/app-standards:new-app` asks the project-start questions, recommends a stack, and writes `.app-standards.json`.
- `/app-standards:audit` reviews an existing project and reports findings by severity without changing files.
- `/app-standards:launch-tasks` writes `LAUNCH-CHECKLIST.md` and explains how to complete each task.
- `standards-reviewer` agent verifies builds independently, read-only, with up to two fix rounds.
- Lint hook flags violations after each edit (Node.js, with a bash fallback), and supports a full-project scan.
- Session-start hook notes that the standards apply in application folders, and stays quiet in game engine projects.
- `.app-standards.json` project file records tags, stack choices, and approved rule exceptions.
- Reference files: `project-file.md` and `launch-task-guide.md`.
- Builder launch tasks added for production environment variables, Supabase production settings, live payments, open legal fields, and content placeholders.
- Marketplace file, README, and MIT license for sharing.

### Changed
- The core skill is named `standards` inside the plugin. The standalone release keeps the name `professional-application-standards`.
- Verification is delegated to the reviewer agent when it is available.

## 1.1

### New
- Section 13: Web Compatibility and Delivery (browser support, no-JavaScript fallbacks, viewport, print styles, caching headers, favicon set, and web manifest).
- Section 14: Accounts, Sign-In, and Onboarding (email normalization, provider sign-in, password requirements, two-factor authentication, interactive onboarding, account section, data export, easy exit, security notifications).
- Reference files: `web-developer-checklist.md`, `writing.md`, `ux-patterns.md`, `forms-and-data.md`, `accounts-and-onboarding.md`, and `legal-and-privacy.md`.
- Link behavior rules, clean URLs with no trailing slash or extensions, subdomain organization, JSON-LD structured data, Open Graph tags, humans.txt, security.txt, and 500 and 503 error pages.
- FAQ page recommendation.
- Input reference table, flexible input formats, data display formatting, and backend data storage standards.
- Keyboard accessibility, landmarks, and screen reader support including JAWS.
- Strict CSP strategy, OWASP Top 10 coverage, email deliverability, analytics, and offline rules.
- Account deletion 14-day grace period and legal record retention.
- Vercel as the default host.
- Delivery summary headings for "Open content placeholders" and "Builder launch tasks."
- A version number in the skill's frontmatter, and this changelog.

### Changed
- Public pages now require server rendering or static generation.
- Performance targets use the right measurement tool per page and platform; the SEO target applies only to indexable public pages.
- Official brand logos are allowed wherever they represent a third-party service.
- Monospace is allowed for codes, keys, and IDs as well as code.
- Theme preference is stored in an essential cookie so server-rendered pages show the right theme with no flash.
- `supabase-security.md` is renamed to `security.md` and now holds all security rules; account rules moved to `accounts-and-onboarding.md`.
- SKILL.md now states the key rules for each section, with full details in the reference files.
- Description updated to cover SEO, sign-in, and accounts.

## 1.0
- Initial release.
