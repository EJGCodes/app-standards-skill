# Installing app-standards

Install either the plugin or the standalone skill, not both. They hold the same rules, so installing both loads every rule twice.

The plugin adds commands, two review agents, and hooks on top of the rules. Choose the standalone skill only where plugins can’t be installed.

## Claude Code

Claude Code runs every part of the plugin, including the hooks and both agents.

### From GitHub

```bash
/plugin marketplace add EJGCodes/professional-application-skill
/plugin install app-standards@app-standards-marketplace
```

On Claude Code 2.1.275 or later, one command does both:

```bash
/plugin install app-standards --marketplace EJGCodes/professional-application-skill
```

### From a local copy

After cloning the repository, add the folder as a marketplace and install from it:

```bash
/plugin marketplace add ./professional-application-skill
/plugin install app-standards@app-standards-marketplace
```

To try the plugin for one session without installing it:

```bash
claude --plugin-dir professional-application-skill/plugin/app-standards
```

### How the marketplace files fit together

The repository has two marketplace files with the same marketplace name:

- `.claude-plugin/marketplace.json` at the top of the repository, which points to `plugin/app-standards`. Claude Code reads this one when you install from GitHub or from the cloned folder.
- `plugin/app-standards/.claude-plugin/marketplace.json`, which lets the plugin folder work as a repository of its own. If you copy that folder into a separate repository, its hidden `.claude-plugin` folder has to sit at the top of that repository.

`plugin/app-standards/.claude-plugin/plugin.json` describes the plugin itself.

## Claude app and Cowork

1. Download `app-standards.plugin` from the repository’s latest release. If there isn’t one, make the file yourself: open `plugin/app-standards`, select everything inside it (including the hidden `.claude-plugin` folder), compress it into a zip file, and rename the zip to `app-standards.plugin`.
2. In Claude, open Customize and go to the Plugins tab.
3. Upload the file.

In regular chat, the rules and commands work, and Claude checks its own work with the lint script. The hooks and agents run only in Cowork and Claude Code. Sharing an uploaded plugin with other people requires a Team or Enterprise plan.

## The standalone skill

In the Claude app, compress the `skill/professional-application-standards` folder itself into a zip file, then upload it under Customize, in the Skills tab.

In Claude Code, copy `skill/professional-application-standards` into `~/.claude/skills/` to use it in every project, or into a project’s `.claude/skills/` folder to use it in that project only.

## Requirements

- Node.js 18 or later, for the plugin’s hooks. Without Node, the hooks fall back to bash and run a smaller set of checks.
- Git for Windows (Git Bash) on Windows, which Claude Code uses to run hook commands.
- Playwright, optionally, for the reviewer’s browser checks. Without it, the reviewer reports those checks as unverified.
