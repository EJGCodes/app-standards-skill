#!/usr/bin/env node
// app-standards session start
// Prints a one-line note when the session starts in an application project,
// so the AI loads the standards skill before building. Prints nothing elsewhere.
'use strict';

const fs = require('fs');
const path = require('path');

const APP_MARKERS = [
  'package.json', 'index.html', 'vercel.json', 'netlify.toml', '.app-standards.json',
  'astro.config.mjs', 'astro.config.ts', 'next.config.js', 'next.config.mjs', 'next.config.ts',
  'nuxt.config.ts', 'nuxt.config.js', 'svelte.config.js', 'vite.config.ts', 'vite.config.js',
  'remix.config.js', 'angular.json', 'pubspec.yaml', 'build.gradle', 'build.gradle.kts',
  'src-tauri', 'supabase'
];
// In-game UIs are out of scope, so engine projects get no note.
const GAME_MARKERS = ['ProjectSettings', 'project.godot', 'default.project.json'];

function has(dir, name) { return fs.existsSync(path.join(dir, name)); }

function main(raw) {
  let input = {};
  try { input = JSON.parse(raw || '{}'); } catch (e) { input = {}; }
  // Claude Code, Codex, and Grok Build's terminal app send Claude's snake_case fields (Grok adds camelCase copies).
  // Antigravity sends only camelCase fields, and Cursor and the Grok Build desktop app send cursor_version.
  // Both of those expect a JSON reply every time.
  const platform = typeof input.cursor_version === 'string' ? 'cursor'
    : input.hook_event_name === undefined && input.conversationId !== undefined ? 'antigravity'
    : 'claude';
  const quiet = () => { if (platform !== 'claude') process.stdout.write('{}\n'); };
  const roots = [input.workspacePaths, input.workspace_roots].find((l) => Array.isArray(l) && l[0]);
  const dir = input.cwd || (roots && roots[0]) || process.env.CURSOR_PROJECT_DIR || process.cwd();
  let entries = [];
  try { entries = fs.readdirSync(dir); } catch (e) { quiet(); return; }
  if (GAME_MARKERS.some((m) => has(dir, m)) || entries.some((e) => e.endsWith('.uproject'))) { quiet(); return; }
  const isApp = APP_MARKERS.some((m) => has(dir, m)) || entries.some((e) => e.endsWith('.xcodeproj'));
  if (!isApp) { quiet(); return; }
  let note = 'This folder is an application project. The app-standards plugin\'s standards skill applies to building, editing or reviewing it, and is loaded before that work begins.';
  if (has(dir, '.app-standards.json')) note += ' Project settings and approved rule exceptions are recorded in .app-standards.json.';
  else note += ' No .app-standards.json exists yet; the plugin\'s new-app command creates one.';
  // Claude Code, Codex, and Grok read hookSpecificOutput; Antigravity adds the note as a message.
  const out = platform === 'antigravity' ? { injectSteps: [{ userMessage: note }] }
    : platform === 'cursor' ? { additional_context: note }
    : { hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: note } };
  process.stdout.write(JSON.stringify(out) + '\n');
}

let raw = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (c) => { raw += c; });
process.stdin.on('end', () => {
  try { main(raw); } catch (e) { /* never break a session */ }
  process.exit(0);
});
