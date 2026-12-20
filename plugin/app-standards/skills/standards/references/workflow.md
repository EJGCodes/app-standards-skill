# Workflow

Read this at the start of every build: a new project, a change to an existing one, or a review. It covers how to set up, which tools to use, and how to deliver.

## Project Start
At the start of a new project, ask the builder (together with any other setup questions):
- The details needed for legal pages (listed in `legal-and-privacy.md`).
- Brand colors. If the user has none, show a few accent color options as swatches and wait for a choice. If the user doesn't answer, pick one, say which and why, and record it in the project file.
- The default theme: light unless the builder wants dark. The other theme is always available.
- A logo and favicon. Without a logo, set the site name as text in the site's main font, with nothing beside it (see `icons-and-media.md`). Without a favicon, use a generic neutral placeholder and list it under Content sources in the delivery summary.
- Whether the application is creative, if unclear.
- Which frontend to use, if unclear (see Frontend and Hosting).
- Icons only if the user brings them up. Otherwise use Font Awesome Free without asking.
- **[Trials]** Whether the trial collects a card (always recommend it), the trial length, and the price after the trial.

If the builder does not answer the legal questions, build with labeled placeholder fields and ask again after the first build is done. Never ask for personal information about team members.

## Creative Applications
Creative applications are those whose main purpose is art, design, media, games, entertainment, or personal expression. If unclear, ask. Several rules differ for them: how icons are colored and framed, a more personal tone on error pages, and longer sessions.

## Frontend and Hosting
- Leave the frontend choice open unless the user specifies one, with one requirement: **[Web] [Public]** public pages must be server-rendered or statically generated, so search engines and social preview bots can read them. A client-only app is allowed only for pages behind login.
- Recommend the default stack below for new projects. Existing projects keep the stack they already use, and the user's choices always win.

- When building a new app inspired by the user's old one, fix every conflict with these standards that the original has, instead of copying it over.

### Default Stack
| Part | Default |
|---|---|
| Styling | Tailwind CSS |
| Framework | **Next.js** for full web apps. **Vite** with React for simple apps and internal dashboards (behind a login, with no search needs). **Astro** for content-focused sites such as marketing pages, blogs, and docs, since it ships very little JavaScript |
| Components and layout | **Basecoat UI** for simple components and layout. **DaisyUI** for pages built without React |
| Complex animated elements | Animation tooling chosen to fit the project (see below) |
| Database and sign-in | Supabase |
| Payments | Stripe |
| Email | Resend, with React Email for templates |
| Analytics | PostHog |
| Error monitoring | Sentry, with personal data stripped and Session Replay off |
| Rate limiting | Upstash (`@upstash/ratelimit` with Upstash Redis) on the server, behind the host's firewall |
| Routing AI model calls | A production AI gateway: the Vercel AI Gateway by default, or OpenRouter |
| Hosting | Vercel |

- **React, without overusing it.** Build page content and animations from component libraries (Basecoat UI) and element frameworks, not hand-built React components everywhere. Use React for application logic and interactive state. Static content renders on the server as plain HTML, and in Astro, React appears only in small interactive islands.
- **Basecoat UI:** install `basecoat-css` through npm (it needs Tailwind CSS 4.3 or later; check the current docs), never its CDN files. Its style packs include shadows, so turn them off. Map its theme to the main color, the neutrals, and the radius scale. Prefer its native-element components (such as `<dialog>`). Its theme switcher must follow the light-by-default rule in `accessibility-and-theming.md`, not the device setting.
- **Pages without React:** when the user wants a page or app built with plain HTML and CSS for layout, use **DaisyUI** for styling, installed from its official npm package (`daisyui`, with Tailwind CSS 4; check the current docs), never its CDN. Its custom theme sets `--depth: 0` and `--noise: 0` (depth adds shadows and noise adds grain), and maps its colors and radius settings to the color rules and the radius scale.
- **Complex animated elements** (animated backgrounds, hero sections): use CSS for anything simple. For complex pieces, choose a well-maintained animation library that fits the framework: a React animation library in Next.js and Vite apps, and lightweight, framework-free options in Astro and Basecoat pages. Every animation follows the motion rules in `ux-patterns.md`, including reduced motion.
- **AI model calls:** route them through the AI gateway from the server, with keys kept on the server, fallback models for outages, and the rate limits in `security.md`. Never route an app's requests through a local developer proxy or an unofficial "free" model route.
- When the app has accounts and the user still chooses a client-only frontend, follow the client-side rules in `security.md` and note the tradeoff in the delivery summary.
- **[Web]** Host on Vercel unless the user specifies otherwise. Always write the header, redirect, and clean URL configuration for whichever host is used.

## Native and Desktop Applications

### Native Stacks
Recommend these for new native projects, alongside the shared services in the Default Stack (Supabase, Stripe, Resend and Upstash from the server, PostHog, Sentry, and the AI gateway, each through its official SDK for the platform):

| Platform | Default |
|---|---|
| iOS | Swift with SwiftUI, built in Xcode. Supabase's Swift SDK, Sign in with Apple wherever other sign-in providers are offered, and PostHog's iOS SDK |
| Android | Kotlin with Jetpack Compose, built in Android Studio. Supabase's Kotlin SDK, Credential Manager for Google sign-in and passkeys, and PostHog's Android SDK |
| Desktop (Windows, macOS, and Linux) | Qt 6, with Qt Quick (QML) for the interface and C++ for the logic. Use Qt Widgets for traditional tool-style apps |

- **Expo is only for previews.** Use Expo (Expo Go or Snack) to preview and simulate mobile layouts, including how a mobile web app's layout looks on a real phone. Never use it to build the production app.
- **Store payments:** digital goods and subscriptions sold inside iOS and Android apps follow each store's payment rules (App Store in-app purchase and Google Play Billing where required). Use Stripe for physical goods, services, and anything the stores allow outside their billing.
- **Qt licensing:** Qt's open-source edition is under the LGPL (and GPL for some modules). Link Qt dynamically, keep its license notices, and don't use GPL-only modules in closed-source apps. Otherwise the user needs a commercial Qt license; say so before building.
- Skip rules tagged **[Web]**.
- Follow the intent of every other rule through the platform's equivalent: native animation APIs instead of CSS transforms, the OS keychain instead of HttpOnly cookies, platform accessibility APIs instead of ARIA, platform text layout controls instead of `text-wrap`, a settings screen instead of an `/account` page, and each platform's native provider sign-in flow.
- Verify with the platform tools in `testing-tools.md`.

## Environment Limits
- Some environments cannot support every rule (for example, a single-file HTML page has no server for headers or a sitemap).
- Never fake compliance. Implement the closest version the platform allows, and list what could not be implemented in the delivery summary.

## Existing Projects
- Apply every rule to anything new you build or change.
- Do not rewrite existing code only to fix rule violations unless asked.
- After completing your edits, list existing violations in the delivery summary and recommend that the user fix them.

## Project File
`.app-standards.json` in the project root records the project's tags, app type, frontend, host, brand choices, and approved rule exceptions. Read it at the start of any work on the project. When the user explicitly overrides a rule, record the exception there. Format in `project-file.md`.

## Platform Tools
Some platforms add these tools. `platforms.md` says which ones your platform has, and what to do without them.
- **Lint hook:** after each file edit, a hook may report possible violations. Fix each one, or, if the user explicitly approved it, record it as an exception in the project file.
- **End-of-turn check:** lists any dashes, separator characters, banned fonts, encoded images, or pasted icon drawings, and banned section titles left in files changed during the turn. Fix every one before finishing. After two attempts, the check lets the turn end, and anything still open goes in the delivery summary.
- **Commands:** new-app (project setup), audit (find problems and save them), fix (fix saved problems in phases, auditing first if needed), and launch-tasks (builder launch checklist).
- **Agents:** the reviewer agent (read-only; audits and verifies) and the fixer agent (fixes one phase of findings at a time).

## Verification
- Before delivering, run every applicable check in `verification-checklist.md`.
- When the reviewer agent is available, delegate verification to it in build review mode instead of checking your own work. Give it the project folder, the applicable tags, this skill's directory, and the Content sources list. Fix what it reports, then run it once more. Stop after two rounds and list anything still open in the delivery summary.
- Without the agent, also run this skill's lint script on the project: `node scripts/lint.js --scan <project folder>` from this skill's directory (`bash scripts/lint.sh` reads one file at a time when Node isn't available).
- If a check cannot be run in the current environment, list it under "Unverified checks." Never report an unrun check as passed.
- Report measured values (PageSpeed and Core Web Vitals scores, contrast ratios, file sizes, load times) only from tool output, and name the tool. Never estimate one. A value that wasn't measured is an unverified check.

## Third-Party Details
- Before using a package's components, class names, icon names, config keys, or install commands, confirm them from the installed package (its files or type definitions) or its official docs, never from memory.
- If neither is available, say which details couldn't be confirmed and list them under "Unverified checks."
- Rules here that name versions or dated specs (marked "check the current docs") can change upstream. Check the current docs before relying on those details.

## Items to Double-Check
Apply every rule that needs judgment while building, every time, even when you're not sure you got it right. These include pastel colors, low-value subtitles, corporate jargon, decorative content, and any other rule that calls for a decision. Many have a "Test" line under them: use it where there is one, and the rule's own wording where there isn't.
- When you're unsure whether you applied one of these rules correctly, list the item under "Items to double-check": the file and the element or text, the rule, what you did, and why you're unsure.
- Don't list items you're confident about. This is a short list for the user to look over, not a record of every decision.
- After the list, ask the user whether anything looks off, and fix what they point out.
- Leave the heading out when there's nothing you're unsure about.

## Unverified Checks
An unverified check means the skill worked as intended: it couldn't run a check, so it reported that instead of guessing a pass.
- Give each unverified check its reason. Common reasons:
  - **Tool not available here:** no browser or Playwright, no Node, or a platform tool (Xcode, Android Studio) that this environment doesn't have.
  - **No network access:** the check needs an outside service, such as PageSpeed Insights or a link checker.
  - **Needs a person:** screen reader testing, or testing on a real phone.
  - **Needs a live site or real accounts:** checks that need a deployed URL, real email delivery, live payments, or keys the project doesn't have yet.
  - **Blocked by the environment:** a command was refused or timed out.
- After the delivery summary (and after an audit or fix report), list every unverified check with its reason, then ask the user which ones to check again. Use the question tool when it's available, with one option per check and several selections allowed (split across several questions when there are more than four); otherwise ask in text.
- For each check the user picks: when what blocked it can be fixed now (the user gives a live URL or keys, or approves installing a project dev dependency such as Playwright), run it again and report the result. When it's still blocked, explain how the user can run it themselves (the tool and steps from `testing-tools.md`), and keep it unverified.
- Never mark a rechecked item as passed unless the check actually ran.

## Delivery Summary
End every build with a summary using these headings. Omit any heading with nothing to report.
- **Not implemented**: applicable rules the platform could not support, and why.
- **Items to double-check**: items where you're unsure you applied a rule that needs judgment correctly, followed by asking the user whether anything looks off (see Items to Double-Check).
- **Unverified checks**: checks that could not be run, each with its reason (see Unverified Checks), followed by the question about which to check again.
- **Open legal fields**: placeholder fields the builder still needs to complete, with a recommendation for legal review before launch.
- **Content sources**: every factual claim written (stats, prices, testimonials, customer names, company, legal, and contact details), marked "from you" with where it came from, "temporary," or "placeholder," and every placeholder image, favicon, and logo. Mark every temporary value and placeholder "replace before launch" (see Truthfulness in `writing.md`).
- **Builder launch tasks**: every applicable task from `web-developer-checklist.md`, explained using `launch-task-guide.md`.
- **Security issues needing attention**: audit or scan findings that could not be fixed.
- **Existing violations**: rule breaks in code you did not write, with a recommendation to fix them.
- **Notes**: anything else the builder needs to know.
