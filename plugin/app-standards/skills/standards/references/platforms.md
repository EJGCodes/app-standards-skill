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

## OpenAI

### Codex
Codex runs in the ChatGPT desktop app, Codex CLI, and the IDE extension.
- **Question tool:** `request_user_input`, where Codex offers it (Plan mode, and Default mode in current releases). It takes up to three questions at a time, so split longer sets across several calls. Otherwise, ask in plain text.
- **Reviewer and fixer agents:** the custom agents `standards-reviewer` and `standards-fixer`, when the user has copied their files from the plugin's `codex/agents/` folder into `~/.codex/agents/` or a project's `.codex/agents/`. Start one by asking Codex to spawn that agent by name and waiting for its result. Codex can't make an agent read-only, so the reviewer keeps to its own read-only instructions. Without the agents, use the fallbacks.
- **Lint hook, end-of-turn check, and session start:** the plugin's hooks, in the ChatGPT desktop app and Codex CLI, once the user has reviewed and trusted them (`/hooks` in Codex CLI). They don't run in the IDE extension or in cloud tasks. If no lint feedback arrives after an edit, run the lint script yourself.
- **Commands:** the plugin's command skills, which only run when the user names them: `$app-standards:new-app`, `$app-standards:audit`, `$app-standards:fix` (with its arguments after it, as in `$app-standards:fix next`), and `$app-standards:launch-tasks`.
- **Skill names:** recent Codex CLI versions choose skills by name only, so the plugin also has `build-professional-apps`, a short entry point that sends Codex to this skill. Either name leads to the same rules.
- **Project instructions:** a project's `AGENTS.md` can tell Codex to use this skill for every interface change.

### ChatGPT
ChatGPT on the web, desktop, and phones (outside Codex).
- **Question tool:** none. Ask in plain text.
- **Agents, hooks, and commands:** none. Audits and fixes run in chat mode, one phase per message. The user can pick this skill with `@`.
- **Lint script:** when the code environment can run Node.js, run `node scripts/lint.js --scan <folder>` on the files you have. Otherwise, list the lint checks as unverified, with the reason "Tool not available here."
- **Files:** work only from files the user uploaded or shared in the chat, and say which files you checked.

## Google

### Antigravity
Antigravity runs in the Antigravity App, Antigravity CLI (`agy`), and the Antigravity IDE.
- **Question tool:** `ask_question`. Otherwise, ask in plain text.
- **Reviewer and fixer agents:** the subagents `standards-reviewer` and `standards-fixer`, when the user has copied their files from the plugin's `antigravity/agents/` folder into `~/.gemini/config/agents/` or a project's `.agents/agents/`. Start one by asking for that subagent by name and waiting for its result. The reviewer can still run commands, so it keeps to its own read-only instructions. Without the agents, use the fallbacks.
- **Lint hook, end-of-turn check, and session start:** the plugin's hooks, which run whenever the plugin is enabled. The lint findings are added to the end of the edit tool's output, and only in versions that send that output (App 2.38 or later, CLI 1.5.22 or later). Remote Agents don't load the plugin, so no hooks run there. If no lint feedback arrives after an edit, run the lint script yourself.
- **Commands:** the plugin's command skills, which only run when the user names them, without a plugin prefix: `/new-app`, `/audit`, `/fix` (with its arguments after it, as in `/fix next`), and `/launch-tasks`.
- **Project instructions:** a project's `AGENTS.md` or `GEMINI.md` can tell Antigravity to use this skill for every interface change.

### Gemini app
Gemini on the web, the Mac app, and phones, with this skill uploaded on the Skills page.
- **Question tool:** none. Ask in plain text.
- **Agents, hooks, and commands:** none. Audits and fixes run in chat mode, one phase per message. The user can pick this skill with `/` or `@`.
- **Lint script:** when scripts can run, run `node scripts/lint.js --scan <folder>` on the files you have. Otherwise, list the lint checks as unverified, with the reason "Tool not available here."
- **Files:** work only from files the user uploaded or shared in the chat, and say which files you checked.

### Gemini CLI
Use the fallbacks in the Neutral Names table.

## xAI

### Grok Build CLI
Grok Build's terminal app (`grok`) reads the Claude version of the plugin.
- **Question tool:** `ask_user_question`. Otherwise, ask in plain text.
- **Reviewer and fixer agents:** the plugin's agents `app-standards:standards-reviewer` and `app-standards:standards-fixer`. Start one by asking Grok to spawn that agent by name and waiting for its result. Grok may not enforce the reviewer's tool limits, so the reviewer keeps to its own read-only instructions.
- **Lint hook, end-of-turn check, and session start:** the plugin's hooks, once the user has trusted the plugin. If no lint feedback arrives after an edit, run the lint script yourself.
- **Commands:** the plugin's command skills, which only run when the user names them: `/new-app`, `/audit`, `/fix` (with its arguments after it, as in `/fix next`), and `/launch-tasks`. When another plugin uses the same name, Grok shows them as `/app-standards:audit` and so on.
- **Project instructions:** a project's `AGENTS.md` or `CLAUDE.md` can tell Grok to use this skill for every interface change.

### Grok Build desktop app and Cursor
The Grok Build desktop app and Cursor read the plugin's Cursor manifest.
- **Question tool:** `ask_user_question`, where the app offers it. Otherwise, ask in plain text.
- **Reviewer and fixer agents:** the plugin's `standards-reviewer` and `standards-fixer` subagents. Start one by asking for that subagent by name and waiting for its result. The reviewer keeps to its own read-only instructions.
- **Lint hook, end-of-turn check, and session start:** the plugin's hooks. Cloud agents don't run the session start hook. If no lint feedback arrives after an edit, run the lint script yourself.
- **Commands:** the plugin's command skills, which only run when the user names them: `/new-app`, `/audit`, `/fix`, and `/launch-tasks`.
- **Project instructions:** a project's `AGENTS.md` or rules can tell the app to use this skill for every interface change.

### Grok app
Grok on grok.com and phones, with this skill added on the Skills page.
- **Question tool:** none. Ask in plain text.
- **Agents, hooks, and commands:** none. Audits and fixes run in chat mode, one phase per message.
- **Lint script:** when code can run, run `node scripts/lint.js --scan <folder>` on the files you have. Otherwise, list the lint checks as unverified, with the reason "Tool not available here."
- **Files:** work only from files the user uploaded in the chat, and say which files you checked.

## Other Platforms
Other AI platforms don't have their own section yet. Use the fallbacks in the Neutral Names table.
