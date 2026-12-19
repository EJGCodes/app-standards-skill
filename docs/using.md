# Using app-standards

The rules load whenever Claude builds or changes an application, so most of the time you just ask for what you want. The commands below cover starting a project, auditing one, fixing it, and preparing it for launch.

In Codex, the commands are named with `$` instead of `/`, as in `$app-standards:audit`. In Antigravity, Grok Build, and Cursor, they usually have no plugin prefix, as in `/audit`. In ChatGPT, the Gemini app, the Grok app, and other AI tools, ask for the same thing in plain words.

## Starting a project

Run `/app-standards:new-app` with a short description:

```
/app-standards:new-app a booking site for a dog walking business with accounts and payments
```

Claude asks only the questions your description leaves open, recommends a stack, and writes `.app-standards.json` (described in [project-file.md](project-file.md)). It waits for you to say so before building anything.

## Building

Ask Claude to build or change the app as you normally would. While it works, the lint hook reports rule violations after each edit, and before it reports back, the reviewer agent checks the finished build.

Every build ends with a summary that lists anything not implemented, checks that couldn’t run, legal fields you still need to fill in, and the launch tasks only you can do. It also lists every stat, price, testimonial, or other fact Claude wrote under **Content sources**, marked as from you, temporary, or a placeholder, with temporary values and placeholders marked “replace before launch.” Before writing facts you haven’t given, Claude asks whether you want temporary values or placeholders for now.

When Claude applies a rule that needs judgment, such as avoiding pastel colors or low-value subtitles, and isn’t sure it got it right, it lists the item under **Items to double-check** and asks whether anything looks off. Items it’s confident about aren’t listed.

## Auditing and fixing an existing project

`/app-standards:audit` reviews a project and saves what it finds without changing any project files. It checks every page and every instance of each element, and the report covers all 15 sections of the rules, including those with nothing to fix. A section only counts as passed when the report names the checks that were run for it. Add a folder name to limit it, as in `/app-standards:audit src`. `/app-standards:fix` repairs the saved findings, and runs an audit first if there isn’t one.

Audits also list **Items to double-check** and **Facts to confirm**. Facts to confirm are stats, prices, testimonials, and other facts already in the project with no known source. Claude asks you to confirm them instead of reporting them as problems, and any you say aren’t accurate become findings.

Some checks can’t run everywhere, such as browser tests without Playwright or a PageSpeed score without a live site. Those are listed as unverified, each with the reason, and Claude asks which ones you want checked again. An unverified check means the skill is working as intended: it reports what it couldn’t check instead of guessing a pass.

A fix runs in this order:

1. Every finding is saved to `.app-standards/audit.json` with its file, line, and the exact text that breaks the rule. Claude adds the file to `.gitignore` and records nothing from memory.
2. Claude groups the findings into small phases, from Critical down to Low, and asks every judgment call at the start, such as which font should replace a banned one. Anything you decide to keep becomes a recorded exception.
3. Each phase rereads only the rules it needs and fixes only its own findings. If a finding’s evidence has moved, or it needs a choice you haven’t made, Claude skips it and leaves it open.
4. A finding counts as fixed only after it passes verification.
5. The final report comes from the saved file and lists what’s fixed, what’s still open, and why.
6. Once every finding is fixed or kept on purpose, Claude deletes `.app-standards/audit.json`. If anything is still open, the file stays so you can finish later, and Claude tells you so.

Where you run the fix changes how the phases run:

| Where | How phases run | Who verifies |
|---|---|---|
| Claude Code or Cowork | All phases run in one go. Each phase gets a fresh fixer agent, which keeps your conversation short | The separate reviewer agent |
| Grok Build, Cursor, or Codex and Antigravity with the optional agents | All phases run in one go, as in Claude Code | The separate reviewer agent |
| Regular chat, and anywhere without the agents | One phase per message. Type `next` or run `/app-standards:fix next` to continue. After about 8 phases, Claude suggests moving to a new chat with the saved file | The lint script and a rule-by-rule check, marked as not independent |

These options narrow what a fix does:

| Command | What it does |
|---|---|
| `/app-standards:fix next` | Runs only the next phase |
| `/app-standards:fix phase P3` | Runs one specific phase |
| `/app-standards:fix critical` | Fixes one severity level (also `high`, `medium`, or `low`) |
| `/app-standards:fix section 7` | Fixes one section of the rules |
| `/app-standards:fix status` | Shows progress without changing anything |
| `/app-standards:fix clear` | Deletes the findings file now, asking first if anything is still open |

With the standalone skill, ask Claude (or another AI tool that has the skill) to audit or fix the project in plain words. It follows the same process without the slash commands, one phase per message, as in regular chat.

## Preparing for launch

`/app-standards:launch-tasks` writes `LAUNCH-CHECKLIST.md`. Each task in it explains what it’s for, the steps to complete it, and how to tell when it’s done.
