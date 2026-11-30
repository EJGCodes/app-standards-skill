# The project file

`.app-standards.json` sits in a project’s root folder and records the choices that decide which rules apply. `/app-standards:new-app` writes it, and Claude reads it before every build, audit, and fix.

```json
{
  "schemaVersion": 1,
  "appType": "professional",
  "platforms": ["web"],
  "tags": ["Web", "Public", "Accounts", "Backend", "Data"],
  "sensitiveData": false,
  "frontend": "Next.js",
  "host": "Vercel",
  "backend": "Supabase",
  "regions": ["United States"],
  "legalDetails": "pending",
  "exceptions": []
}
```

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
