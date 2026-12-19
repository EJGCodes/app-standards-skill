#!/usr/bin/env bash
# app-standards session start (bash fallback for machines without Node.js).
INPUT="$(cat)"
# Claude Code, Codex, and Grok Build's terminal app send Claude's snake_case fields (Grok adds camelCase copies).
# Antigravity sends only camelCase fields, and Cursor and the Grok Build desktop app send cursor_version.
# Both of those expect a JSON reply every time.
PLATFORM=claude
if printf '%s' "$INPUT" | grep -q '"cursor_version"'; then
  PLATFORM=cursor
elif ! printf '%s' "$INPUT" | grep -q '"hook_event_name"' && printf '%s' "$INPUT" | grep -q '"conversationId"'; then
  PLATFORM=antigravity
fi
quiet() {
  [ "$PLATFORM" != claude ] && printf '{}\n'
  exit 0
}
DIR="$(printf '%s' "$INPUT" | grep -o '"cwd"[[:space:]]*:[[:space:]]*"[^"]*"' | head -1 | sed 's/^"cwd"[[:space:]]*:[[:space:]]*"//; s/"$//; s/\\\\/\\/g')"
if [ -z "$DIR" ]; then
  DIR="$(printf '%s' "$INPUT" | grep -oE '"(workspacePaths|workspace_roots)"[[:space:]]*:[[:space:]]*\[[[:space:]]*"[^"]*"' | head -1 | sed 's/.*"\([^"]*\)"$/\1/; s/\\\\/\\/g')"
fi
[ -z "$DIR" ] && DIR="${CURSOR_PROJECT_DIR:-$(pwd)}"
[ -d "$DIR" ] || quiet

# In-game UIs are out of scope, so engine projects get no note.
for m in ProjectSettings project.godot default.project.json; do
  [ -e "$DIR/$m" ] && quiet
done
ls "$DIR"/*.uproject >/dev/null 2>&1 && quiet

APP=0
for m in package.json index.html vercel.json netlify.toml .app-standards.json astro.config.mjs astro.config.ts \
  next.config.js next.config.mjs next.config.ts nuxt.config.ts nuxt.config.js svelte.config.js vite.config.ts \
  vite.config.js remix.config.js angular.json pubspec.yaml build.gradle build.gradle.kts src-tauri supabase; do
  if [ -e "$DIR/$m" ]; then APP=1; break; fi
done
ls -d "$DIR"/*.xcodeproj >/dev/null 2>&1 && APP=1
[ "$APP" -eq 1 ] || quiet

NOTE="This folder is an application project. The app-standards plugin's standards skill applies to building, editing or reviewing it, and is loaded before that work begins."
if [ -e "$DIR/.app-standards.json" ]; then
  NOTE="$NOTE Project settings and approved rule exceptions are recorded in .app-standards.json."
else
  NOTE="$NOTE No .app-standards.json exists yet; the plugin's new-app command creates one."
fi
# Claude Code, Codex, and Grok read hookSpecificOutput; Antigravity adds the note as a message.
ESC="$(printf '%s' "$NOTE" | sed 's/\\/\\\\/g; s/"/\\"/g')"
if [ "$PLATFORM" = antigravity ]; then
  printf '{"injectSteps":[{"userMessage":"%s"}]}\n' "$ESC"
elif [ "$PLATFORM" = cursor ]; then
  printf '{"additional_context":"%s"}\n' "$ESC"
else
  printf '{"hookSpecificOutput":{"hookEventName":"SessionStart","additionalContext":"%s"}}\n' "$ESC"
fi
exit 0
