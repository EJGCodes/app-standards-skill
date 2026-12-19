# Contributing

Issues and pull requests are welcome, from typo fixes to new rules.

## Changing a rule

- Keep each rule in one section, and refer to it from other sections instead of repeating it.
- Add or update its check in `verification-checklist.md`.
- If a pattern search can check the rule without false alarms, add the check to both `lint.js` and `lint.sh`, and keep their results the same. List a new check in the tables in `docs/lint-checks.md` and `references/project-file.md`, and keep the demo scan in `examples/lint-demo` at its current count, since the README’s GIF shows it.
- Use the neutral tool names from `references/platforms.md` (the question tool, the reviewer agent, the lint hook) in the rules, and put details that belong to one AI platform in that platform’s section of `platforms.md`.
- Make the same change in both copies of the rules, `plugin/app-standards/skills/standards/` and `skills/professional-application-standards/`. The two copies differ only in `SKILL.md`’s frontmatter (the `name` line, and the plugin copy’s `internal: "true"` metadata line, which keeps it out of the Skills CLI) and in the standalone copy’s own `LICENSE` file, which travels with the skill when it’s installed on its own.
- Write rule text the way the rules ask for app content: no dashes, the Oxford comma, and titles that describe what follows.

## Releases

- Update the version in all three plugin manifests (`plugin/app-standards/.claude-plugin/plugin.json` for Claude, `plugin/app-standards/plugin.json` for Codex, and `plugin/app-standards/.antigravity-plugin/plugin.json` for Antigravity), in both `SKILL.md` files, and in the version badge in both READMEs, and add an entry to both changelogs.
- Hooks are declared three times, in `hooks/hooks.json` for Claude, `hooks/codex-hooks.json` for Codex, and `hooks.json` at the top of the plugin folder for Antigravity. All three point at the same scripts; keep their events in step.
- The Codex agents in `codex/agents/` and the Antigravity agents in `antigravity/agents/` are generated from the Claude agents in `agents/`. When you change an agent, change all three.
- `skills/build-professional-apps/` only points to `skills/standards/`, so Codex can find the rules by a descriptive name. Keep the rules in `standards`, and keep the pointer's Claude setting `disable-model-invocation: true`, so Claude doesn't load the rules twice.
- Attach two files to each GitHub release: `app-standards.plugin` (the contents of `plugin/app-standards`, zipped) for the Claude app, and `app-standards-gemini-<version>.zip` for the Gemini app. The Gemini zip is the standalone skill with `SKILL.md` at the top of the zip, `LICENSE` renamed to `LICENSE.txt`, and the `agents` folder left out.
- Versions use two numbers, such as 2.3. A third number is only for a fix to an existing release, such as 2.3.1.
- The plugin folder keeps its own README, license, and changelog so it can work as a repository on its own. Keep them in step with the files at the top of the repository.

## Folder layout

```
.
├── README.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── .claude-plugin/
│   └── marketplace.json                     lets Claude Code install from this repository
├── .agents/
│   └── plugins/marketplace.json             lets Codex install from this repository
├── docs/                                    installation, usage, the project file, and lint checks
├── examples/
│   └── lint-demo/                           the sample page scanned in the README demo
├── plugin/
│   └── app-standards/                       the plugin
│       ├── plugin.json                      the plugin manifest for Codex
│       ├── .claude-plugin/                  the plugin manifest and marketplace for Claude
│       ├── .antigravity-plugin/             the plugin manifest for Antigravity
│       ├── hooks.json                       hooks for Antigravity
│       ├── skills/                          each with agents/openai.yaml for Codex
│       │   ├── standards/                   the rules, 28 reference files, and the lint script
│       │   ├── build-professional-apps/     a short entry point to the rules, for Codex
│       │   ├── new-app/
│       │   ├── audit/
│       │   ├── fix/
│       │   └── launch-tasks/
│       ├── agents/                          standards-reviewer and standards-fixer, for Claude
│       ├── codex/agents/                    the same two agents for Codex, copied in separately
│       ├── antigravity/agents/              the same two agents for Antigravity, copied in separately
│       └── hooks/
│           ├── hooks.json                   hooks for Claude
│           ├── codex-hooks.json             the same hooks for Codex
│           └── scripts/                     hook launcher and session start, in Node and bash
└── skills/
    └── professional-application-standards/  the standalone skill
        ├── SKILL.md
        ├── LICENSE
        ├── agents/openai.yaml               Codex display settings
        ├── references/
        └── scripts/                         the lint script
```
