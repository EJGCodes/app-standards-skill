#!/usr/bin/env node
// app-standards lint
// Hook mode (default): reads a PostToolUse event on stdin (a file edit from Claude, Grok, Antigravity, or Cursor, or a Codex apply_patch), checks the edited files,
// and reports possible violations to the AI as non-blocking context (JSON on stdout).
// Scan mode: `node lint.js --scan <folder>` checks every file and prints a report.
// Stop mode: `node lint.js --stop` runs at the end of a turn. It re-checks the files edited
// during the turn for the gate checks below and asks the AI to fix them, at most twice.
// It only flags. It never blocks or changes files.
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');

const MAX_FILE_BYTES = 1024 * 1024;
const MAX_HITS_PER_CHECK = 5;
const MAX_MESSAGE_CHARS = 4000;

const SKIP_DIRS = new Set([
  'node_modules', '.git', 'dist', 'build', 'out', '.next', '.nuxt', '.svelte-kit',
  '.output', '.vercel', '.netlify', '.astro', 'coverage', 'vendor', '.turbo', '.cache',
  '.claude', '.claude-plugin', '.app-standards', 'public/vendor'
]);
const SKIP_FILES = new Set([
  'package-lock.json', 'yarn.lock', 'pnpm-lock.yaml', 'bun.lockb', 'bun.lock',
  '.app-standards.json'
]);

const ENV_FILE_RE = /^\.env(?:\.[\w.-]+)?$/;
// Frontend env prefixes expose a value to the browser; names like these must never hold a secret.
const PUBLIC_ENV_SECRET_RE = /\b(?:NEXT_PUBLIC|VITE|EXPO_PUBLIC|REACT_APP|NUXT_PUBLIC|PUBLIC|GATSBY|VUE_APP)_(?![A-Z0-9_]*(?:ANON|PUBLISHABLE|PUBLIC_KEY|SITE_KEY|MEASUREMENT_ID|CLIENT_ID|FIREBASE_API_KEY|MAPS_API_KEY|MAPBOX))[A-Z0-9_]*(?:SECRET|PRIVATE|SERVICE_ROLE|PASSWORD|TOKEN|API_KEY|ACCESS_KEY|_KEY)\b/;
const SECRET_VALUE_RE = /\b(?:sk|rk)_(?:live|test)_[A-Za-z0-9]{8,}|\bsb_secret_[A-Za-z0-9_-]{8,}|\bAKIA[0-9A-Z]{16}\b|-----BEGIN (?:RSA |EC )?PRIVATE KEY-----/;
// Unicode characters used as icons inside buttons, links, and controls.
const UNICODE_ICON_RE = /[\u2713\u2714\u2715\u2716\u2717\u2718\u00D7\u2190-\u2193\u2794\u279C\u27A4\u25B2\u25B6\u25BA\u25BC\u25C0\u2630\u22EE\u22EF]/;
const CONTROL_TAG_RE = /<(?:button|a|Button|IconButton|Link|NavLink)\b|role\s*=\s*["']button["']/;
// Invisible characters: zero-width and invisible operators, direction overrides, and Unicode tag characters.
// Emoji sequences (joiners between emoji, flag tag sequences) and a byte order mark at the start of a line are allowed.
const EMOJI_CLASS = '\\u{1F000}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{FE0F}';
const INVISIBLE_RE = new RegExp(
  '[\\u200B\\u200C\\u2060-\\u2064\\u180E\\u202A-\\u202E\\u2066-\\u2069]' +
  '|(?<!^)\\uFEFF' +
  '|(?<![' + EMOJI_CLASS + '])\\u200D|\\u200D(?![' + EMOJI_CLASS + '])' +
  '|(?<![\\u{1F3F4}\\u{E0020}-\\u{E007F}])[\\u{E0000}-\\u{E007F}]',
  'u'
);
// Spacing pairs that should match: top and bottom, left and right, horizontal and vertical gaps.
const SPACING_PAIRS = [['pt', 'pb'], ['pl', 'pr'], ['ps', 'pe'], ['mt', 'mb'], ['ml', 'mr'], ['ms', 'me'], ['gap-x', 'gap-y']];
const SPACING_TOKEN_RE = /(?:^|[\s"'`{(,])((?:[\w-]+:)*)-?(pt|pb|pl|pr|ps|pe|mt|mb|ml|mr|ms|me|gap-x|gap-y)-([\w.%\/\[\]-]+)/g;
const SPACING_CSS_RE = /(?:^|[\s{;"'])(padding|margin|gap)\s*:\s*['"]?([^;"'}]+)/gi;
function unevenSpacing(line) {
  if (CLASS_CONTEXT_RE.test(line)) {
    const seen = {};
    for (const m of line.matchAll(SPACING_TOKEN_RE)) seen[m[1] + '|' + m[2]] = m[3];
    for (const key of Object.keys(seen)) {
      const [prefix, side] = key.split('|');
      const pair = SPACING_PAIRS.find((p) => p[0] === side);
      if (!pair) continue;
      const other = seen[prefix + '|' + pair[1]];
      if (other !== undefined && other !== seen[key] && other !== 'auto' && seen[key] !== 'auto') return true;
    }
  }
  for (const m of line.matchAll(SPACING_CSS_RE)) {
    const parts = m[2].trim().split(/\s+/).filter((v) => !/^!important$/i.test(v));
    if (parts.some((v) => v === 'auto' || /^var\(|calc\(/.test(v))) continue;
    if (m[1].toLowerCase() === 'gap') { if (parts.length === 2 && parts[0] !== parts[1]) return true; continue; }
    if (parts.length === 3 && parts[0] !== parts[2]) return true;
    if (parts.length === 4 && (parts[0] !== parts[2] || parts[1] !== parts[3])) return true;
  }
  return false;
}
const CODE_EXT = new Set(['.html', '.htm', '.css', '.scss', '.sass', '.less', '.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs', '.vue', '.svelte', '.astro', '.mdx']);
const TEXT_EXT = new Set([...CODE_EXT, '.md', '.txt', '.json']);
const MARKUP_EXT = new Set(['.html', '.htm', '.jsx', '.tsx', '.vue', '.svelte', '.astro', '.mdx', '.js', '.ts', '.mjs', '.cjs']);

const BANNED_FONTS = [
  'Inter', 'Geist', 'Space Grotesk', 'Inter Tight', 'Inter Display', 'Roboto Flex', 'DM Sans',
  'Manrope', 'Plus Jakarta Sans', 'Satoshi', 'General Sans', 'Figtree', 'Outfit', 'Onest',
  'Instrument Sans', 'Hanken Grotesk', 'Albert Sans', 'Be Vietnam Pro', 'Sora', 'Urbanist',
  'Lexend', 'Geologica', 'Space Mono', 'JetBrains Mono', 'Geist Mono', 'IBM Plex Mono'
];
const fontPattern = (name) => name.split(' ').map(escapeRe).join('[\\s+_-]?');
const FONT_RE = new RegExp('(?<![A-Za-z])(' + BANNED_FONTS.slice().sort((a, b) => b.length - a.length).map(fontPattern).join('|') + ')(?![A-Za-z])', 'gi');
const FONT_CONTEXT_RE = /font|family|typeface|@fontsource|next\/font|fonts\.googleapis|fonts\.bunny|fontshare/i;

// Only explicitly banned icon sources are flagged: Lucide, and paid Font Awesome packages and Kits.
// Other icon sets aren't recommended, but they aren't banned.
const ICON_PKG = '(?:lucide(?:-react|-vue(?:-next)?|-svelte|-solid|-angular|-static)?|@lucide\\/[\\w-]+|react-icons\\/lu|@fortawesome\\/(?:pro|sharp|duotone|sharp-duotone)-[\\w-]+|@awesome\\.me\\/kit-[\\w-]+)';
const ICON_IMPORT_RE = new RegExp('(?:from\\s*|require\\(\\s*|import\\(\\s*|import\\s+)["\']' + ICON_PKG + '(?=["\'\\/])');
const ICON_DEP_RE = new RegExp('"' + ICON_PKG + '"\\s*:');
const FONT_STREAM_RE = /(?:fonts\.googleapis\.com|fonts\.gstatic\.com|fonts\.bunny\.net|use\.typekit\.net|p\.typekit\.net|api\.fontshare\.com|fast\.fonts\.net|cloud\.typography\.com)/i;
const ICON_CDN_RE = /(?:src|href)\s*=\s*["'][^"']*(?:unpkg|jsdelivr|cdnjs)[^"']*lucide/i;
const FA_PAID_CLASS_RE = /(?:^|[\s"'`])fa-(?:light|thin|duotone|sharp|sharp-duotone|jelly|jelly-fill|jelly-duo|slab|slab-press|chisel|etch|graphite|notdog|notdog-duo|whiteboard|thumbprint|mosaic|pixel|utility|utility-fill|utility-duo|vellum)(?=$|[\s"'`])/;
const FA_KIT_RE = /kit\.fontawesome\.com\//i;
const FA_BUNDLE_RE = /font-?awesome[^"'`\s]*\/(?:css\/)?all(?:\.min)?\.css|@fortawesome\/fontawesome-free\/css\/all(?:\.min)?\.css/i;
const FA_CDN_RE = /(?:cdnjs\.cloudflare\.com\/ajax\/libs\/font-awesome|cdn\.jsdelivr\.net\/npm\/@fortawesome|unpkg\.com\/@fortawesome|use\.fontawesome\.com)/i;
// Tabler and Solar are installed per icon, never as a webfont or from a CDN.
const ICON_FONT_CDN_RE = /@tabler\/icons-webfont|(?:cdn\.jsdelivr\.net|unpkg\.com)\/(?:npm\/)?(?:@tabler\/icons|@solar-icons|@iconify-json\/solar)|api\.iconify\.design\/solar|code\.iconify\.design/i;

// Checks that must be fixed before a turn ends (all others only flag).
// The writing rules cover content in the site or app, not developer files or code comments.
const WRITING_CHECKS = new Set(['dash', 'separator', 'vague-title', 'not-contrast']);
const DEV_DOC_RE = /(?:^|\/)(?:CHANGELOG|README|CONTRIBUTING|HISTORY|DEVLOG|CODE_OF_CONDUCT|SECURITY|LICENSE)[^\/]*$|^docs\//i;
const COMMENT_LINE_RE = /^\s*(?:\/\/|\/\*|\*|#(?:\s|$)|<!--)/;
const PROSE_EXT = new Set(['.md', '.mdx', '.txt', '.html', '.htm']);
const GATE_CHECKS = new Set(['dash', 'separator', 'banned-font', 'encoded-asset', 'vague-title']);
const MAX_STOP_BLOCKS = 2;

const VAGUE_TITLES = [
  "why it matters", "why this matters", "why it helps", "the problem", "the solution",
  "the bottom line", "under the hood", "what makes us different", "here's the thing",
  "the big picture", "the magic", "behind the scenes", "let's dive in"
];
const VAGUE_TITLE_RE = new RegExp('(?<![a-z])(' + VAGUE_TITLES.map((s) => s.replace(/'/g, "['\u2019]").replace(/ /g, '\\s+')).join('|') + ')(?![a-z])', 'i');
const HEADING_RE = /^\s{0,3}#{1,6}\s|<h[1-6][\s>]|\b(?:as|level)=["'{]?h?[1-6]/i;
const LEGACY_VERCEL_KEYS = ['name', 'version', 'alias', 'builds'];

const CLASS_CONTEXT_RE = /class(?:Name)?\s*=|:class\s*=|class:|@apply|\bcn\(|\bclsx\(|\bcva\(|\btw`|\btwMerge\(/;

// Shared by the pastel-card check: a light background with a visible tint (not a neutral).
const PASTEL_HUES = 'red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';
function pastelHex(hex) {
  let h = hex.toLowerCase();
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const v = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  const max = Math.max(...v);
  const min = Math.min(...v);
  return (max + min) / 510 > 0.85 && max - min >= 10;
}
// Shared by the not-contrast check: the visible text on a line.
const MD_EXT = new Set(['.md', '.mdx', '.txt']);
const TEXT_MARKUP_EXT = new Set(['.html', '.htm', '.jsx', '.tsx', '.vue', '.svelte', '.astro']);
const NOT_RE = /[A-Za-z'"]+,[ \t]+not[ \t]+(?:a |an |the )?[A-Za-z]/;
const BEATS_RE = /(?:^|[.!?][ \t]+)[A-Z][A-Za-z0-9_'-]*(?:[ \t]+[A-Za-z0-9_'-]+){0,2}[ \t]+beats[ \t]+[A-Za-z0-9_'-]+(?:[ \t]+[A-Za-z0-9_'-]+){0,2}[ \t]*[.!]?[ \t]*$/;
function textSegments(line, ext) {
  const segs = [];
  if (MD_EXT.has(ext)) {
    segs.push(line.replace(/`[^`]*`/g, ' '));
  } else if (TEXT_MARKUP_EXT.has(ext)) {
    const re = />([^<>{}]+)</g;
    let m;
    while ((m = re.exec(line))) segs.push(m[1]);
    if (!/[<>{}();=]/.test(line) && line.trim()) segs.push(line);
  }
  return segs.map((s) => s.replace(/’/g, "'").trim()).filter(Boolean);
}

const CHECKS = [
  {
    id: 'banned-font',
    label: 'Banned font (Section 2, see typography.md)',
    ext: CODE_EXT,
    extraFiles: ['tailwind.config.js', 'tailwind.config.ts', 'tailwind.config.cjs', 'tailwind.config.mjs'],
    test(line) {
      if (!FONT_CONTEXT_RE.test(line)) return [];
      const hits = [];
      let m;
      FONT_RE.lastIndex = 0;
      while ((m = FONT_RE.exec(line)) !== null) hits.push(m[1]);
      return hits;
    }
  },
  {
    id: 'shadow',
    label: 'Shadow (Section 1 bans all shadows; draw focus rings with outline, not box-shadow)',
    ext: CODE_EXT,
    test(line, ext) {
      const hits = [];
      if (/\b(?:box|text)-shadow\s*:\s*(?!\s*(?:none|unset|initial|inherit)\b)/i.test(line)) hits.push('shadow property');
      if (/\bdrop-shadow\(/i.test(line)) hits.push('drop-shadow()');
      if (/\b(?:boxShadow|textShadow)\s*:\s*(?!\s*["'`]?\s*none\b)/.test(line)) hits.push('shadow style');
      if (MARKUP_EXT.has(ext) || ext === '.css' || ext === '.scss') {
        if (CLASS_CONTEXT_RE.test(line) && /(?:^|[\s"'`{])(?:[\w-]+:)*(?:shadow|drop-shadow|text-shadow)(?:-(?!none\b)[\w[\]/.#-]+)?(?=$|[\s"'`}])/.test(line)) hits.push('shadow class');
        // Tailwind ring classes are drawn with box-shadow.
        const classValues = [...line.matchAll(/(?:class|className)\s*=\s*(?:"([^"]*)"|'([^']*)'|\{`([^`]*)`\})/g)].map((m) => m[1] || m[2] || m[3] || '');
        if (classValues.some((v) => /(?:^|\s)(?:[\w-]+:)*ring(?:-(?!0\b|offset)[\w[\]/.#-]+)?(?=$|\s)/.test(v))) hits.push('ring class');
      }
      return hits;
    }
  },
  {
    id: 'gradient',
    label: 'Gradient (Section 1 bans gradients; allowed only for the landing page background, soft overlays behind text on images, and loaders)',
    ext: CODE_EXT,
    test(line) {
      const hits = [];
      // Loaders animate in their standard way, including gradient shimmer.
      if (/skeleton|shimmer|loader|loading|spinner/i.test(line)) return hits;
      if (/(?:repeating-)?(?:linear|radial|conic)-gradient\(/i.test(line)) hits.push('CSS gradient');
      if (CLASS_CONTEXT_RE.test(line) && /(?:^|[\s"'`{])(?:[\w-]+:)*bg-(?:gradient|linear|radial|conic)-/.test(line)) hits.push('gradient class');
      return hits;
    }
  },
  {
    id: 'icon-set',
    label: 'Banned icon source: Lucide, or a paid Font Awesome style, package, or Kit (Section 4, see icons-and-media.md)',
    ext: new Set([...CODE_EXT, '.json']),
    test(line, ext, file) {
      if (ext === '.json' && path.basename(file) !== 'package.json') return [];
      const hits = [];
      if (ICON_IMPORT_RE.test(line) || ICON_CDN_RE.test(line)) hits.push('banned icon import');
      if (ext === '.json' && ICON_DEP_RE.test(line)) hits.push('icon dependency');
      if (ext !== '.json' && FA_PAID_CLASS_RE.test(line)) hits.push('paid Font Awesome style');
      if (FA_KIT_RE.test(line)) hits.push('Font Awesome Kit script');
      return hits;
    }
  },
  {
    id: 'font-stream',
    label: 'Font streamed from a font service; self-host every font file (Section 2, see typography.md)',
    ext: CODE_EXT,
    test(line) {
      return FONT_STREAM_RE.test(line) ? ['font service'] : [];
    }
  },
  {
    id: 'icon-bundle',
    label: 'Full icon stylesheet, icon webfont, or CDN copy; install only the icons used (Section 4, see icons-and-media.md)',
    ext: CODE_EXT,
    test(line) {
      const hits = [];
      if (FA_BUNDLE_RE.test(line)) hits.push('full stylesheet');
      if (FA_CDN_RE.test(line) || ICON_FONT_CDN_RE.test(line)) hits.push('CDN copy or webfont');
      return hits;
    }
  },
  {
    id: 'dash',
    label: 'Em or en dash used as a dash (Section 7)',
    ext: TEXT_EXT,
    test(line, ext, file) {
      if (ext === '.json' && path.basename(file) === 'package.json') return [];
      const hits = [];
      if (line.includes('\u2014')) hits.push('em dash');
      if (/\s\u2013\s/.test(line)) hits.push('spaced en dash');
      return hits;
    }
  },
  {
    id: 'zoom-disabled',
    label: 'Zoom disabled (Section 13 never disables zoom)',
    ext: CODE_EXT,
    test(line) {
      const hits = [];
      if (/user-scalable\s*=\s*(?:no|0)\b/i.test(line) || /userScalable\s*:\s*false/.test(line)) hits.push('user-scalable');
      if (/maximum-scale\s*=\s*1(?:\.0+)?(?![\d.])/i.test(line) || /maximumScale\s*:\s*1(?:\.0+)?(?![\d.])/.test(line)) hits.push('maximum-scale=1');
      return hits;
    }
  },
  {
    id: 'unsafe-html',
    label: 'Raw HTML or eval without visible sanitization (Section 11)',
    ext: CODE_EXT,
    test(line) {
      if (/DOMPurify|sanitize\s*\(/.test(line)) return [];
      const patterns = [
        [/dangerouslySetInnerHTML/, 'dangerouslySetInnerHTML'],
        [/\.(?:inner|outer)HTML\s*\+?=(?!=)/, 'innerHTML assignment'],
        [/\binsertAdjacentHTML\s*\(/, 'insertAdjacentHTML'],
        [/\bv-html\s*=/, 'v-html'],
        [/\{@html\s/, '{@html}'],
        [/\bset:html\s*=/, 'set:html'],
        [/(?<![\w.$])eval\s*\(/, 'eval()'],
        [/\bnew\s+Function\s*\(/, 'new Function()'],
        [/\bdocument\.write(?:ln)?\s*\(/, 'document.write()']
      ];
      return patterns.filter(([re]) => re.test(line)).map(([, name]) => name);
    }
  },
  {
    id: 'sensitive-storage',
    label: 'Sensitive data in browser storage (Section 11)',
    ext: CODE_EXT,
    test(line) {
      const hits = [];
      const keyWords = '(?:token|auth|session|jwt|bearer|user|email|password|passwd|secret|credential|api[-_]?key|refresh|profile|account)';
      if (new RegExp('\\b(?:localStorage|sessionStorage)\\s*\\.\\s*setItem\\s*\\(\\s*["\'`][^"\'`]*' + keyWords, 'i').test(line)) hits.push('setItem with sensitive key');
      if (new RegExp('\\b(?:localStorage|sessionStorage)\\s*\\[\\s*["\'`][^"\'`]*' + keyWords + '[^"\'`]*["\'`]\\s*\\]\\s*=(?!=)', 'i').test(line)) hits.push('assignment with sensitive key');
      if (/\bstorage\s*:\s*(?:window\.)?localStorage\b/.test(line)) hits.push('auth storage set to localStorage');
      return hits;
    }
  },
  {
    id: 'csp-unsafe',
    label: "'unsafe-inline' or 'unsafe-eval' for scripts (Section 11)",
    ext: new Set([...CODE_EXT, '.json', '.toml']),
    test(line) {
      return /script-src(?:-elem|-attr)?[^;]*?'unsafe-(?:inline|eval)'/i.test(line) ? ['script-src unsafe source'] : [];
    }
  },
  {
    id: 'separator',
    label: 'Separator character between inline items (Section 7)',
    ext: TEXT_EXT,
    test(line, ext, file) {
      if (ext === '.json' && path.basename(file) === 'package.json') return [];
      const hits = [];
      if (/[\u00B7\u2022\u22C5\u2219]/.test(line)) hits.push('separator character');
      if (/&(?:middot|bull|sdot);|&#(?:183|8226|8901|x[bB]7|x2022);/.test(line)) hits.push('separator entity');
      return hits;
    }
  },
  {
    id: 'vague-title',
    label: 'Vague or dramatic section title (Section 7, see titles-and-headings.md)',
    ext: new Set([...MARKUP_EXT, '.md']),
    test(line) {
      if (!HEADING_RE.test(line)) return [];
      const m = VAGUE_TITLE_RE.exec(line);
      return m ? [m[1]] : [];
    }
  },
  {
    id: 'encoded-asset',
    label: 'Encoded image or font, or pasted icon drawing data (Section 4)',
    ext: CODE_EXT,
    test(line) {
      const hits = [];
      if (/data:(?:image|font|audio|video|application\/(?:font|x-font|octet-stream|vnd\.ms-fontobject))[^,\s"')]*[;,]/i.test(line)) hits.push('data: string');
      if (/<path\b[^>]*\sd\s*=\s*\{?\s*["'`][^"'`]{60,}/.test(line) || /^\s*d\s*=\s*\{?\s*["'`][MmLlHhVvCcSsQqTtAaZz][^"'`]{60,}/.test(line)) hits.push('SVG path data');
      return hits;
    }
  },
  {
    id: 'vercel-config',
    label: 'vercel.json problem that can stop deployment (Section 13, see web-developer-checklist.md)',
    ext: new Set(['.json']),
    test() { return []; },
    fileTest(text, file) {
      if (path.basename(file) !== 'vercel.json') return [];
      let cfg;
      try { cfg = JSON.parse(text); } catch (e) { return [{ line: 1, hits: ['invalid JSON'], text: 'vercel.json is not valid JSON: ' + String(e.message).slice(0, 80) }]; }
      const out = [];
      if (!cfg || typeof cfg !== 'object' || Array.isArray(cfg)) return [{ line: 1, hits: ['not an object'], text: 'vercel.json must be a JSON object' }];
      if (!cfg.$schema) out.push({ line: 1, hits: ['missing $schema'], text: 'Add "$schema": "https://openapi.vercel.sh/vercel.json"' });
      const lines = text.split(/\r?\n/);
      for (const key of LEGACY_VERCEL_KEYS) {
        if (Object.prototype.hasOwnProperty.call(cfg, key)) {
          const idx = lines.findIndex((l) => new RegExp('^\\s*"' + key + '"\\s*:').test(l));
          out.push({ line: idx + 1 || 1, hits: ['legacy ' + key], text: 'Legacy property "' + key + '" is deprecated' });
        }
      }
      if (cfg.builds && cfg.functions) out.push({ line: 1, hits: ['builds with functions'], text: '"builds" cannot be combined with "functions"' });
      return out;
    }
  },
  {
    id: 'public-secret',
    label: 'Secret exposed to the frontend; keep it on the server and read it at runtime (Section 11, see security.md)',
    ext: CODE_EXT,
    envFiles: true,
    test(line) {
      const hits = [];
      if (PUBLIC_ENV_SECRET_RE.test(line)) hits.push('secret in a public env variable');
      if (SECRET_VALUE_RE.test(line)) hits.push('secret key value');
      return hits;
    }
  },
  {
    id: 'unicode-icon',
    label: 'Unicode character used as an icon in a control; use the icon set instead (Section 4, see icons-and-media.md)',
    ext: MARKUP_EXT,
    test(line) {
      if (!CONTROL_TAG_RE.test(line)) return [];
      // Look at the text between tags and in JSX expressions, not inside tag attributes.
      const text = line.replace(/<[^>]*>/g, ' ');
      return UNICODE_ICON_RE.test(text) ? ['unicode icon'] : [];
    }
  },
  {
    id: 'invisible-char',
    label: 'Invisible character (zero-width, direction override, or tag character); remove it (Section 7, and a security risk in code)',
    ext: TEXT_EXT,
    test(line) {
      return INVISIBLE_RE.test(line) ? ['invisible character'] : [];
    }
  },
  {
    id: 'uneven-spacing',
    label: 'Uneven spacing: top and bottom, left and right, or horizontal and vertical gaps differ (Section 3, see spacing.md)',
    ext: CODE_EXT,
    test(line) {
      return unevenSpacing(line) ? ['uneven spacing'] : [];
    }
  },
  {
    id: 'transition-all',
    label: 'transition: all animates unintended properties (Section 5, see ux-patterns.md)',
    ext: CODE_EXT,
    test(line) {
      return /\btransition(?:-property)?\s*:\s*all\b/i.test(line) || /\btransition(?:Property)?\s*:\s*["'`]all\b/.test(line) || (CLASS_CONTEXT_RE.test(line) && /(?:^|[\s"'`{])(?:[\w-]+:)*transition-all(?=$|[\s"'`}])/.test(line)) ? ['transition all'] : [];
    }
  },
  {
    id: 'pastel-card',
    label: 'Pastel or tinted card background; cards use the page background or a neutral (Section 1, see visual-style.md)',
    ext: CODE_EXT,
    // Tailwind: unprefixed bg-<color>-50 to -200 (or a light tinted bg-[#hex]) on a rounded box with a border, padding, or shadow.
    test(line) {
      if (!CLASS_CONTEXT_RE.test(line)) return [];
      const B = '(?:^|[\\s"\'`{])';
      const E = '(?=$|[\\s"\'`}])';
      if (!new RegExp(B + 'rounded(?:-(?:sm|md|lg|xl|2xl|3xl))?' + E).test(line)) return [];
      if (!new RegExp(B + '(?:border(?:-[0-9])?|p[xy]?-[0-9.]+|shadow(?:-[a-z]+)?)' + E).test(line)) return [];
      const hits = [];
      const re = new RegExp(B + '(bg-(?:' + PASTEL_HUES + ')-(?:50|100|200)(?:/[0-9]+)?|bg-\\[#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\\])' + E, 'g');
      let m;
      while ((m = re.exec(line))) {
        if (m[2] === undefined || pastelHex(m[2])) hits.push(m[1]);
      }
      return hits;
    },
    // CSS: a light tinted background color inside a rule whose selector names a card.
    fileTest(text) {
      const out = [];
      let sel = '';
      text.split(/\r?\n/).forEach((l, i) => {
        if (l.length > 2000) return;
        const b = l.lastIndexOf('{');
        if (b !== -1) {
          const s = l.slice(0, b).trim();
          if (s) sel = s;
        }
        if (/card/i.test(sel)) {
          const m = l.match(/background(?:-color)?\s*:\s*#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-fA-F])/i);
          if (m && pastelHex(m[1])) out.push({ line: i + 1, hits: ['#' + m[1]], text: l.trim().slice(0, 120) });
        }
        if (l.includes('}')) sel = '';
      });
      return out;
    }
  },
  {
    id: 'not-contrast',
    label: '"X, not Y" or "X beats Y" line in page text; state the point directly (Section 7, see writing.md)',
    ext: new Set([...MD_EXT, ...TEXT_MARKUP_EXT]),
    test() { return []; },
    fileTest(text, file) {
      const ext = path.extname(file).toLowerCase();
      const out = [];
      let fence = false;
      text.split(/\r?\n/).forEach((l, i) => {
        if (l.length > 2000) return;
        if (MD_EXT.has(ext) && /^\s*```/.test(l)) { fence = !fence; return; }
        if (fence || (MD_EXT.has(ext) && /^ {4}/.test(l))) return;
        if (!MD_EXT.has(ext) && COMMENT_LINE_RE.test(l)) return;
        for (const s of textSegments(l, ext)) {
          if (NOT_RE.test(s) || BEATS_RE.test(s)) { out.push({ line: i + 1, hits: [s.slice(0, 60)], text: l.trim().slice(0, 120) }); break; }
        }
      });
      return out;
    }
  },
  {
    id: 'temporary-content',
    label: 'Temporary value still in the project; replace it before launch (Section 7, see writing.md)',
    ext: CODE_EXT,
    test(line) {
      return /app-standards:\s*temporary/.test(line) ? ['temporary value'] : [];
    }
  },
  {
    id: 'input-font-size',
    label: 'Input text smaller than 16px; iPhones zoom the page on focus (Section 6, see forms-and-data.md)',
    ext: CODE_EXT,
    // Tailwind: unprefixed small text classes on input, textarea, and select tags.
    test(line) {
      if (!/<(input|textarea|select|Input|Textarea|Select)\b/.test(line)) return [];
      const hits = [];
      const re = /(?:^|[\s"'`{])(text-xs|text-sm|text-\[([0-9]*\.?[0-9]+)px\])(?=$|[\s"'`}])/g;
      let m;
      while ((m = re.exec(line))) {
        if (m[2] === undefined || parseFloat(m[2]) < 16) hits.push(m[1]);
      }
      return hits;
    },
    // CSS: font-size under 16px (or 1rem) inside a rule whose selector targets an input, textarea, or select.
    fileTest(text) {
      const out = [];
      let sel = '';
      text.split(/\r?\n/).forEach((l, i) => {
        if (l.length > 2000) return;
        const b = l.lastIndexOf('{');
        if (b !== -1) {
          const s = l.slice(0, b).trim();
          if (s) sel = s;
        }
        if (/(?:^|[^\w-])(?:input|textarea|select)(?:[^\w-]|$)/i.test(sel)) {
          const m = l.toLowerCase().match(/font-size\s*:\s*([0-9]*\.?[0-9]+)(px|rem|em)/);
          if (m) {
            const v = parseFloat(m[1]);
            if ((m[2] === 'px' && v < 16) || (m[2] !== 'px' && v < 1)) out.push({ line: i + 1, hits: ['font-size ' + m[1] + m[2]], text: l.trim().slice(0, 120) });
          }
        }
        if (l.includes('}')) sel = '';
      });
      return out;
    }
  },
  {
    id: 'button-ellipsis',
    label: 'Button label ending with an ellipsis (Section 7, see writing.md)',
    ext: MARKUP_EXT,
    test(line) {
      if (!/<(button|Button)\b|role\s*=\s*["']button["']/.test(line)) return [];
      const m = line.match(/[>}]([^<>{}]*?(?:…|\.\.\.))\s*(?:<|$)/);
      return m ? [m[1].trim()] : [];
    }
  },
  {
    id: 'title-tooltip',
    label: 'HTML title attribute used as a tooltip (Section 15, see components.md)',
    ext: MARKUP_EXT,
    test(line) {
      return /<(?!title\b|abbr\b|iframe\b|link\b|frame\b|style\b|meta\b|svg\b|html\b|head\b|input\b)[a-zA-Z][\w.-]*\b[^>]*\stitle\s*=\s*["'{]/.test(line) ? ['title attribute'] : [];
    }
  },
  {
    id: 'outline-removed',
    label: 'Focus outline removed; needs a visible :focus-visible replacement (Section 9)',
    ext: CODE_EXT,
    test(line) {
      if (/focus-visible/.test(line)) return [];
      return /\boutline\s*:\s*(?:none|0)\b/i.test(line) || (CLASS_CONTEXT_RE.test(line) && /(?:^|[\s"'`{])(?:[\w-]+:)*outline-none(?=$|[\s"'`}])/.test(line)) ? ['outline removed'] : [];
    }
  },
  {
    id: 'number-input',
    label: 'type="number" on a digit-only field that is not a quantity (Section 6)',
    ext: MARKUP_EXT,
    test(line) {
      if (!/type\s*=\s*\{?\s*["'`]number["'`]/i.test(line)) return [];
      return /(?:zip|postal|phone|tel\b|mobile|card|cc-|cvc|cvv|otp|one-time-code|\bpin\b|verification|code)/i.test(line) ? ['number type'] : [];
    }
  }
];

function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function norm(s) { return String(s).toLowerCase().replace(/[\s+_-]/g, ''); }

function findProjectRoot(startDir, fallback) {
  let dir = startDir;
  for (let i = 0; i < 40; i++) {
    if (fs.existsSync(path.join(dir, '.app-standards.json'))) return dir;
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return fallback || startDir;
}

function loadExceptions(root) {
  try {
    const cfg = JSON.parse(fs.readFileSync(path.join(root, '.app-standards.json'), 'utf8'));
    const list = Array.isArray(cfg.exceptions) ? cfg.exceptions.filter((e) => e && typeof e.rule === 'string') : [];
    // Websites use the browser's own tooltips, so the title-tooltip check runs only for apps.
    if (cfg.kind !== 'app') list.push({ rule: 'title-tooltip', implicit: true });
    return list;
  } catch (e) {
    return [{ rule: 'title-tooltip', implicit: true }];
  }
}

function isExcepted(exceptions, checkId, hit, relPath) {
  const rel = relPath.split(path.sep).join('/');
  return exceptions.some((e) => {
    if (e.rule !== checkId) return false;
    if (Array.isArray(e.paths) && e.paths.length && !e.paths.some((p) => rel.startsWith(String(p).replace(/^\.?\//, '')))) return false;
    if (e.value !== undefined && e.value !== null && e.value !== '' && norm(e.value) !== norm(hit)) return false;
    return true;
  });
}

function shouldSkip(file, root) {
  const rel = path.relative(root, file);
  const parts = rel.split(path.sep);
  if (parts.some((p, i) => SKIP_DIRS.has(p) || SKIP_DIRS.has(parts.slice(0, i + 1).join('/')))) return true;
  const base = path.basename(file);
  if (SKIP_FILES.has(base)) return true;
  if (/\.min\.(?:js|css)$/i.test(base) || /\.map$/i.test(base)) return true;
  const pluginRoot = process.env.CLAUDE_PLUGIN_ROOT;
  if (pluginRoot && path.resolve(file).startsWith(path.resolve(pluginRoot))) return true;
  return !TEXT_EXT.has(path.extname(file).toLowerCase()) && !base.startsWith('tailwind.config') && !ENV_FILE_RE.test(base);
}

function lintFile(file, root, exceptions) {
  let stat;
  try { stat = fs.statSync(file); } catch (e) { return []; }
  if (!stat.isFile() || stat.size > MAX_FILE_BYTES) return [];
  let text;
  try { text = fs.readFileSync(file, 'utf8'); } catch (e) { return []; }
  const ext = path.extname(file).toLowerCase();
  const base = path.basename(file);
  const rel = path.relative(root, file) || base;
  const lines = text.split(/\r?\n/);
  const results = [];
  for (const check of CHECKS) {
    const applies = check.ext.has(ext) || (check.extraFiles && check.extraFiles.includes(base)) || (check.envFiles && ENV_FILE_RE.test(base));
    if (!applies) continue;
    const writing = WRITING_CHECKS.has(check.id);
    if (writing && DEV_DOC_RE.test(rel.split(path.sep).join('/'))) continue;
    const found = [];
    if (check.fileTest) {
      for (const f of check.fileTest(text, file)) {
        const hits = f.hits.filter((h) => !isExcepted(exceptions, check.id, h, rel));
        if (hits.length) found.push({ line: f.line, hits, text: f.text });
      }
    }
    lines.forEach((line, i) => {
      if (line.length > 2000) return;
      if (writing && !PROSE_EXT.has(ext) && COMMENT_LINE_RE.test(line)) return;
      const hits = check.test(line, ext, file).filter((h) => !isExcepted(exceptions, check.id, h, rel));
      if (hits.length) found.push({ line: i + 1, hits, text: line.trim().slice(0, 120) });
    });
    if (found.length) results.push({ check, found });
  }
  return results;
}

function formatFile(rel, results) {
  const out = [rel];
  for (const { check, found } of results) {
    out.push(`  [${check.id}] ${check.label}`);
    for (const f of found.slice(0, MAX_HITS_PER_CHECK)) out.push(`    line ${f.line}: ${f.text}`);
    if (found.length > MAX_HITS_PER_CHECK) out.push(`    and ${found.length - MAX_HITS_PER_CHECK} more`);
  }
  return out.join('\n');
}

function walk(dir, root, files) {
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return; }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walk(full, root, files);
    } else if (entry.isFile() && !shouldSkip(full, root)) {
      files.push(full);
    }
  }
}

function scan(target) {
  const root = findProjectRoot(path.resolve(target), path.resolve(target));
  const exceptions = loadExceptions(root);
  const files = [];
  walk(path.resolve(target), root, files);
  const reports = [];
  let count = 0;
  for (const file of files) {
    const results = lintFile(file, root, exceptions);
    if (results.length) {
      count += results.reduce((n, r) => n + r.found.length, 0);
      reports.push(formatFile(path.relative(root, file), results));
    }
  }
  const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  const header = `app-standards lint scan of ${root}: ${plural(files.length, 'file')} checked, ${plural(count, 'possible violation')} in ${plural(reports.length, 'file')}. ${plural(exceptions.filter((e) => !e.implicit).length, 'approved exception')} applied.`;
  process.stdout.write(header + (reports.length ? '\n\n' + reports.join('\n\n') : '') + '\n');
  process.exit(0);
}

function statePath(sessionId) {
  const safe = String(sessionId || 'default').replace(/[^A-Za-z0-9_-]/g, '_').slice(0, 100);
  return path.join(os.tmpdir(), 'app-standards-hooks', safe + '.json');
}

function readState(sessionId) {
  try {
    const s = JSON.parse(fs.readFileSync(statePath(sessionId), 'utf8'));
    return { files: Array.isArray(s.files) ? s.files : [], blocks: Number(s.blocks) || 0 };
  } catch (e) {
    return { files: [], blocks: 0 };
  }
}

function writeState(sessionId, state) {
  try {
    const p = statePath(sessionId);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, JSON.stringify(state));
  } catch (e) { /* state is best-effort */ }
}

function clearState(sessionId) {
  try { fs.unlinkSync(statePath(sessionId)); } catch (e) { /* nothing to clear */ }
}

// Which platform sent the hook event. Claude Code, Codex, and Grok Build's terminal app send Claude's snake_case
// fields (Grok adds camelCase copies). Antigravity sends only camelCase fields (toolCall, conversationId), and
// Cursor and the Grok Build desktop app send a cursor_version field.
function platformOf(input) {
  if (typeof input.cursor_version === 'string') return 'cursor';
  if (input.hook_event_name === undefined && (input.conversationId !== undefined || (input.toolCall && typeof input.toolCall === 'object'))) return 'antigravity';
  return 'claude';
}

// Edits made by an Antigravity subagent are recorded under the top-level conversation, so the end-of-turn check sees them.
function sessionOf(input) {
  return input.session_id || input.conversation_id || input.rootConversationId || input.conversationId;
}

function workingDir(input) {
  if (input.cwd) return input.cwd;
  for (const list of [input.workspacePaths, input.workspace_roots]) {
    if (Array.isArray(list) && list[0]) return list[0];
  }
  return process.env.CURSOR_PROJECT_DIR || process.cwd();
}

// Ends a hook with no message. Antigravity and Cursor expect JSON every time, so they get an empty object.
function done(platform) {
  if (platform !== 'claude') process.stdout.write('{}\n');
  process.exit(0);
}

function stop(raw) {
  let input;
  try { input = JSON.parse(raw || '{}'); } catch (e) { process.exit(0); }
  const platform = platformOf(input);
  // An Antigravity subagent finishing is not the end of the user's turn.
  if (platform === 'antigravity' && input.rootConversationId && input.conversationId && input.rootConversationId !== input.conversationId) done(platform);
  const sessionId = sessionOf(input);
  const state = readState(sessionId);
  if (!state.files.length) { clearState(sessionId); done(platform); }
  const reports = [];
  for (const entry of state.files) {
    const file = entry.file;
    const root = entry.root || path.dirname(file);
    if (!fs.existsSync(file) || shouldSkip(file, root)) continue;
    const results = lintFile(file, root, loadExceptions(root)).filter((r) => GATE_CHECKS.has(r.check.id));
    if (results.length) reports.push(formatFile(path.relative(root, file) || path.basename(file), results));
  }
  if (!reports.length || state.blocks >= MAX_STOP_BLOCKS) { clearState(sessionId); done(platform); }
  state.blocks += 1;
  writeState(sessionId, state);
  const last = state.blocks >= MAX_STOP_BLOCKS;
  let reason = 'app-standards end-of-turn check: files changed in this turn still break rules that must be fixed before finishing (dashes, separator characters, banned fonts, encoded images or pasted icon drawings, and vague section titles).\n' +
    reports.join('\n\n') +
    (last
      ? '\nThis is the final check for this turn. Fix what you can; anything left open goes under "Notes" in the delivery summary, or is recorded as an exception in .app-standards.json if the user explicitly approved it.'
      : '\nFix each one, or record it as an exception in .app-standards.json if the user explicitly approved it.');
  if (reason.length > MAX_MESSAGE_CHARS) reason = reason.slice(0, MAX_MESSAGE_CHARS) + '\n(truncated)';
  const reply = platform === 'antigravity' ? { decision: 'continue', reason }
    : platform === 'cursor' ? { followup_message: reason }
    : { decision: 'block', reason };
  process.stdout.write(JSON.stringify(reply) + '\n');
  process.exit(0);
}

function recordEdit(sessionId, file, root) {
  if (!sessionId) return;
  const state = readState(sessionId);
  if (!state.files.some((f) => f.file === file)) {
    state.files.push({ file, root });
    if (state.files.length > 500) state.files = state.files.slice(-500);
    writeState(sessionId, state);
  }
}

// Files a Codex apply_patch edit touched: added, updated, and moved-to paths. Deleted files are skipped.
function patchFiles(command) {
  const text = Array.isArray(command) ? command.join('\n') : String(command || '');
  if (!text.includes('*** Begin Patch')) return [];
  const files = [];
  const re = /^\*\*\* (?:Add File|Update File|Move to): (.+?)\s*$/gm;
  let m;
  while ((m = re.exec(text))) if (!files.includes(m[1])) files.push(m[1]);
  return files;
}

function hook(raw) {
  let input;
  try { input = JSON.parse(raw || '{}'); } catch (e) { process.exit(0); }
  const platform = platformOf(input);
  const toolInput = input.tool_input || (input.toolCall && input.toolCall.args) || {};
  // Claude, Grok, Antigravity, and Cursor send one file path; Codex sends the patch text of an apply_patch edit.
  const direct = toolInput.file_path || toolInput.path || toolInput.target_file || toolInput.Path || toolInput.TargetFile || input.file_path;
  const targets = typeof direct === 'string' && direct ? [direct] : patchFiles(toolInput.command);
  if (!targets.length) done(platform);
  const cwd = workingDir(input);
  const parts = [];
  for (let file of targets) {
    if (!path.isAbsolute(file)) file = path.resolve(cwd, file);
    if (!fs.existsSync(file)) continue;
    const root = findProjectRoot(path.dirname(file), cwd);
    if (shouldSkip(file, root)) continue;
    recordEdit(sessionOf(input), file, root);
    const results = lintFile(file, root, loadExceptions(root));
    if (results.length) parts.push(formatFile(path.relative(root, file) || path.basename(file), results));
  }
  if (!parts.length) done(platform);
  let message = 'app-standards lint found possible rule violations in the ' + (targets.length > 1 ? 'files' : 'file') + ' just edited.\n' +
    parts.join('\n\n') +
    '\nThese are flags, not blocks. Each one is either fixed, or recorded as an exception in .app-standards.json if the user explicitly approved it.';
  if (message.length > MAX_MESSAGE_CHARS) message = message.slice(0, MAX_MESSAGE_CHARS) + '\n(truncated)';
  if (platform === 'cursor') {
    process.stdout.write(JSON.stringify({ additional_context: message }) + '\n');
    process.exit(0);
  }
  if (platform === 'antigravity') {
    // Antigravity can only replace the tool's output, so the findings go after it. Versions that don't send
    // the output (before App 2.38 and CLI 1.5.22) get no message, so the output is never wiped.
    if (typeof input.result !== 'string') done(platform);
    process.stdout.write(JSON.stringify({ overwriteResult: (input.result ? input.result + '\n\n' : '') + message }) + '\n');
    process.exit(0);
  }
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: message }
  }) + '\n');
  process.exit(0);
}

const args = process.argv.slice(2);
if (args[0] === '--scan') {
  scan(args[1] || process.cwd());
} else {
  const handler = args[0] === '--stop' ? stop : hook;
  let raw = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (c) => { raw += c; });
  process.stdin.on('end', () => {
    try { handler(raw); } catch (e) { process.exit(0); }
  });
}
