# Installing app-standards

Install either the plugin or the standalone skill, not both. They hold the same rules, so installing both loads every rule twice.

The plugin adds commands, two review agents, and hooks on top of the rules, in Claude, Codex, Antigravity, Grok Build, and Cursor. Choose the standalone skill where plugins can’t be installed, or in other AI tools (see [Other AI tools](#other-ai-tools)).

## Claude Code

Claude Code runs every part of the plugin, including the hooks and both agents.

### From GitHub

```bash
/plugin marketplace add EJGCodes/app-standards-skill
/plugin install app-standards@app-standards-marketplace
```

On Claude Code 2.1.275 or later, one command does both:

```bash
/plugin install app-standards --marketplace EJGCodes/app-standards-skill
```

### From a local copy

After cloning the repository, add the folder as a marketplace and install from it:

```bash
/plugin marketplace add ./app-standards-skill
/plugin install app-standards@app-standards-marketplace
```

To try the plugin for one session without installing it:

```bash
claude --plugin-dir app-standards-skill/plugin/app-standards
```

### How the marketplace files fit together

The repository has two marketplace files with the same marketplace name:

- `.claude-plugin/marketplace.json` at the top of the repository, which points to `plugin/app-standards`. Claude Code reads this one when you install from GitHub or from the cloned folder.
- `plugin/app-standards/.claude-plugin/marketplace.json`, which lets the plugin folder work as a repository of its own. If you copy that folder into a separate repository, its hidden `.claude-plugin` folder has to sit at the top of that repository.

`plugin/app-standards/.claude-plugin/plugin.json` describes the plugin itself.

Other tools have their own marketplace files at the top of the repository, all pointing to the same plugin folder: `.agents/plugins/marketplace.json` for Codex and `.cursor-plugin/marketplace.json` for Cursor and the Grok Build desktop app. Grok Build CLI reads the Claude one.

## Claude app and Cowork

1. Download `app-standards.plugin` from the repository’s latest release. If there isn’t one, make the file yourself: open `plugin/app-standards`, select everything inside it (including the hidden `.claude-plugin` folder), compress it into a zip file, and rename the zip to `app-standards.plugin`.
2. In Claude, open Customize and go to the Plugins tab.
3. Upload the file.

In regular chat, the rules and commands work, and Claude checks its own work with the lint script. The hooks and agents run only in Cowork and Claude Code. Sharing an uploaded plugin with other people requires a Team or Enterprise plan.

## Codex

Codex (in the ChatGPT desktop app and Codex CLI) installs the same plugin from this repository: the rules, the four commands, and the hooks. The reviewer and fixer agents are a separate, optional step, because Codex plugins can’t include agents.

### Install the plugin

In Codex CLI:

```bash
codex plugin marketplace add EJGCodes/app-standards-skill
```

Then enter `/plugins`, install App Standards from the app-standards marketplace, and start a new session. In the ChatGPT desktop app, add the same marketplace in Codex, then install the plugin from the Plugins tab.

### Trust the hooks

Codex doesn’t run a plugin’s hooks until you review and trust them. In Codex CLI, enter `/hooks` and trust the three App Standards hooks (the lint check after edits, the end-of-turn check, and the session start note). Trust them again after updating the plugin if Codex asks. Hooks don’t run in the IDE extension or in cloud tasks.

### Add the reviewer and fixer agents (optional)

Copy the two files in `plugin/app-standards/codex/agents/` into `~/.codex/agents/` (every project) or a project’s `.codex/agents/` (that project only). With them, audits and fixes use a separate reviewer and run every phase in one go. Without them, Codex runs audits and fixes in the conversation, one phase per message.

### Use it

The commands are skills you name with `$`: `$app-standards:new-app`, `$app-standards:audit`, `$app-standards:fix` (add `next`, `status`, or another argument after it), and `$app-standards:launch-tasks`. They never start on their own. The rules apply automatically when Codex builds or changes an interface, and you can load them by hand with `$app-standards:build-professional-apps`.

Recent versions of Codex CLI show the model only each skill’s name, not its description, when choosing skills. So the plugin also includes `build-professional-apps`, a short entry point whose name says what it’s for, which sends Codex to the same rules. Claude never loads it on its own and keeps using the rules as before.

To make sure Codex always uses the rules in a project, add this to the project’s `AGENTS.md`:

```markdown
## Interface standards
Use the app-standards skill whenever you build, change, or review this project’s interface, content, accounts, or backend.
```

Another option is to show Codex every skill’s description again, as it did before version 0.176: add `omit_skill_descriptions = false` under `[features]` in `~/.codex/config.toml`, then restart Codex. This affects all of your skills, not just this one.

## ChatGPT

In the ChatGPT desktop app, install the plugin through Codex as described above, or add the standalone skill. ChatGPT on the web and on phones only loads skills inside a plugin from the public plugin directory, and App Standards isn’t listed there yet. A version without hooks may be submitted later.

In ChatGPT outside Codex there are no hooks, agents, or commands: name the skill with `@`, and ask for an audit or fix in plain words. ChatGPT runs the lint script when its code environment can, and lists the lint checks as unverified when it can’t.

## Antigravity

Antigravity (the Antigravity App, Antigravity CLI, and the Antigravity IDE) installs the same plugin: the rules, the four commands, and the hooks. Antigravity can’t read the Claude agent files, so the reviewer and fixer agents are a separate, optional step.

### Install the plugin

In Antigravity CLI:

```bash
agy plugin install https://github.com/EJGCodes/app-standards-skill/tree/main/plugin/app-standards
```

Plugins installed with the CLI also show up in the Antigravity App. If the link doesn’t work, clone the repository and install from the folder:

```bash
git clone https://github.com/EJGCodes/app-standards-skill
agy plugin install ./app-standards-skill/plugin/app-standards
```

Without the CLI, copy the `plugin/app-standards` folder into `~/.gemini/config/plugins/` (every project) or a project’s `.agents/plugins/` (that project only).

Install from the link to the plugin folder, not the repository’s main link. From the main link, Antigravity may convert the Claude version of the plugin instead, which leaves out the agents and replaces the hooks with its own conversion.

### Hooks

The hooks run while the plugin is enabled, with no separate trust step. The lint findings appear at the end of the edit tool’s output in Antigravity App 2.38 or later and Antigravity CLI 1.5.22 or later. Older versions still run the end-of-turn check and the session start note, but show no lint findings after each edit. Remote Agents don’t load plugins installed from GitHub, so no hooks run there; for those, commit the standalone skill to the repository’s `.agents/skills/` folder.

### Add the reviewer and fixer agents (optional)

Copy the two files in `plugin/app-standards/antigravity/agents/` into `~/.gemini/config/agents/` (every project) or a project’s `.agents/agents/` (that project only). With them, audits and fixes use a separate reviewer and run every phase in one go. Without them, Antigravity runs audits and fixes in the conversation, one phase per message.

`agy plugin validate` may warn about the Claude agent files in the plugin’s `agents/` folder. Antigravity skips them, and the rest of the plugin still loads.

### Use it

The commands are skills you name with `/`, without a plugin prefix: `/new-app`, `/audit`, `/fix` (add `next`, `status`, or another argument after it), and `/launch-tasks`. They never start on their own. The rules apply automatically when Antigravity builds or changes an interface. To make sure it always uses them in a project, add the snippet from the Codex section to the project’s `AGENTS.md` or `GEMINI.md`.

## Gemini app

The Gemini app on the web, on a Mac, and on phones uses the standalone skill. Uploading works on the web and on a Mac.

1. Download `app-standards-upload-3.0.zip` from the repository’s latest release. If there isn’t one, make it yourself: copy the `skills/professional-application-standards` folder, delete the `agents` folder inside the copy, and rename its `LICENSE` file to `LICENSE.txt`. The Gemini app turns down files without an extension.
2. In the Gemini app, open Customize, then Skills.
3. Choose Create, then Upload, and select the zip file, or the prepared folder.

There are no hooks, agents, or commands in the Gemini app: pick the skill with `/` or `@`, and ask for an audit or fix in plain words. The Gemini app blocks scripts that need the internet. The lint script works offline, but when the Gemini app can’t run it, the lint checks are listed as unverified.

## Grok Build CLI

Grok Build’s terminal app (`grok`) reads the Claude version of the plugin, so it gets the rules, the four commands, both agents, and the hooks with no extra files.

```bash
grok plugin marketplace add EJGCodes/app-standards-skill
grok plugin install app-standards --trust
```

To install in one step instead: `grok plugin install EJGCodes/app-standards-skill#plugin/app-standards --trust`. Trusting the plugin is what turns on its hooks. Without `--trust`, Grok shows what the plugin contains and stops.

The commands are skills you name with `/`: `/new-app`, `/audit`, `/fix` (add `next`, `status`, or another argument after it), and `/launch-tasks`. When another plugin has a skill with the same name, Grok shows ours as `/app-standards:audit` and so on. Grok also reads `AGENTS.md` and `CLAUDE.md`, so the snippet from the Codex section works there too.

## Grok Build desktop app and Cursor

The Grok Build desktop app and Cursor read the plugin’s Cursor manifest (`plugin/app-standards/.cursor-plugin/plugin.json`), which adds the rules, the four commands, both agents, and the hooks. Add this repository as a plugin marketplace in the app’s plugin settings (in Grok Build, Customize), then install App Standards. If the app can’t add the repository, copy the `plugin/app-standards` folder into `~/.cursor/plugins/local/`.

Install the plugin once per app. The Grok Build desktop app can also import Claude plugins (Settings, then Agents, then Third-Party Imports), so if you also use the Claude plugin on the same computer, turn that import off or the rules load twice.

## Grok app

The Grok app on grok.com and on phones uses the standalone skill. Upload `app-standards-upload-3.0.zip` (the same file as for the Gemini app) on the Skills page, or ask Grok to create a skill from it. There are no hooks, agents, or commands: pick the skill with `/` or `@`, and ask for an audit or fix in plain words.

## The standalone skill

In the Claude app, compress the `skills/professional-application-standards` folder itself into a zip file, then upload it under Customize, in the Skills tab.

In Claude Code, copy `skills/professional-application-standards` into `~/.claude/skills/` to use it in every project, or into a project’s `.claude/skills/` folder to use it in that project only.

## Other AI tools

The standalone skill follows the open Agent Skills format, so other AI tools that read `SKILL.md` can use it. The plugin’s hooks, agents, and commands only run in Claude, Codex, Antigravity, Grok Build, and Cursor, so other tools get the rules and the lint script but not the automatic checks. Without the review agents, the skill runs audits and fixes in the conversation instead (its “chat mode”), and the lint runs when the AI calls it.

### With the Skills CLI

The Skills CLI installs the skill into the right folder for each AI tool you have:

```bash
npx skills add EJGCodes/app-standards-skill
```

Add `-g` to install it for every project instead of the current one, or `-a` with a tool name (such as `-a codex`) to choose which tools get it. The CLI offers only the standalone skill. The plugin’s skills are marked internal so they stay out of the list, because they only work inside the Claude plugin.

### Gemini CLI, GitHub Copilot, VS Code, and other tools without the plugin

To install by hand, copy the `skills/professional-application-standards` folder into one of these:

- `.agents/skills/` in a project, to use it in that project only.
- `~/.agents/skills/` in your home folder, to use it in every project.

Most tools that read skills check these folders, including Antigravity, Grok Build, and Cursor. Gemini CLI also reads `.gemini/skills/`, Cursor reads `.cursor/skills/`, and GitHub Copilot reads `.github/skills/`. Cursor, GitHub Copilot, and VS Code also read `.claude/skills/`, so a project that already has the skill there doesn’t need a second copy for them.

Gemini CLI now works only with Gemini Code Assist Standard or Enterprise licenses and with API keys. With a personal Google account, use Antigravity instead.

## Requirements

- Node.js 18 or later, for the plugin’s hooks. Without Node, the hooks fall back to bash and run a smaller set of checks.
- On Windows, bash (Git for Windows includes it), which runs the hook commands in Claude Code, Codex, Antigravity, Grok Build, and Cursor.
- Playwright, optionally, for the reviewer’s browser checks. Without it, the reviewer reports those checks as unverified.
