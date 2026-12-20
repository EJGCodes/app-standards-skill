# Verification Checklist

Run every applicable check before delivering a build. Skip checks whose applicability tag does not apply, and skip [Web] checks for native apps (use the platform equivalents in `testing-tools.md`).

Use Playwright where available, running visual and interaction checks in Chromium, Firefox, and WebKit. Where no browser is available, run the static checks and list the rest under "Unverified checks" in the delivery summary. Never report an unrun check as passed.

Record the measured value from the tool for every check that measures something (scores, contrast ratios, file sizes, timings), and name the tool. A value that wasn't measured is unverified, with its reason (see Unverified Checks in `workflow.md`).

## Contents
- [1. Color and Visual Style](#1-color-and-visual-style)
- [2. Typography](#2-typography)
- [3. Layout and Responsiveness](#3-layout-and-responsiveness)
- [4. Icons, Images, and Media](#4-icons-images-and-media)
- [5. Motion, Loading, and Interaction](#5-motion-loading-and-interaction)
- [6. Forms and Input](#6-forms-and-input)
- [7. Writing and Content](#7-writing-and-content)
- [8. Navigation, Structure, and Search](#8-navigation-structure-and-search)
- [9. Accessibility and Theming](#9-accessibility-and-theming)
- [10. Legal, Privacy, and Compliance](#10-legal-privacy-and-compliance)
- [11. Security](#11-security)
- [12. Performance and Reliability](#12-performance-and-reliability)
- [13. Web Compatibility and Delivery](#13-web-compatibility-and-delivery)
- [14. Accounts, Sign-In, and Onboarding](#14-accounts-sign-in-and-onboarding)
- [15. Components](#15-components)
- [Trials and Subscriptions](#trials-and-subscriptions)

## 1. Color and Visual Style
- Search all CSS and class names for `box-shadow`, `text-shadow`, `drop-shadow(`, Tailwind `shadow` and `ring` classes, `linear-gradient(`, `radial-gradient(`, and `conic-gradient(`. Expect zero results, except shadows the operating system draws, loaders, soft overlays behind text on images, and the landing page gradient.
- Confirm focus rings use `outline`, not `box-shadow`.
- Search for colored `border-left`, `border-inline-start`, `border-top`, and `border-right` strips on any element. Expect zero, apart from the underline under an active tab.
- List every color token. Confirm one main color with a single shade scale, roughly balanced at 60% neutral backgrounds, 30% main color surfaces, and 10% accent, with all remaining colors being neutrals, semantic status colors, or official brand colors on provider buttons and brand logos.
- Confirm only tags (with colored backgrounds, under their text) and badges on buttons or icons are used, and no chips. Confirm notification badges show a number once there is more than one, with a maximum such as "99+". Remove any tag that doesn't tell the user something they need.
- Confirm all corner radii come from the defined radius scale.
- Confirm the user chose the accent color, or that the choice and reason were stated when the user didn't answer.
- Confirm nested elements have a radius no larger than their parent's.
- Confirm any overlay behind text on an image is soft, never harsh. Confirm no faint, nearly invisible textures or shapes sit in backgrounds.
- Confirm no other gradient appears outside a landing page, and any landing page gradient is slow, soft, animated, in accent shades and neutrals, with no blobs, and stops with reduced motion.
- Confirm text buttons are pill-shaped (never full circles), inputs use about 8 px, cards about 12 to 16 px, and nothing beyond icon buttons, tags, notification badges, toggles, and avatars is fully round.

## 2. Typography
- Confirm nothing sits under the app's name in a vertical navbar or side menu or under the title of an app's welcome screen, helpful section text sits at the bottom of its section, and no button label ends with an ellipsis.
- Confirm section and card titles are 2 to 4 words (hero headlines up to 9), with no exaggerated adjectives or corporate jargon, and no low-value subtitle directly under a page title.
- Search all `font-family` declarations and font files for every banned font name in `typography.md`. Expect zero results.
- Confirm no more than two typefaces are loaded, and monospace appears only on code, codes, keys, and IDs.
- Search the markup for `<em>`, `<i>` and `font-style: italic`. Confirm each is a title of a work, a foreign term, or a quotation.
- Check every heading for subtext or eyebrow labels. Remove any that do not add unique information.
- Take screenshots at each test width and look for single words stranded on their own line.
- At 1280 px, confirm every title fits on one line. At 320 and 375 px, confirm no title wraps to more than two lines. Confirm no title uses `text-overflow: ellipsis`.
- Confirm tables, prices, stats, counters, timers, dates in lists, and numeric inputs use `font-variant-numeric: tabular-nums`, that the chosen font actually renders tabular digits, and that numbers in running text keep proportional digits.
- Search for `fonts.googleapis.com`, `fonts.bunny.net`, `use.typekit.net`, and other font services. Expect zero; every font file is served from the site.

## 3. Layout and Responsiveness
- Check spacing by element type: 12 px between buttons, at least 24 px between a button and a group of tags, 24 px between inputs on one line, and 12 px under titles (16 px under the H1).
- Confirm the hero order (H1, tagline, buttons, visual) with 16, 32, and 48 px between them, and settings with common items first and an expandable "Advanced" section.
- Confirm tables center their headers and cells, with number columns right-aligned and long text left-aligned.
- At 320, 375, 768, 1024, 1440 and 1920 px, run `document.documentElement.scrollWidth <= document.documentElement.clientWidth`. Expect true.
- Screenshot at each test width and while resizing. Check alignment, spacing consistency, and long-text handling.
- At mobile and narrow widths, confirm tables render as cards with the same fields in the same order as the table headers.
- In mobile emulation, focus each input, reduce the visual viewport height to simulate the keyboard, and confirm the input stays visible, nothing overlaps it, and Cumulative Layout Shift stays below 0.1.
- On landing pages and home pages, confirm the opening has a title, a tagline, one or two buttons, and a grand visual (a large product picture on physical product pages), and that scroll-driven feature sections stack on small screens.
- Confirm each section has equal space above and below and equal side margins, and grid gaps match horizontally and vertically where that fits.
- Load each page on a throttled connection. Confirm nothing shifts as images, fonts, and data arrive, nothing is inserted above what's being read, and notices overlay instead of pushing content.
- Confirm text longer than three lines is left-aligned.
- Confirm the layout changes at the standard breakpoints (640, 768, 1024, and 1280 px) and nowhere the content doesn't need it, and that hover effects sit behind `@media (hover: hover)`.
- On a phone-sized screen with touch emulation, confirm every hover reveal is visible or opens with a tap, pinned and sideways-scrolling sections stack, heavy animations use their simpler version, wide comparisons become tabs or cards, and large interactive visuals become an image with one control.

## 4. Icons, Images, and Media
- Search markup, CSS, and package files for Lucide and for paid Font Awesome styles, packages, and Kit scripts. Expect zero. Confirm the project uses one icon set, recorded in `iconSet` (Font Awesome Free by default, then Tabler or Solar).
- Confirm only one icon set and one main style are used, matching the style table for the app type in `icons-and-media.md`. If the main style is Regular, confirm every icon exists in Free Regular.
- Confirm the icon set is installed with only the icons used: never Font Awesome's `all.min.css`, a CDN or Kit script, the Tabler webfont, or a CDN copy of Tabler or Solar.
- On native iOS apps, confirm icons are SF Symbols matched to their text weight, and on native Android apps, Material Symbols (Outlined, filled when active).
- On Solar projects, confirm the footer shows "Icons by Solar (480 Design)" linked to the license, `humans.txt` has the same credit, and the project isn't a template or UI kit.
- Confirm brand logos are official marks, styled like the other icons outside sign-in buttons, and that sign-in buttons use each provider's official assets.
- Confirm icon-only buttons have an `aria-label`, and meaningful standalone icons have a text label.
- List every image and media file with its source. Confirm each is user-provided or unlicensed stock, and none is AI-generated unless requested.
- Confirm images use WebP or AVIF, have `srcset`, `width` and `height`, and below-the-fold images use `loading="lazy"`. Flag any single image over 200 KB.
- Confirm no unconverted GIF is over 200 KB, and converted GIF videos are muted and pause with reduced motion.
- Confirm videos have a poster image and captions.
- Confirm every chart is bound to real data. Remove any decorative or growth-suggesting bar sequence.
- Search the code for `data:image`, `data:font`, `data:application` and `;base64,`. Expect zero.
- Search markup for inline `<path d="...">` drawing data. Expect zero outside files the user provided.
- Confirm the logo and favicon are user-provided files, or the site name as text and a generic placeholder favicon listed in the delivery summary.
- Without a logo, confirm the wordmark is the site name in the main font with nothing beside it, and looks the same everywhere it appears.
- Compare every builder-provided image with the original. Confirm no crops, filters, or other visual changes were made without permission.
- Confirm no button, link, or control uses a Unicode character (such as ✓, ×, or →) as an icon.
- Throttle the network and confirm every image and video keeps its space while loading, shows a placeholder, fades in, and shows a fallback if it fails.
- Confirm image file names are descriptive, lowercase, and hyphenated, and each image's served size is under its flag (100 KB for thumbnails, 150 KB for content images, 250 KB for heroes), judged from the network panel.
- Confirm the LCP image isn't lazy-loaded, other images use `decoding="async"`, and no served image carries location or camera data.
- Confirm any AI-generated image carries the IPTC `DigitalSourceType` label, and creator and copyright details appear only when the builder provided them.

## 5. Motion, Loading, and Interaction
- Search CSS keyframes and transitions for animated `top`, `left`, `right`, `bottom`, `width`, `height`, or `margin`. Expect zero.
- Confirm a `prefers-reduced-motion` media query exists and disables non-essential motion.
- Search for any fixed or sticky element at the top of the page under 8 px tall spanning the width. Expect zero.
- Throttle the network and load each page. Confirm skeletons match the size of the content that replaces them, loaders disappear on success or failure, and already-loaded content stays usable.
- Double-click every action button. Confirm only one network request and one resulting record per action.
- Intercept and fail each action's request. Confirm the UI rolls back, the user's input is preserved, and a clear message appears.
- Confirm payment and delete actions do not update the UI until the server responds.
- Type into every masked or formatted field, press Backspace, and confirm exactly one character is removed.
- Add several tags to each tag input, press Backspace on the empty input, and confirm only one tag is removed.
- Measure every interactive element outside running text. Confirm each is at least 44×44 px.
- Confirm hover, pressed, focus-visible, disabled, and loading states all render.
- Edit a form, navigate away, and confirm an unsaved-changes warning appears.
- Confirm all opt-in checkboxes default to unchecked, and Accept/Reject or Confirm/Decline buttons have equal visual weight.
- Load each page fresh. Confirm nothing appears except the allowed notices in `notices-and-toasts.md`, in their defined form.
- Paste into every field, including passwords. Confirm paste works.
- Go offline mid-action. Confirm the offline notice appears, and the action is saved encrypted on the device and retried when the connection returns.
- For every button, link, card, input, and icon button, confirm the styles define hover, pressed (`:active`) and `:focus-visible` states, plus disabled and loading where they apply, matching the interaction state table in `components.md`. Hover, press, and tab to each in the browser and confirm a visible response.
- Search CSS for `transition: all` and `transition-property: all`. Expect zero.
- Respond quickly to a request and confirm no loader appears; respond slowly and confirm the loader stays visible at least 300 ms.
- Apply filters, switch tabs, and change pages, then refresh and use Back and Forward. Confirm the view and scroll position are restored, and that the URL can be shared to reproduce the view.
- Click every part of each control, including gaps between icons, text, and checkboxes. Confirm there are no dead zones.
- Confirm every drag, swipe, or pinch action has a click, tap, and keyboard alternative.
- Confirm motion that plays automatically for more than 5 seconds has a pause, stop, or hide control.
- Click every checkbox, switch, tab, mode switch, accordion, and toggle. Confirm each change is handled cleanly (usually animated), content swaps smoothly instead of instantly, and nothing in the layout jumps.
- Confirm everything that opens and closes uses the same type of animation at the same speed both ways.
- Confirm nothing appears on page load except the allowed notices. Confirm any feature introduction appears once per user, and any marketing or permission popup appears only after the page has loaded, animates in cleanly, closes easily, and doesn't block the content (only discount prompts may).
- Confirm controls that depend on data stay disabled until it has loaded, and nothing can be clicked before the page is interactive.
- Deny, dismiss, and allow each permission the app asks for. Confirm each response is handled, a denied permission explains how to turn it on in settings, and a fallback exists.
- Leave the app in the background for over 30 minutes, then return. Confirm it opens fresh at the home screen with feeds refreshed, while drafts, the cart, and the sign-in remain. Confirm a quick return or a refresh keeps the user's place.
- Confirm every kind of temporary data (drafts, offline work, carts, held checkouts, and recent searches) has a lifetime and is removed when it expires.
- For each screen and component, list its states (loading, empty, partly filled, error, success, and offline) and force each one. Confirm each has a design and none falls back to a blank area or a browser default.
- Submit each form and each create or update action. Confirm a designed result appears with a way forward and a way back. Press Back, then reload. Confirm nothing is sent again and the filled-in form doesn't reappear as if unsent.
- Count the sections on each page that animate as they scroll into view. Confirm at most one in three do, nothing visible on first load does, forms, footers, and legal text never do, and the animation fits the content (staggered cards, scaled images, ordered steps, plain fades for text).
- Upload a large file on a throttled connection. Confirm the progress bar shows the percentage and the size so far, with `role="progressbar"`. Run each AI feature. Confirm text streams in, and longer generations show the provider's percentage or a step count with the stage's name, never a made-up percentage.
- Empty every list and search. Confirm each empty state has an icon, a heading, an explanation, and one button naming the first action, and no-results states offer to clear filters.
- In apps, confirm the main action sits in the same spot on every screen of the same kind.
- Fully quit the app and reopen it. Confirm it opens on the home screen, while links and notifications still open their targets.

## 6. Forms and Input
- Confirm one input per line outside closely related form fields, explainer text below each input as one short sentence with no commas, checkbox explanations within 2 lines, and dropdown chevrons 12 to 16 px from the right edge.
- Type a phone number, card number, and one-time code, and confirm each is grouped while typing and when shown.
- Confirm every field matches the input reference table in `forms-and-data.md`, has a visible label, and has a computed font size of at least 16px.
- Tab past an untouched field without typing. Confirm no error appears.
- Enter invalid input, leave the field, confirm an error appears, then fix it and confirm the error clears while typing.
- Enter a phone number in each accepted format. Confirm all are accepted and stored in the same E.164 format.
- Type a search query and stop. Confirm exactly one request fires about 300 ms after the last keypress. Press Enter on a new query and confirm it fires at once with no delayed duplicate.
- **[Accounts]** Submit sign-up with an age below the minimum. Confirm it is rejected with a clear message.
- **[Uploads]** Upload a file over the limit and a disallowed type through the UI, then send both directly to the server. Confirm all four are rejected.
- Submit each form empty. Confirm the button was enabled, errors appear next to their fields, and focus moves to the first error.
- Submit a valid form on a throttled connection. Confirm the button turns light gray and can't be clicked, the page takes a light gray tint, a spinner appears in the middle of the screen (not in the button), and all of it clears when the response arrives.
- Make a submission fail (such as a declined test card). Confirm a toast slides in from the top with a short summary and the next step, stays until closed, and that field errors still appear beside their fields. Confirm a successful save on the same page shows a toast that closes about 4 seconds after fully fading in.
- Submit a form with several errors. Confirm only the first incorrect field shakes, once, after the toast appears, and nothing around it moves. Type a blocked character and enter a wrong code, and confirm each shakes the field.
- Turn on reduced motion and repeat. Confirm nothing shakes and the field's border pulses its error color instead. In native apps, confirm the error vibration plays where the device allows it.
- Enter a value with a trailing space. Confirm it validates without an error.
- Press Enter in single-field forms and in the last field of longer forms. Confirm it submits. In each textarea, confirm Enter behaves as its type requires (composer or long-form).
- Confirm placeholders show an example format without an ellipsis, and spellcheck is off where the input table says so.
- Confirm search and other non-sign-in fields don't trigger password managers, and one-time code fields accept pasting.
- Confirm every text field and upload has a length or size limit, enforced on the server as well as in the browser.
- In every field type, including search bars, masked fields, split code fields, and fields with suggestions, press Backspace repeatedly. Confirm it removes one character at a time and never clears the field.
- Paste a one-time code with spaces or dashes into the code field. Confirm it fills every box, and that letters in all-caps code fields are uppercased.
- Confirm each field shows the right keyboard on a phone and the right capitalization.
- Search with extra spaces, different capitals, a missing accent, and a small typo. Confirm each finds the expected result.
- Confirm date-only values are stored as dates, moments as UTC timestamps, and pickers block impossible choices.
- Change the device's clock and confirm no check (trial access, streaks, rewards, expiry, or cooldowns) changes.
- Delete an item with attached data. Confirm the data that belongs only to it is gone, other people's replies remain under a "[deleted]" placeholder, its notifications are gone, and old links show that it is no longer available.
- Type never-valid characters (such as letters in a phone or code field). Confirm they're blocked with a short hint. Type a valid value in the wrong format and confirm it's accepted, then explained.
- **[Uploads]** Upload a photo with location data and confirm the stored and displayed copy has none.
- For each form with more than 8 fields across 2 or more topics, confirm it is split into titled expandable sections, the first is open, several can be open at once, and each header shows its status. Submit it with errors in two sections. Confirm both open and focus moves to the first incorrect field.

## 7. Writing and Content
- Confirm every stat, price, testimonial, customer name, and company, legal, or contact detail is from the user, a marked placeholder, or marked `app-standards: temporary`, and that each appears under Content sources in the delivery summary. Confirm none of them sits in JSON-LD, Open Graph, or security.txt.
- Apply every rule that needs judgment. List only the items you're unsure you got right under Items to double-check, then ask the user whether anything looks off (see `workflow.md`).
- Search site content for "X, not Y" and "X beats Y" lines, strings of short sentences or fragments, and instructions split across several sentences.
- Search all visible text, email templates, and legal pages for `—`, `–`, and ` - ` used as dashes. Expect zero.
- Search the same content for every term on the cliché list in `writing.md`. Expect zero.
- List every button and link label. Confirm each states a specific action or outcome and none matches the banned CTA list.
- Force each error state and read the message. Confirm it names the cause and a specific next step (except the generic account-privacy messages).
- Search for testimonials, statistics, user counts, and logos. Confirm each is real or a clearly marked placeholder listed in the delivery summary.
- Confirm dates, numbers, and currency are formatted with `Intl` and no ambiguous dates appear.
- **[Backend]** Review the schema. Confirm UTC `timestamptz` dates, no floating-point money, consistent naming, constraints, and migrations for every change.
- Search all visible text for `·`, `•`, `⋅`, `&middot;`, `&bull;`, and ` | ` used as separators. Expect zero.
- For every title or introduction that states a number ("4 steps"), count the items that follow. Confirm they match.
- List every section title. Confirm none is on the banned list in `titles-and-headings.md` and each describes its actual content.
- Confirm visible text uses curly quotes and apostrophes, and brand and product names carry `translate="no"`.
- Confirm every general message opening ("Something went wrong.") is followed by a specific cause and next step.
- Confirm prices in each context use the same number of decimal places.
- Confirm lists of three or more items use the Oxford comma, footer section titles and navbar labels use title case, and titles use proper punctuation.
- Confirm no section title contains a number.
- Confirm actions use buttons rather than links in a sentence, except below text that already has two or three buttons, and in long-form text.
- Confirm file sizes have no thousands separators and switch to MB at 1 MB.
- On articles, confirm the author is real and user-provided (or absent), the published and updated dates show, long articles have a table of contents, factual claims link to sources, and nothing is padded to a length.
- Confirm leading apostrophes curve correctly (’90s), ellipses use the … character, and dimensions use ×.

## 8. Navigation, Structure, and Search
- Confirm every "go back" link sits at the top left of the content, above the page title.
- Run a link checker on every internal and external link. Expect zero broken links and zero redirect chains.
- Confirm external links open in a new tab, links to non-function pages open in a new tab only from inside a task, and all other internal links open in the same tab. Every new-tab link has `rel="noopener noreferrer"` and a visible indicator.
- At mobile widths, open and close the navbar and confirm every item is reachable.
- Click the logo logged out and logged in. Confirm it goes to home and dashboard respectively (or home, when the app lives on a subdomain).
- Confirm the footer year is generated from the current date.
- Request a nonexistent URL and confirm the custom 404 page with a 404 status. Trigger a server error and confirm the 500 page.
- Confirm every page has a unique title in the "Site Name - Page Name" format.
- **[Web]** Confirm no page URL shows a file extension or trailing slash, and that the www variant, trailing slash, and extension URLs each 301-redirect in one step to the canonical URL.
- **[Web]** Confirm every page has a canonical tag and a meta description of one or two sentences within the length limits, saying what the page offers without repeating the title or listing keywords.
- **[Web] [Public]** Fetch each public page's raw HTML without running JavaScript. Confirm the main content and links are present.
- **[Web] [Public]** Run every page through the Rich Results Test or Schema Markup Validator. Expect zero errors and no placeholder values.
- **[Web] [Public]** Open the default preview image at full size and at about 300 px wide. Confirm it shows the logo or name and at most one short line, stays readable small, has nothing important near the edges, and is a PNG or JPEG under 5 MB.
- **[Web] [Public]** Confirm every page has the full Open Graph and Twitter Card set. For shareable items, confirm tags come from the item, preview images are 1200×630, and private items fall back to generic tags.
- **[Web] [Public]** Confirm sitemap.xml lists every public page and no private ones, robots.txt blocks private routes and points to the sitemap, and humans.txt exists and is linked.
- **[Web]** If a security contact was confirmed, confirm /.well-known/security.txt has valid `Contact` and `Expires` fields.
- **[Web]** For multilingual sites, confirm `hreflang` tags and a `lang` attribute on every page.
- Confirm navbar icon buttons have no border, outline, or background at rest, grow slightly and show a tonal rounded square on hover and focus, have a 44 px tap area and an accessible name.
- Confirm the navbar order matches `navigation.md`, element placement matches `layout-patterns.md`, and the page layout matches the standard for the app type (or the user approved the difference).
- Confirm every navbar item shares one vertical center, the links have equal gaps, the gap to the logo and to the right-hand buttons is 1.5 times that gap, and the links are either centered or start from the left.
- Confirm the accessibility link is in the bottom right of the footer (not the navbar), and on mobile the theme toggle comes before the menu icon.
- Open and close the mobile menu. Confirm it drops from the navbar as a full-width panel, animates in and out with the same type of animation at the same speed, has separator lines, and its icon swaps to a close icon without morphing.
- Confirm every dropdown animates in and out with the same type of animation at the same speed and uses a simple chevron.
- Confirm the logo is at the left edge, links are centered unless left-aligned was requested, the theme toggle is at the right edge after a gap 3 times the link gap, and on mobile the toggle sits just before the menu icon with a small gap.
- Confirm footer columns are at least 40 px apart on desktop and 32 px on small screens.
- Click each footer link. Confirm the page changes without the browser's loading bar where supported, or scrolls smoothly to the top.
- Narrow the window and confirm footer columns sit side by side as far as the width allows, with clear spacing.
- Switch language mid-task. Confirm the page, state, and input stay as they were, the choice is remembered, and formats follow the language.
- Confirm no FAQPage or HowTo markup was added for Google, no `llms.txt` or AI-specific files were added unless requested, and no text is hidden for search engines.
- Confirm Article markup has `datePublished`, `dateModified` once revised, and an author only when real.
- Confirm every page title reads "Site Name - Page Name" with a one- or two-word page name, and the home page uses the site name alone.

## 9. Accessibility and Theming
- Run axe-core on every page in light mode, dark mode, and high-contrast mode. Expect zero violations.
- Complete every main flow using only the keyboard. Confirm nothing is unreachable, tab order matches visual order, there are no keyboard traps, focus returns after closing modals, and Escape closes menus and modals.
- Confirm the skip link appears first and every focusable element shows a visible outline.
- Confirm every page has at least one `<h1>`, no skipped heading levels, and a `lang` attribute.
- Confirm every `<img>` has an `alt` attribute.
- **[Web]** Confirm the accessibility tree shows the expected landmarks, exactly one `<main>`, and every content element inside a landmark.
- **[Web]** Run the W3C Nu HTML Checker on every page. Expect zero errors.
- Zoom to 400% at 1280 px width. Confirm content reflows without loss or horizontal scrolling.
- Run a colorblindness simulation. Confirm no information is lost.
- Emulate `prefers-reduced-motion`, `prefers-contrast`, and forced colors. Confirm the site adapts automatically.
- Load the site fresh with the device set to the opposite theme. Confirm it still opens in the default theme. Switch themes, reload, and confirm the server renders the chosen theme with no flash.
- Toggle every theme and accessibility option. Screenshot each and confirm no broken layout or styling.
- Check text colors with an APCA contrast checker as well as WCAG.
- Confirm the site opens in the default theme recorded in the project file, the other theme is available through the toggle, and `color-scheme` matches the active theme.
- Switch themes and confirm the colors fade smoothly across the whole page, and change instantly with reduced motion.
- Confirm the theme toggle uses Tabler's `Sun` and `Moon`, and accessibility options sit in the account section or on a footer-linked "Accessibility" page, with no floating widget.
- Set the device's text size to its largest (Dynamic Type on iOS). Confirm all text scales and the layout holds.
- Confirm alt text describes each image in about 125 characters or fewer, with no file names, "image of," or keyword lists.

## 10. Legal, Privacy, and Compliance
- Confirm the builder was asked for legal details at the project start, and asked again after the first build if they did not answer.
- Search legal pages for open fields. Confirm each is listed in the delivery summary and no invented details appear.
- **[Web] [Data]** Load the site fresh and confirm no non-essential cookie or tracker is set before consent.
- Find every form or feature that collects personal data. Confirm each has a one-line notice under its submit button saying what's collected and why, linking to the privacy policy, that sign-up uses the standard Terms and Privacy Policy wording, and that marketing consent is a separate unchecked box.
- **[Web]** Load each page with a third-party embed. Confirm it shows a static preview until clicked or consented to, reserves its space, has a `title`, `loading="lazy"`, a `sandbox`, and a `frame-src` entry, and shows a plain link when the service is blocked.
- **[Web] [Data]** Enable one cookie category, save, and confirm only that category's cookies load. Visit another subdomain and confirm the choice carries over.
- **[Web] [Data]** Confirm the footer "Cookie settings" link reopens the preferences.
- **[Accounts]** Delete a test account. Confirm the confirmation shows the completion date, signing in during the grace period cancels deletion, and after deletion only legally required records remain, with personal details removed.
- **[Messaging]** Click an unsubscribe link while logged out. Confirm it works in one click. Opt out of one message type and confirm others still send.
- **[Accounts]** Trigger a password reset and email confirmation. Confirm both arrive through the production email provider.
- **[Payments]** Confirm the final total shown before payment matches the amount charged.
- Request account deletion on an account with a subscription. Confirm renewal turns off at once and the subscription ends when the deletion finishes.
- Confirm PostHog (or the chosen analytics) sets no cookies before consent, and session replay masks every input.
- Send each email template to Gmail, Outlook, and Apple Mail in light and dark mode. Confirm a plain-text version, a monitored reply-to address, and no tracking on transactional emails.
- On marketing emails, confirm double opt-in, the physical mailing address, and working one-click `List-Unsubscribe` headers. Confirm bounce and complaint webhooks suppress those addresses.

## 11. Security
- **[Backend]** Run the Supabase Security Advisor. Expect zero issues.
- **[Backend]** Query every user-data table with the anon key while logged out. Expect zero rows.
- **[Backend]** Log in as user A and request user B's records through the API. Expect zero rows or an authorization error.
- Search the client bundle for `service_role`, API secrets, and private keys. Expect zero.
- Request every admin route and API endpoint without authentication. Expect rejection.
- Exceed the rate limit on sign-in, code sending, and each external-API feature. Confirm requests are slowed or blocked with a clear message.
- Submit `<script>alert(1)</script>`, `javascript:` URLs and similar payloads in every input. Confirm they render as plain text or are blocked.
- Submit a state-changing request from a different origin, and one with a missing or invalid CSRF token. Confirm the server rejects both.
- **[Payments]** Send a webhook with an invalid signature and replay a valid one. Confirm both are rejected.
- Inspect cookies and confirm session cookies are HttpOnly, Secure, SameSite, and scoped to the right subdomain.
- Inspect localStorage, sessionStorage, and IndexedDB while logged in. Confirm only interface preferences and encrypted, unreadable unsent work are stored.
- Check URLs, page source, console output, error messages, and API responses for user data, tokens, or unneeded fields. Expect none.
- **[Web]** Confirm the CSP has no `'unsafe-inline'` or `'unsafe-eval'` for scripts, static pages use hashes, and dynamic pages use nonces.
- **[Web]** Check headers with Mozilla HTTP Observatory. Confirm all required headers are present and no `X-Powered-By` or versioned `Server` header appears.
- **[Web]** Complete each provider sign-in and payment flow. Confirm the Cross-Origin-Opener-Policy does not break it.
- Run `npm audit` and Gitleaks. Expect zero high or critical issues.
- Search the production build for `.map` files, `console.log`, `debugger`, `localhost`, test keys, and seed data. Expect zero.
- **[Web]** Request `/.git/`, `/.env`, and common directory paths on the deployed site. Expect 404 or 403.
- Search the frontend bundle, frontend environment variables, network responses, console output, and browser storage for secrets. Expect none, except keys a service designs to be public (such as the Supabase anon key and the Stripe publishable key).
- Confirm rate limits apply per user and per IP address through Upstash (or the chosen store) on the server, hold across server instances, return 429 with `Retry-After`, and that the host's DDoS protection is on.
- **[Accounts]** Confirm refresh token rotation and reuse detection are on. Sign out, then try the old refresh token. Confirm it's refused. Use "Sign out of all other devices" and confirm the other sessions' tokens stop working. Leave the app idle past its timeout and confirm token refreshes don't keep the session alive.
- Try SQL, HTML, script, shell, path, header, and spreadsheet formula input in every field. Confirm each is stored and shown as plain text and never runs.
- Change the password, email, two-factor settings, and payment details. Confirm each asks for the password (and a two-factor check when it's on), and sends a security email, with an email change notifying both addresses.
- Confirm reset and verification links work once and expire after 15 minutes, and that 5 wrong attempts start a cooldown with the time to wait shown. Trigger the cooldown 3 times in a row and confirm the account locks, the owner gets an unlock email, and the lock lifts after 24 hours.
- Confirm API responses send `X-Content-Type-Options: nosniff`, and `Cache-Control: no-store` on private data.
- Confirm AI model calls go from the server through the AI gateway, never from the browser or a local developer proxy.
- **[MCP]** Connect an AI tool to the MCP server. Confirm sign-in and a consent screen appear the first time, tokens for other servers or in URLs are rejected, read and write are separate permissions, destructive tools ask to confirm, and disconnecting under "Connected apps" revokes access at once.

## 12. Performance and Reliability
- Open the console on every page and through every main flow. Expect zero errors.
- **[Web]** Run PageSpeed Insights (public pages) or Lighthouse (other pages) for mobile and desktop. Confirm Performance, Accessibility, and Best Practices are 90+ everywhere, SEO is 90+ on indexable public pages, and Core Web Vitals pass.
- **[Web]** Measure first-party initial JavaScript. Confirm it is at or under 170 KB compressed.
- Throttle the network and force request failures. Confirm retries stop at three and a clear message with a retry option appears.
- Take heap snapshots before and after opening and closing each major view several times. Confirm memory returns to baseline.
- Trigger a test error and confirm Sentry captures it with no personal data, sets no cookies, and has Session Replay off.
- **[Accounts]** Sit idle past the warning time. Confirm the warning appears and a server-side draft is saved.
- **[Accounts]** Log out, press the back button, and confirm no private page or data appears.
- **[Accounts]** Reuse an expired session token against the API. Expect rejection.
- With CPU and network throttling on, confirm interactions stay responsive and long lists render only visible rows.
- Time create, update, and delete requests. Confirm each completes in under 500 ms.
- Go offline mid-task, then switch networks. Confirm unsent work survives a closed tab, can't be read in developer tools, and sends when the connection returns.
- Drop the connection during a payment. Confirm the app checks the payment's status before showing a result and never charges twice.
- Put the app in the background and bring it back. Confirm the session is checked, data refreshes, and the user's place is kept.
- Open the app in two tabs and change data in one. Confirm the other updates, and that saving out-of-date data is stopped with a choice.
- Block each outside API in turn. Confirm the page still works, showing cached data or a retry message, with no endless spinner.
- Watch the network panel while using the app. Confirm no duplicate, chained, or looping requests, stale requests are cancelled, and lists are paginated.
- Turn on Save-Data or Low Data Mode and a power-saving mode. Confirm images get smaller, video doesn't autoplay, and background refresh and animation drop.
- Confirm slow work (emails, exports, processing) runs as background jobs with an immediate response.

## 13. Web Compatibility and Delivery
- Run the Playwright checks in Chromium, Firefox, and WebKit.
- **[Public]** Disable JavaScript and load each public page. Confirm core content and navigation show with clean formatting.
- Confirm the viewport meta tag is present on every page and does not disable zoom.
- Emulate print media on each page and save a PDF. Confirm hidden elements leave no gaps, formatting stays consistent, and dedicated print layouts render correctly.
- Request each page and a hashed asset twice with `curl`. Confirm caching headers match the table, ETags return 304 on the second request, and responses are Brotli-compressed.
- Confirm the full favicon set and web manifest exist and load.
- Confirm `vercel.json` (when present) parses as JSON, starts with the `$schema` line, uses no legacy properties (`name`, `version`, `alias`, `builds`), and has every header value on one line. Run `vercel build` when the Vercel CLI is available.
- On a desktop browser, confirm the page doesn't rubber-band when scrolled past its ends, and pull-to-refresh still works on a phone.
- With macOS "Show scroll bars" set to "Always," confirm no unneeded scrollbars appear.
- Confirm `theme-color` matches the page background in each theme.
- Confirm Basecoat UI and other packages are installed through npm with no CDN files, Basecoat's shadows are off, and its theme switcher starts in light mode.
- For pages built without React, confirm DaisyUI is installed through npm with no CDN files, its theme sets `--depth: 0` and `--noise: 0`, and its colors and radius follow the color rules and the radius scale.
- Confirm every icon name, component, class name, and config key that comes from a package exists in the installed version (check its files or type definitions, or its official docs).
- For native apps, confirm the platform stack (SwiftUI, Jetpack Compose, or Qt 6), that Expo was used only for previews, the store payment rules, and Qt's license terms.

## 14. Accounts, Sign-In, and Onboarding
- Sign up with "Name@Example.com", then try "name@example.com". Confirm the second is treated as the same account and the response does not reveal that the account exists.
- Try signing in with a wrong password and resetting the password for an unregistered email. Confirm both messages are generic.
- Sign up with email, then sign in with Google using the same verified email. Confirm it lands in the same account.
- Sign up with Google. Confirm age is collected as the first onboarding step and the app stays locked until it is given.
- Confirm sign-up shows terms and privacy links (including next to provider buttons) and an unchecked marketing opt-in.
- Confirm every provider button follows its brand guidelines and all share one size and layout.
- Enter passwords that miss each requirement and a known breached password. Confirm each is rejected and the checklist updates on every keystroke.
- Try to disconnect the last sign-in method. Confirm it is blocked.
- Enable each two-factor method. Confirm sign-in requires it, recovery codes work only once, and "Trust this device" is absent where it should be.
- Complete onboarding, and leave halfway through on a second account and return. Confirm progress resumes from the server and every step involves a real action.
- Before verifying an email, confirm the app opens with an inline reminder and that messaging, payments, and sensitive features stay locked.
- Change the email and password. Confirm each requires the password, the old address gets a notification, other sessions are signed out after the password change, and a security email is sent.
- Download the user's data. Confirm the file includes everything stored about the user and no other users' personal data.
- Count the steps to cancel, delete the account, and request data deletion. Confirm each is no more than sign-up took (excluding one re-authentication and one confirmation) and none requires contacting support.

## 15. Components
- Confirm only tags (colored background, under their text, icons in the tag's text color) and badges on buttons or icons are used, and no chips. In tables, confirm a tag sits alone in its own column, with nothing else in that cell.
- Trigger each kind of toast and confirm its position by type, the card color (never pastel), about 8 px radius, about 400 ms fades, success toasts closing about 4 seconds after fading in, and a close button whose highlight covers the toast's full height.
- Confirm the navbar's active-item highlight fills the navbar's full height, and that status text such as "Copied" appears under its button without shifting the layout.
- Confirm dashed borders are thin and match the input border color.
- Confirm cards are used only for collections of separate items.
- Confirm cards in each group share one image ratio, one internal order, and one padding size, stay the same height in a row, and line up their actions at the bottom.
- Confirm clickable cards have a single stretched link and no nested links or buttons inside links, and at most one primary and one secondary action.
- At every test width, with text 40% longer and at 200% text size, check every text element's bounding box against its neighbors inside each card. Expect no overlaps.
- Confirm every download uses a button with a download icon, a label naming the file and format without the size, the `download` attribute, and `Content-Disposition: attachment`.
- On websites, confirm tooltips use the `title` attribute and icon-only buttons also have an `aria-label`. In apps, confirm no element uses the `title` attribute as a tooltip, and every custom tooltip appears on hover and keyboard focus, closes with Escape, has no interactive content, and its information is available on touch devices.
- Confirm most cards have a visual, no card icon is tilted or animated, buttons in cards of one section match in size and position, and non-clickable cards don't animate on hover.
- Confirm pages that are mostly a timeline or list of steps use a card per step, and that large blocks of text are broken up with visuals or bento grids.
- Confirm no grid leaves an empty space where a card could go, and no card looks stretched to fill a row.
- Confirm popouts from screen corners sit flush against the nearest edges, with square corners on the edge sides unless rounded ones were requested.
- Confirm information cards use the page background or a neutral surface with a border, never pastel or pale tinted fills.
- Confirm card grids avoid rows of three (2 or 4 columns, or a bento layout for exactly three items).
- Measure spacing in the browser at each standard width. Confirm each section has equal space above and below and equal side margins, and grid gaps match horizontally and vertically.

## Trials and Subscriptions
- **[Trials]** Confirm the trial length, exact end date, price after the trial, billing frequency, and how to cancel appear next to the start button, and that consent to a card charge is never pre-checked.
- **[Trials]** Change the browser clock and edit any client-side trial values. Confirm access is unchanged, because the server decides.
- **[Trials]** With Stripe test clocks, confirm the reminder email arrives at the required time before the first charge, the in-app banner appears in the last 3 days, and the trial converts or ends correctly.
- **[Trials]** Cancel during a trial. Confirm access continues to the end date, no charge is made, and a confirmation email arrives.
- **[Trials]** Try a second trial with the same account, the same Gmail address with dots or a `+tag`, and the same card. Confirm all are refused.
- **[Trials]** For trials without a card, confirm data is kept after the trial ends and a deletion warning is scheduled.
- **[Payments]** For plans of a year or longer, confirm a renewal notice is scheduled 30 days before renewal. Confirm price changes trigger a notice at least 30 days ahead.
- **[Payments]** Fail a renewal payment. Confirm retries, a banner, and an email with an update link, and that the account is limited, not deleted.
- **[Payments]** Confirm payments use Stripe Checkout or the Payment Element (no hand-built card form), with Stripe Tax, Radar, Smart Retries, and the Customer Portal set up, and that cancelling through the portal follows the easy-exit rules.
- **[Payments]** With Stripe test clocks, run each event in the Emails and Notifications table in `trials-and-subscriptions.md`. Confirm each sends its email from the listed sender and shows its result in the app.

