# The project file

`.app-standards.json` sits in a project’s root folder and records the choices that decide which rules apply. `/app-standards:new-app` writes it, and Claude reads it before every build, audit, and fix.

When a project has no project file, Claude works out the project type from the code, confirms it with you, and then saves it as a new `.app-standards.json`.

```json
{
  "schemaVersion": 1,
  "kind": "website",
  "appType": "professional",
  "platforms": ["web"],
  "tags": ["Web", "Public", "Accounts", "Backend", "Data"],
  "sensitiveData": false,
  "frontend": "Next.js",
  "host": "Vercel",
  "backend": "Supabase",
  "iconSet": "font-awesome-free",
  "regions": ["United States"],
  "legalDetails": "pending",
  "brand": {
    "accentColor": "user-chosen",
    "logo": "provided",
    "favicon": "placeholder",
    "defaultTheme": "light"
  },
  "exceptions": []
}
```

`kind` says whether the project is a website, which presents content, or an app, which people use to do things. Apps include web apps such as dashboards and SaaS products, as well as desktop and mobile apps. It decides a few rules, such as whether tooltips use the browser’s own or custom ones.

The tags decide which rules apply. A static landing page without the Accounts tag never gets sign-in rules, and a native app without the Web tag skips web-only rules such as sitemaps and Open Graph tags.

The file never holds legal business details, personal information, or secrets. The full format is in the skill’s [project-file.md](../plugin/app-standards/skills/standards/references/project-file.md) reference.

## Rule exceptions

Your instructions come first. When you ask for something a rule bans, Claude mentions the conflict once, does what you asked, and records an exception so the hook and the reviewer stop flagging it:

```json
{
  "rule": "banned-font",
  "value": "Inter",
  "reason": "Matches the existing brand",
  "date": "2026-10-21"
}
```

Leave out `value` to make an exception for the whole rule, or add `paths` to limit it to certain folders.

Once the file holds an exception, Claude adds `.app-standards.json` to `.gitignore`, so exceptions stay out of the repository. Teammates then don’t share them, so remove the line from `.gitignore` if your team should.
