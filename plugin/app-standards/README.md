<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/EJGCodes/app-standards-skill/main/docs/images/banner-dark.png">
  <img src="https://raw.githubusercontent.com/EJGCodes/app-standards-skill/main/docs/images/banner-light.png" alt="app-standards banner: one standard for visual style, typography, writing, accessibility, security, and performance">
</picture>

<p>
  <img alt="Version 3.0" src="https://img.shields.io/badge/version-3.0-2F5BC4">
  <img alt="MIT license" src="https://img.shields.io/badge/license-MIT-2F5BC4">
  <img alt="Claude Code plugin" src="https://img.shields.io/badge/Claude_Code-plugin-2F5BC4">
  <img alt="Claude skill" src="https://img.shields.io/badge/Claude-skill-2F5BC4">
</p>

app-standards is a set of rules Claude follows when it builds or changes a website, web app, or desktop or mobile app. The rules cover design, UX, writing, accessibility, SEO, legal and privacy, security, sign-in, and performance.

It comes in two forms. The plugin, for Claude, Codex, Antigravity, Grok Build, and Cursor, adds commands, a separate reviewer that checks the AI’s work, and hooks that flag problems while it edits files. The standalone skill holds the same rules on their own, for places where plugins can’t be installed, and works in other AI tools that read `SKILL.md`, such as the Gemini app, the Grok app, and GitHub Copilot. Install it in those with `npx skills add EJGCodes/app-standards-skill`. In-game interfaces are out of scope.

## Quick start

In Claude Code:

```bash
/plugin marketplace add EJGCodes/app-standards-skill
/plugin install app-standards@app-standards-marketplace
```

In the Claude app or Cowork, download `app-standards.plugin` from the [latest release](https://github.com/EJGCodes/app-standards-skill/releases/latest), then upload it in Customize, on the Plugins tab.

In Codex CLI, run `codex plugin marketplace add EJGCodes/app-standards-skill`, install App Standards from `/plugins`, and trust its hooks in `/hooks`.

In Antigravity CLI, run `agy plugin install https://github.com/EJGCodes/app-standards-skill/tree/main/plugin/app-standards`.

In Grok Build CLI, run `grok plugin marketplace add EJGCodes/app-standards-skill`, then `grok plugin install app-standards --trust`.

After that, ask Claude to build something as you normally would. For a new project, `/app-standards:new-app` followed by a sentence about the project sets up the project file first. Other ways to install, including the standalone skill, are in [docs/installing.md](https://github.com/EJGCodes/app-standards-skill/blob/main/docs/installing.md).

## What Claude does differently with the rules

AI-built sites tend to repeat the same defaults. The rules replace them with specific requirements that Claude checks before it hands the work back.

| Common AI default | With app-standards |
|---|---|
| A purple-to-pink gradient hero and a drop shadow on every card | One main color, with borders and tonal surfaces for depth. Gradients are limited to a few cases, such as a soft landing page background |
| Inter or Geist, loaded from Google Fonts | An approved font such as Source Sans 3 or IBM Plex Sans, served from the site itself |
| “Get Started” and “Learn More” buttons | Buttons that name the action, such as “Create account” or “Book a 30-minute call” |
| Invented testimonials, user counts, and client logos | Real content, or clearly marked placeholders that the build summary lists for you to fill in |
| Em dashes, and headings like “Why it matters” | Plain punctuation, and headings that describe the section below them |
| Emoji icons, or three icon sets mixed together | One icon set per project: Font Awesome Free by default, then Tabler Icons or Solar |
| A newsletter popup the moment the page loads | Nothing on page load except notices about something that happened, such as an expiring trial. Marketing popups wait until the page has loaded and close easily |
| A login token kept in localStorage | Sessions in HttpOnly, Secure, SameSite cookies, with row-level security on the database |
| A double-click on “Pay” that charges twice | The button locks on the first click, and the request carries an idempotency key |

## Catching problems while Claude edits

![The lint script scanning a sample page and reporting 12 possible violations, including a banned font, a shadow, a gradient, an em dash, and a login token in localStorage.](https://raw.githubusercontent.com/EJGCodes/app-standards-skill/main/docs/images/lint-demo.gif)

This is the lint script’s real output for a [sample page](https://github.com/EJGCodes/app-standards-skill/blob/main/examples/lint-demo/index.html) written with common AI defaults. In Claude Code and Cowork, the same checks run after every file Claude edits, so Claude hears about each problem right after making it. All 28 checks are listed in [docs/lint-checks.md](https://github.com/EJGCodes/app-standards-skill/blob/main/docs/lint-checks.md).

## What the plugin includes

| Part | What it does |
|---|---|
| `standards` skill | The rules in 15 sections, plus 28 reference files that Claude reads only when a task needs them |
| `/app-standards:new-app` | Asks what your description leaves open, recommends a stack, and writes the project file |
| `/app-standards:audit` | Reviews an existing project and saves every finding with evidence, without changing project files |
| `/app-standards:fix` | Fixes saved findings in small phases and verifies each one, running an audit first if needed |
| `/app-standards:launch-tasks` | Writes `LAUNCH-CHECKLIST.md`, listing the launch tasks only you can do and how to do each one |
| `standards-reviewer` agent | Checks builds and verifies fixes, separately from the session that did the work. It never edits files |
| `standards-fixer` agent | Fixes one phase of findings at a time, starting fresh for each phase |
| Lint hook | Runs after each edit and reports problems such as banned fonts, shadows, unsafe HTML, and tokens in browser storage |
| End-of-turn hook | Before Claude finishes a turn, makes it fix dashes, separator characters, banned fonts, encoded images, and vague section titles left in the files it changed |
| Session start hook | Tells Claude the rules apply when it opens an application folder |

## How audit and fix work

```mermaid
flowchart LR
    A["/app-standards:audit"] --> B["Findings saved with evidence<br/>in .app-standards/audit.json"]
    B --> C["Judgment calls<br/>asked up front"]
    C --> D["Fix one phase"]
    D --> E["Phase verified"]
    E -->|More phases| D
    E -->|All phases done| F["Report from the saved file"]
    F --> G["Findings file deleted<br/>once nothing is open"]
```

Every finding records the file, the line, and the exact text that breaks the rule, so the fix never works from memory. Phases go from Critical to Low, and anything you choose to keep is recorded as an exception, so later audits leave it alone. The details, including the options for fixing one phase or one severity at a time, are in [docs/using.md](https://github.com/EJGCodes/app-standards-skill/blob/main/docs/using.md).

## What the rules cover

Each rule carries a tag such as Accounts, Payments, or Web, and the project file decides which tags apply. A native app skips web-only rules, and a site without accounts skips sign-in rules.

<details>
<summary>All 15 sections</summary>

| Section | What it covers |
|---|---|
| 1. Color and visual style | One main color balanced 60-30-10, depth from borders and tonal layers with no shadows, and a short list of places gradients are allowed |
| 2. Typography | Approved fonts only, served from the site, with a clear size hierarchy and tabular numbers wherever numbers line up |
| 3. Layout | The standard layout for each kind of app, fully responsive, with symmetric spacing and tables that turn into cards on small screens |
| 4. Icons, images, and media | Font Awesome Free by default (then Tabler Icons or Solar), official brand logos, your own images or free stock, and compressed media |
| 5. Motion and interaction | Every change is handled cleanly with no abrupt layout jumps, a double click never repeats an action, and loading states don’t flicker |
| 6. Forms | The right input types, flexible input formats, and validation messages that say how to fix the problem |
| 7. Writing | No em dashes or clichés, buttons that name their action, and every fact either yours or clearly marked |
| 8. Navigation and search | Navbar order and spacing, the mobile menu, the footer, clean URLs, structured data, and error pages |
| 9. Accessibility and theming | WCAG 2.2 AA, full keyboard support, screen reader support, and light and dark themes |
| 10. Legal and privacy | Legal pages, cookie consent, account deletion, email deliverability, and the rules for free trials and renewals |
| 11. Security | Row-level security in Supabase, a strict Content Security Policy, the OWASP Top 10, and nothing sensitive stored in the browser |
| 12. Performance | PageSpeed scores of 90 or more, a JavaScript budget, retries, and offline handling |
| 13. Web compatibility | Browser support, fallbacks for when JavaScript fails, print styles, and caching headers |
| 14. Accounts and onboarding | Sign-in through providers, two-factor authentication, interactive onboarding, and an account section |
| 15. Components | Interaction states for every control, cards, tags and badges, toasts, bento grids, timelines, tooltips, and download buttons |

</details>

## Where each part runs

In Claude:

| Part | Claude chat | Cowork | Claude Code |
|---|---|---|---|
| Rules | Yes | Yes | Yes |
| Commands | Yes | Yes | Yes |
| Audit and fix | One phase per message | All phases in one go | All phases in one go |
| Reviewer and fixer agents | No. Claude checks its own work with the lint script | Yes | Yes |
| Hooks | No | Yes | Yes |

In other coding tools, with the plugin:

| Part | Codex | Antigravity | Grok Build CLI | Grok Build desktop and Cursor |
|---|---|---|---|---|
| Rules | Yes | Yes | Yes | Yes |
| Commands | Yes, named with `$` | Yes, named with `/` and no prefix | Yes, named with `/` | Yes, named with `/` |
| Audit and fix | All phases with the optional agents, otherwise one per message | All phases with the optional agents, otherwise one per message | All phases in one go | All phases in one go |
| Reviewer and fixer agents | Optional, installed separately | Optional, installed separately | Yes | Yes |
| Hooks | Yes, once you trust them (desktop app and CLI) | Yes (lint findings in App 2.38 and CLI 1.5.22 or later) | Yes, once you trust the plugin | Yes |

In chat apps and other tools, with the standalone skill:

| Part | ChatGPT | Gemini app | Grok app | Other AI tools |
|---|---|---|---|---|
| Rules | Desktop app now; web and phones once listed | Yes, uploaded on the web or a Mac | Yes | Yes |
| Commands | No. Ask in plain words instead | No. Ask in plain words instead | No. Ask in plain words instead | No. Ask in plain words instead |
| Audit and fix | One phase per message | One phase per message | One phase per message | One phase per message |
| Reviewer and fixer agents | No | No | No | No. The AI checks its own work with the lint script |
| Hooks | No | No | No | No |

## Documentation

- [Installing](https://github.com/EJGCodes/app-standards-skill/blob/main/docs/installing.md): every install method, the standalone skill, other AI tools, and requirements
- [Using the plugin](https://github.com/EJGCodes/app-standards-skill/blob/main/docs/using.md): starting a project, building, auditing, fixing, and launch tasks
- [The project file](https://github.com/EJGCodes/app-standards-skill/blob/main/docs/project-file.md): `.app-standards.json` and rule exceptions
- [Lint checks](https://github.com/EJGCodes/app-standards-skill/blob/main/docs/lint-checks.md): every check, what the hooks skip, and scanning a whole project
- [Changelog](https://github.com/EJGCodes/app-standards-skill/blob/main/CHANGELOG.md): what changed in each version

## Security

The hooks run on your computer with your permissions. They read project files and print messages, and they make no network requests. The only file they write is a short list of the files edited in the current session, kept in your system’s temporary folder so the end-of-turn check knows what to look at again. As with any plugin, read `plugin/app-standards/hooks/scripts/` and `plugin/app-standards/skills/standards/scripts/` before you install it.

## Contributing

Suggestions and fixes are welcome through issues and pull requests. [CONTRIBUTING.md](https://github.com/EJGCodes/app-standards-skill/blob/main/CONTRIBUTING.md) explains how to change a rule and how the repository is laid out.

## License

[MIT](https://github.com/EJGCodes/app-standards-skill/blob/main/LICENSE)
