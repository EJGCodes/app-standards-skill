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

- Update the version in `plugin.json`, in both `SKILL.md` files, and in the version badge in both READMEs, and add an entry to both changelogs.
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
├── docs/                                    installation, usage, the project file, and lint checks
├── examples/
│   └── lint-demo/                           the sample page scanned in the README demo
├── plugin/
│   └── app-standards/                       the plugin
│       ├── .claude-plugin/                  plugin.json and marketplace.json
│       ├── skills/
│       │   ├── standards/                   the rules, 28 reference files, and the lint script
│       │   ├── new-app/
│       │   ├── audit/
│       │   ├── fix/
│       │   └── launch-tasks/
│       ├── agents/                          standards-reviewer and standards-fixer
│       └── hooks/
│           ├── hooks.json
│           └── scripts/                     hook launcher and session start, in Node and bash
└── skills/
    └── professional-application-standards/  the standalone skill
        ├── SKILL.md
        ├── LICENSE
        ├── references/
        └── scripts/                         the lint script
```
