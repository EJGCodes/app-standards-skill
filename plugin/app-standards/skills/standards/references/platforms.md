# Platforms

Read this file first, before any other reference file. The rest of the skill uses neutral names for tools and features. This file says what each name means on the platform you're running on, and what to do when a feature isn't there.

## Neutral Names

| Name used in the rules | What it is | When it isn't available |
|---|---|---|
| Question tool | A tool that shows the user multiple-choice questions and waits for the answers | Ask the questions in plain text, numbered, each with your recommendation |
| Reviewer agent | A separate, read-only agent that audits a project or verifies fixes, so the work isn't graded by the one who did it | Check your own work with `verification-checklist.md` and the lint script, and say the verification wasn't independent |
| Fixer agent | A separate agent that fixes one phase of audit findings | Fix in the conversation, one phase per message ("chat mode" in `audit-and-fix.md`) |
| Lint hook | Runs the lint script automatically after each file edit | Run the lint script yourself after editing files: `node scripts/lint.js --scan <folder>` from this skill's directory |
| End-of-turn check | Lints the files changed during a turn before the turn ends | Run the lint script on the changed files before delivering |
| New-app, audit, fix, and launch-tasks commands | Shortcuts that start project setup, an audit, fixes, or the builder launch checklist | The user asks in plain words ("set up a new app," "audit this project," "fix the next phase," "list my launch tasks"), and you follow the same steps |
| Browser automation | Playwright, used for visual, interaction, and spacing checks | Run the static checks and list the rest as unverified (see Unverified Checks in `workflow.md`) |

When a feature isn't listed for your platform below, treat it as unavailable and use the fallback. On any platform, read the reference files the routing table in SKILL.md points to, rather than working from SKILL.md's summaries alone.

## Claude

### Tools
- **Question tool:** `AskUserQuestion` in Claude Code and Cowork. Elsewhere in Claude, use any multiple-choice question tool the app offers, or plain text.
- **Reviewer and fixer agents:** `standards-reviewer` and `standards-fixer`, available in Claude Code and Cowork when the app-standards plugin is installed. Regular Claude chat has no agents, so it uses the fallbacks.
- **Lint hook, end-of-turn check, and session start:** hooks from the app-standards plugin, in Claude Code and Cowork. Regular Claude chat has no hooks.

### Commands
The plugin adds these commands in the Claude apps, Claude Code, and Cowork:
- `/app-standards:new-app`: project setup.
- `/app-standards:audit`: find problems and save them.
- `/app-standards:fix`: fix saved problems in phases, auditing first if needed. It takes the arguments listed in `audit-and-fix.md`, typed after the command (`/app-standards:fix next`).
- `/app-standards:launch-tasks`: the builder launch checklist.

### Skill names
- In the plugin, this skill is `standards`. On its own, it's `professional-application-standards`.

## Other Platforms
Other AI platforms don't have their own section yet. Use the fallbacks in the Neutral Names table.
