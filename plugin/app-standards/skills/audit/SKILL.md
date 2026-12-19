---
name: audit
description: Audits an existing application against the app-standards rules, saves the findings with evidence for later fixing, and reports them by severity without changing any project files.
argument-hint: "[folder to audit]"
disable-model-invocation: true
metadata:
  internal: "true"
---

# Standards Audit

The standards skill's folder (written below as `<standards folder>`) sits next to this skill's folder: `../standards/` from here. In Claude Code it's `${CLAUDE_PLUGIN_ROOT}/skills/standards`.

Load the `standards` skill from this plugin, then read `<standards folder>/references/audit-and-fix.md` and run **Stage 1: Audit** only.

- Audit the folder the user named with the command (`$ARGUMENTS` in Claude Code), if any, otherwise the current project root.
- In agent mode, give the `standards-reviewer` agent the target folder, the tags and exceptions, the standards folder as the skill directory, and audit mode.
- Run the reviewer in the foreground and wait for its result.
- In chat mode, run `<standards folder>/scripts/lint.js --scan <folder>` and work through the verification checklist yourself.
- Save the findings to `.app-standards/audit.json`. That file, and adding `.app-standards/` to `.gitignore`, are the only changes this command makes.

Then report:

**Summary:** findings per severity, tags audited, and whether the audit was independent.

**Findings,** grouped by severity, then by skill section. For each: its ID, the file and line, the rule broken (with its section number), why it matters in one sentence, and the fix.

**Coverage:** every one of the 15 sections and each element type checked, with what was found or a note that it passed. Never leave a topic out.

**Approved exceptions:** listed separately, not counted as findings.

**Items to double-check:** only the items where the audit is unsure it judged a rule correctly, then ask whether anything looks off.

**Facts to confirm:** stats, prices, testimonials, and other facts with no known source, listed for the user to confirm instead of reported as findings.

**Unverified checks:** every check that could not be run, and why. Note that this means the checks were skipped honestly rather than guessed, then ask which ones to check again (see Unverified Checks in the standards skill's `references/workflow.md`).

End by telling the user that the fix command will fix these in phases, asking any needed decisions first. Name the command the way `<standards folder>/references/platforms.md` gives it for this platform (`/app-standards:fix` in Claude).
