---
name: new-app
description: Sets up a new application project under the app-standards rules by asking the project-start questions, recommending a stack, and writing the .app-standards.json project file.
argument-hint: "[short description of the app]"
disable-model-invocation: true
metadata:
  internal: "true"
---

# New App Setup

The standards skill's folder (written below as `<standards folder>`) sits next to this skill's folder: `../standards/` from here. In Claude Code it's `${CLAUDE_PLUGIN_ROOT}/skills/standards`.

Set up a new project so every later session builds it to the app-standards rules.

## 1. Load the standards
Load the `standards` skill from this plugin. Then read:
- `<standards folder>/references/project-file.md`
- `<standards folder>/references/layout-patterns.md`, to name the standard layout for the app type
- The Legal Questions section of `<standards folder>/references/legal-and-privacy.md`

## 2. Check for an existing project file
If `.app-standards.json` already exists in the project root, read it, show the user its current settings, and ask only what they want to change. Otherwise continue.

## 3. Ask the setup questions
Use the description the user gave with the command (`$ARGUMENTS` in Claude Code), if any, to skip anything it already answers. Ask the rest in as few rounds as possible, using AskUserQuestion when available:
1. **Platforms:** web, desktop, iOS, Android.
2. **Features:** accounts, payments, a free trial, file uploads, email or text messages, public pages or public user content, and an MCP server for AI tools. For a free trial, also ask whether it collects a card (always recommend it), its length and the price after it. Derive the applicability tags from the answers. Add `Backend` when any feature needs a server or database, and `Data` when personal data or non-essential cookies are involved.
3. **Sensitive data:** health, financial, precise location, government ID, or anything involving minors.
4. **App type:** professional or creative. Ask only if the description doesn't make it clear.
5. **Frontend:** recommend per the Default Stack in the Frontend and Hosting section of `<standards folder>/references/workflow.md` (Next.js, Vite, or Astro by project type, with Tailwind CSS and Basecoat UI), and let the user choose.
6. **Host:** Vercel unless the user prefers another.
7. **Regions:** where the app operates or has users.
8. **Brand colors:** ask whether the user has brand colors. If not, show a few accent color options as swatches (with their names and how each suits the app) and let the user choose. Never pick one without asking. If the user skips, pick one, say which and why, and record `"accentColor": "ai-chosen"`.
9. **Default theme:** light unless the user wants dark as the default. Either way, the other theme stays available through the toggle.
10. **Logo and favicon:** ask whether the user has them. Without a logo, the header uses the site name as text. Without a favicon, use a generic neutral placeholder.
11. **Legal details:** ask whether the user wants to provide them now (legal business name, address, contact email, third-party services, retention periods, and refund terms if payments apply). Never ask for personal information about team members. If the user skips, record `"legalDetails": "pending"`.

## 4. Recommend the stack
Summarize the recommended stack from the Default Stack (framework, styling and components, backend, host, email provider if messaging applies, payment provider if payments apply, analytics if needed, and an AI gateway if the app calls AI models) with one line on why each fits, and name the standard layout for the app type.

## 5. Write the project file
Write `.app-standards.json` in the project root following `project-file.md`, including the `brand` fields, `trial` when the app has one, and `iconSet` (`"font-awesome-free"` unless the user asked for another icon set). Do not store legal details, personal information, or secrets in it.

Record `kind` from the description: `"website"` for sites that present content, and `"app"` for anything people use to do things, including web apps such as dashboards, SaaS products, and admin tools, as well as desktop and mobile apps. Whenever the file holds exceptions, add `.app-standards.json` to the project's `.gitignore`.

## 6. Confirm and stop
Tell the user:
- The settings recorded, including the chosen accent color.
- Which rule groups apply because of their answers (for example, "Accounts rules apply: social sign-in, two-factor authentication, and an account section").
- That nothing has been built yet.

Ask whether to start building. Scaffold the project only when the user says to, and then follow the standards skill for every file.
