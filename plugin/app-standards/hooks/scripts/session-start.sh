#!/usr/bin/env bash
# app-standards session start (bash fallback for machines without Node.js).
INPUT="$(cat)"
# Antigravity sends camelCase fields and expects a JSON reply every time.
AG=0
printf '%s' "$INPUT" | grep -q '"hookEventName"' && AG=1
quiet() {
  [ "$AG" -eq 1 ] && printf '{}\n'
  exit 0
}
DIR="$(printf '%s' "$INPUT" | grep -o '"cwd"[[:space:]]*:[[:space:]]*"[^"]*"' | head -1 | sed 's/^"cwd"[[:space:]]*:[[:space:]]*"//; s/"$//; s/\\\\/\\/g')"
if [ -z "$DIR" ]; then
  DIR="$(printf '%s' "$INPUT" | grep -o '"workspacePaths"[[:space:]]*:[[:space:]]*\[[[:space:]]*"[^"]*"' | head -1 | sed 's/.*"\([^"]*\)"$/\1/; s/\\\\/\\/g')"
fi
[ -z "$DIR" ] && DIR="$(pwd)"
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
# Claude Code and Codex read hookSpecificOutput; Antigravity adds the note as a message.
ESC="$(printf '%s' "$NOTE" | sed 's/\\/\\\\/g; s/"/\\"/g')"
if [ "$AG" -eq 1 ]; then
  printf '{"injectSteps":[{"userMessage":"%s"}]}\n' "$ESC"
else
  printf '{"hookSpecificOutput":{"hookEventName":"SessionStart","additionalContext":"%s"}}\n' "$ESC"
fi
exit 0
