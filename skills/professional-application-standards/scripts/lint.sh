#!/usr/bin/env bash
# app-standards lint (bash fallback for machines without Node.js).
# Hook mode (default): checks the edited files (a file edit from Claude, Grok, Antigravity, or Cursor, or a Codex apply_patch) and reports possible violations as non-blocking context.
# Stop mode (--stop): re-checks the files edited this turn for the gate checks, and asks the AI to fix them, at most twice.
# Runs a reduced set of the checks in lint.js. Exceptions in .app-standards.json are honored per rule only:
# any exception for a rule turns that rule off here.
MODE="${1:-hook}"
INPUT="$(cat)"
json_str() {
  printf '%s' "$INPUT" | grep -o "\"$1\"[[:space:]]*:[[:space:]]*\"[^\"]*\"" | head -1 \
    | sed "s/^\"$1\"[[:space:]]*:[[:space:]]*\"//; s/\"\$//; s/\\\\\\\\/\\\\/g"
}
json_escape() {
  printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g; s/\t/\\t/g' | tr -d '\000-\010\013\014\016-\037' \
    | awk 'BEGIN{ORS=""} NR>1{print "\\n"} {print}'
}

# Which platform sent the hook event. Claude Code, Codex, and Grok Build's terminal app send Claude's snake_case
# fields (Grok adds camelCase copies). Antigravity sends only camelCase fields (toolCall, conversationId), and
# Cursor and the Grok Build desktop app send a cursor_version field.
PLATFORM=claude
if printf '%s' "$INPUT" | grep -q '"cursor_version"'; then
  PLATFORM=cursor
elif ! printf '%s' "$INPUT" | grep -q '"hook_event_name"' && printf '%s' "$INPUT" | grep -qE '"(conversationId|toolCall)"'; then
  PLATFORM=antigravity
fi
# Ends a hook with no message. Antigravity and Cursor expect JSON every time, so they get an empty object.
done_quiet() {
  [ "$PLATFORM" != claude ] && printf '{}\n'
  exit 0
}

CWD="$(json_str cwd)"
if [ -z "$CWD" ]; then
  CWD="$(printf '%s' "$INPUT" | grep -oE '"(workspacePaths|workspace_roots)"[[:space:]]*:[[:space:]]*\[[[:space:]]*"[^"]*"' | head -1 | sed 's/.*"\([^"]*\)"$/\1/; s/\\\\/\\/g')"
fi
[ -z "$CWD" ] && CWD="${CURSOR_PROJECT_DIR:-$(pwd)}"
# Edits made by an Antigravity subagent are recorded under the top-level conversation, so the end-of-turn check sees them.
SESSION="$(json_str session_id)"
[ -z "$SESSION" ] && SESSION="$(json_str conversation_id)"
[ -z "$SESSION" ] && SESSION="$(json_str rootConversationId)"
[ -z "$SESSION" ] && SESSION="$(json_str conversationId)"
SESSION="$(printf '%s' "$SESSION" | tr -c 'A-Za-z0-9_-' '_' | cut -c1-100)"
[ -z "$SESSION" ] && SESSION="default"
STATE_DIR="${TMPDIR:-/tmp}/app-standards-hooks"
STATE_FILES="$STATE_DIR/$SESSION.files"
STATE_BLOCKS="$STATE_DIR/$SESSION.blocks"

export LC_ALL=C
EM=$'\xe2\x80\x94'
EN=$'\xe2\x80\x93'
SEP="$(printf '\xc2\xb7|\xe2\x80\xa2|\xe2\x8b\x85|\xe2\x88\x99')|&(middot|bull|sdot);|&#(183|8226|8901|x[bB]7|x2022);"
FONTS="(Inter|Geist|Space[ +_-]?Grotesk|DM[ +_-]?Sans|Manrope|Plus[ +_-]?Jakarta|Satoshi|General[ +_-]?Sans|Figtree|Outfit|Onest|Instrument[ +_-]?Sans|Hanken[ +_-]?Grotesk|Albert[ +_-]?Sans|Be[ +_-]?Vietnam|Sora|Urbanist|Lexend|Geologica|Space[ +_-]?Mono|JetBrains[ +_-]?Mono|IBM[ +_-]?Plex[ +_-]?Mono|Roboto[ +_-]?Flex)"
CTX="(font|family|@fontsource|next/font|fonts\.googleapis)"
VAGUE="([Ww]hy (it|this) (matters|helps)|[Tt]he (problem|solution|bottom line|big picture|magic)|[Uu]nder the hood|[Ww]hat makes us different|[Hh]ere.s the thing|[Bb]ehind the scenes|[Ll]et.s dive in)"
HEADING="(^[[:space:]]{0,3}#{1,6}[[:space:]]|<h[1-6][[:space:]>])"

# Sets FILE, ROOT, CONFIG, EXT, CODE, BASE for a path. Returns 1 when the file is skipped.
prepare() {
  FILE="$1"
  case "$FILE" in /*|[A-Za-z]:*) ;; *) FILE="$CWD/$FILE" ;; esac
  [ -f "$FILE" ] || return 1
  case "$FILE" in
    */node_modules/*|*/.git/*|*/dist/*|*/build/*|*/out/*|*/.next/*|*/.nuxt/*|*/.svelte-kit/*|*/.output/*|*/.vercel/*|*/coverage/*|*/vendor/*|*/.claude/*|*/.app-standards/*) return 1 ;;
    *.min.js|*.min.css|*.map|*/package-lock.json|*/yarn.lock|*/pnpm-lock.yaml|*/.app-standards.json) return 1 ;;
  esac
  if [ -n "$CLAUDE_PLUGIN_ROOT" ]; then
    case "$FILE" in "$CLAUDE_PLUGIN_ROOT"/*) return 1 ;; esac
  fi
  ENVFILE=0
  case "$(basename "$FILE")" in .env|.env.*) ENVFILE=1 ;; esac
  EXT=".${FILE##*.}"
  EXT="$(printf '%s' "$EXT" | tr 'A-Z' 'a-z')"
  [ "$ENVFILE" -eq 1 ] && EXT=".env"
  case "$EXT" in
    .env) CODE=0 ;;
    .html|.htm|.css|.scss|.sass|.less|.js|.jsx|.ts|.tsx|.mjs|.cjs|.vue|.svelte|.astro|.mdx) CODE=1 ;;
    .md|.txt|.json) CODE=0 ;;
    *) return 1 ;;
  esac
  [ "$(wc -c < "$FILE")" -gt 1048576 ] && return 1
  BASE="$(basename "$FILE")"
  ROOT="$(dirname "$FILE")"
  CONFIG=""
  while [ -n "$ROOT" ] && [ "$ROOT" != "/" ]; do
    if [ -f "$ROOT/.app-standards.json" ]; then CONFIG="$ROOT/.app-standards.json"; break; fi
    ROOT="$(dirname "$ROOT")"
  done
  [ -z "$CONFIG" ] && ROOT="$CWD"
  # The writing rules cover site and app content, not developer files or code comments.
  REL="${FILE#"$ROOT"/}"
  DEVDOC=0
  case "$(printf '%s' "$BASE" | tr 'a-z' 'A-Z')" in CHANGELOG*|README*|CONTRIBUTING*|HISTORY*|DEVLOG*|CODE_OF_CONDUCT*|SECURITY*|LICENSE*) DEVDOC=1 ;; esac
  case "$REL" in docs/*|DOCS/*|Docs/*) DEVDOC=1 ;; esac
  COMMENTS=""
  case "$EXT" in .md|.mdx|.txt|.html|.htm) ;; *) COMMENTS='^[0-9]+:[[:space:]]*(//|/\*|\*|#[[:space:]]|#$|<!--)' ;; esac
  return 0
}

excepted() {
  # Websites use the browser's own tooltips, so title-tooltip runs only when the project file says "kind": "app".
  if [ "$1" = "title-tooltip" ]; then
    [ -n "$CONFIG" ] && grep -q '"kind"[[:space:]]*:[[:space:]]*"app"' "$CONFIG" || return 0
  fi
  [ -n "$CONFIG" ] || return 1
  grep -q "\"rule\"[[:space:]]*:[[:space:]]*\"$1\"" "$CONFIG"
}

REPORT=""
add() { # id label pattern [exclude pattern]
  excepted "$1" && return
  local hits
  if [ -n "$4" ]; then
    hits="$(grep -nE -- "$3" "$FILE" 2>/dev/null | grep -viE -- "$4" | head -5 | cut -c1-130)"
  else
    hits="$(grep -nE -- "$3" "$FILE" 2>/dev/null | head -5 | cut -c1-130)"
  fi
  [ -n "$hits" ] && REPORT="$REPORT
  [$1] $2
$(printf '%s\n' "$hits" | sed 's/^/    line /')"
}
add_heading() { # id label pattern (only on heading lines)
  excepted "$1" && return
  local hits
  hits="$(grep -nE -- "$HEADING" "$FILE" 2>/dev/null | grep -E -- "$3" | head -5 | cut -c1-130)"
  [ -n "$hits" ] && REPORT="$REPORT
  [$1] $2
$(printf '%s\n' "$hits" | sed 's/^/    line /')"
}

gate_checks() {
  if [ "$BASE" != "package.json" ] && [ "$DEVDOC" -eq 0 ]; then
    add dash "Em or en dash used as a dash (Section 7)" "$EM|[[:space:]]$EN[[:space:]]" "$COMMENTS"
    add separator "Separator character between inline items (Section 7)" "$SEP" "$COMMENTS"
  fi
  if [ "$CODE" -eq 1 ]; then
    add banned-font "Banned font (Section 2, see typography.md)" "$CTX.*(^|[^A-Za-z])$FONTS([^A-Za-z]|$)|(^|[^A-Za-z])$FONTS([^A-Za-z]|$).*$CTX"
    add encoded-asset "Encoded image or font, or pasted icon drawing data (Section 4)" "data:(image|font|audio|video|application/(font|x-font|octet-stream))[^,[:space:]\"')]*[;,]|<path[^>]*[[:space:]]d[[:space:]]*=[[:space:]]*[{]?[[:space:]]*[\"'][^\"']{60,}"
  fi
  case "$EXT" in
    .md|.html|.htm|.jsx|.tsx|.vue|.svelte|.astro|.mdx|.js|.ts|.mjs|.cjs)
      [ "$DEVDOC" -eq 0 ] && add_heading vague-title "Vague or dramatic section title (Section 7, see titles-and-headings.md)" "$VAGUE" ;;
  esac
}

flag_checks() {
  # Invisible characters, for every text file. Needs grep -P; skipped quietly where it isn't available.
  if [ "$ENVFILE" -eq 0 ] && [ "$BASE" != "package.json" ] && ! excepted invisible-char \
     && printf 'a' | LC_ALL=C.UTF-8 grep -qP 'a' 2>/dev/null; then
    E='\x{1F000}-\x{1FAFF}\x{2600}-\x{27BF}\x{FE0F}'
    hits="$(LC_ALL=C.UTF-8 grep -nP -- "[\x{200B}\x{200C}\x{2060}-\x{2064}\x{180E}\x{202A}-\x{202E}\x{2066}-\x{2069}]|(?<!^)\x{FEFF}|(?<![$E])\x{200D}|\x{200D}(?![$E])|(?<![\x{1F3F4}\x{E0020}-\x{E007F}])[\x{E0000}-\x{E007F}]" "$FILE" 2>/dev/null | head -5 | cut -c1-130)"
    [ -n "$hits" ] && REPORT="$REPORT
  [invisible-char] Invisible character (zero-width, direction override, or tag character); remove it (Section 7)
$(printf '%s\n' "$hits" | sed 's/^/    line /')"
  fi
  if [ "$CODE" -eq 1 ]; then
    add shadow "Shadow (Section 1 bans all shadows; draw focus rings with outline, not box-shadow)" "(box|text)-shadow[[:space:]]*:[[:space:]]*[^n[:space:]]|drop-shadow\(|(boxShadow|textShadow)[[:space:]]*:|(class|className)[[:space:]]*=.*(^|[[:space:]\"'\`:])(drop-|text-)?shadow(-(sm|md|lg|xl|2xl|inner|xs|2xs)|[[:space:]\"'\`])|(class|className)[[:space:]]*=[[:space:]]*[{]?[\"'\`][^\"'\`]*(^|[[:space:]\"'\`:])ring(-[1-9][0-9]*|-inset|-[a-z]+-[0-9]{2,3})?([[:space:]\"'\`]|$)"
    add gradient "Gradient (Section 1 bans gradients; allowed for the landing page background, soft overlays on images, and loaders)" "(linear|radial|conic)-gradient\(|bg-(gradient|linear|radial|conic)-" "skeleton|shimmer|loader|loading|spinner"
    add icon-set "Banned icon source: Lucide, or a paid Font Awesome style, package, or Kit (Section 4)" "(from|require\(|import\(?)[[:space:]]*['\"](lucide|@lucide/|react-icons/lu|@fortawesome/(pro|sharp|duotone|sharp-duotone)-)|(src|href)[[:space:]]*=[[:space:]]*['\"][^'\"]*(unpkg|jsdelivr|cdnjs)[^'\"]*lucide|kit\.fontawesome\.com/|(^|[[:space:]\"'\`])fa-(light|thin|duotone|sharp|sharp-duotone|jelly|slab|chisel|etch|graphite|notdog|whiteboard|thumbprint|mosaic|pixel|utility|vellum)([[:space:]\"'\`]|$)"
    add font-stream "Font streamed from a font service; self-host every font file (Section 2)" "fonts\.googleapis\.com|fonts\.gstatic\.com|fonts\.bunny\.net|use\.typekit\.net|p\.typekit\.net|api\.fontshare\.com|fast\.fonts\.net|cloud\.typography\.com"
    add icon-bundle "Full icon stylesheet, icon webfont, or CDN copy (Section 4)" "font-?awesome[^\"'[:space:]]*/(css/)?all(\.min)?\.css|cdnjs\.cloudflare\.com/ajax/libs/font-awesome|cdn\.jsdelivr\.net/npm/@fortawesome|unpkg\.com/@fortawesome|use\.fontawesome\.com|@tabler/icons-webfont|(cdn\.jsdelivr\.net|unpkg\.com)/(npm/)?(@tabler/icons|@solar-icons|@iconify-json/solar)|api\.iconify\.design/solar|code\.iconify\.design"
    add zoom-disabled "Zoom disabled (Section 13)" "user-scalable[[:space:]]*=[[:space:]]*(no|0)|maximum-scale[[:space:]]*=[[:space:]]*1([^0-9.]|$)|userScalable[[:space:]]*:[[:space:]]*false"
    add unsafe-html "Raw HTML or eval (Section 11)" "dangerouslySetInnerHTML|\.(inner|outer)HTML[[:space:]]*=[^=]|v-html[[:space:]]*=|\{@html |set:html[[:space:]]*=|(^|[^A-Za-z0-9_.])eval[[:space:]]*\(|new[[:space:]]+Function[[:space:]]*\("
    add sensitive-storage "Sensitive data in browser storage (Section 11)" "(localStorage|sessionStorage)\.setItem\([[:space:]]*['\"\`][^'\"\`]*([Tt]oken|[Aa]uth|[Ss]ession|[Jj]wt|[Uu]ser|[Ee]mail|[Pp]assword|[Ss]ecret|[Rr]efresh)"
    add number-input "type=number on a digit-only field (Section 6)" "type[[:space:]]*=[[:space:]]*[{]?[[:space:]]*['\"\`]number['\"\`].*(zip|postal|phone|tel|mobile|card|cc-|cvc|cvv|otp|one-time-code|pin|code)|(zip|postal|phone|tel|mobile|card|cc-|cvc|cvv|otp|one-time-code|pin|code).*type[[:space:]]*=[[:space:]]*[{]?[[:space:]]*['\"\`]number['\"\`]"
    add csp-unsafe "'unsafe-inline' or 'unsafe-eval' for scripts (Section 11)" "script-src[^;]*'unsafe-(inline|eval)'"
    if ! excepted uneven-spacing; then
      hits="$(awk '
        function chk(s,   seen, n, tok, pre, rest, side, val, k, p, o, i, ctx) {
          ctx = (s ~ /class(Name)?[ \t]*=|:class[ \t]*=|class:|@apply|cn\(|clsx\(|cva\(|tw`|twMerge\(/)
          if (ctx) {
            split("", seen); rest = s
            while (match(rest, /(^|[ \t"\047`{(,])([A-Za-z0-9_-]+:)*-?(pt|pb|pl|pr|ps|pe|mt|mb|ml|mr|ms|me|gap-x|gap-y)-[A-Za-z0-9_.%\/\[\]-]+/)) {
              tok = substr(rest, RSTART, RLENGTH); rest = substr(rest, RSTART + RLENGTH)
              if (tok ~ /^[ \t"\047`{(,]/) tok = substr(tok, 2)
              pre = ""; while (match(tok, /^[A-Za-z0-9_-]+:/)) { pre = pre substr(tok, 1, RLENGTH); tok = substr(tok, RLENGTH + 1) }
              sub(/^-/, "", tok)
              if (tok ~ /^gap-[xy]-/) { side = substr(tok, 1, 5); val = substr(tok, 7) } else { side = substr(tok, 1, 2); val = substr(tok, 4) }
              seen[pre "|" side] = val
            }
            for (k in seen) {
              split(k, p, "|"); o = ""
              if (p[2] == "pt") o = "pb"; else if (p[2] == "pl") o = "pr"; else if (p[2] == "ps") o = "pe"
              else if (p[2] == "mt") o = "mb"; else if (p[2] == "ml") o = "mr"; else if (p[2] == "ms") o = "me"; else if (p[2] == "gap-x") o = "gap-y"
              if (o != "" && ((p[1] "|" o) in seen) && seen[p[1] "|" o] != seen[k] && seen[k] != "auto" && seen[p[1] "|" o] != "auto") return 1
            }
          }
          rest = s
          while (match(rest, /(^|[ \t{;"\047])([Pp][Aa][Dd][Dd][Ii][Nn][Gg]|[Mm][Aa][Rr][Gg][Ii][Nn]|[Gg][Aa][Pp])[ \t]*:[ \t]*["\047]?[^;"\047}]+/)) {
            tok = substr(rest, RSTART, RLENGTH); rest = substr(rest, RSTART + RLENGTH)
            k = tolower(tok); sub(/^[ \t{;"\047]/, "", k)
            prop = k; sub(/[ \t]*:.*/, "", prop)
            sub(/^[a-z]+[ \t]*:[ \t]*["\047]?/, "", k)
            gsub(/!important/, "", k); sub(/^[ \t]+/, "", k); sub(/[ \t]+$/, "", k)
            n = split(k, v, /[ \t]+/)
            skip = 0; for (i = 1; i <= n; i++) if (v[i] == "auto" || v[i] ~ /^var\(|calc\(/) skip = 1
            if (skip) continue
            if (prop == "gap") { if (n == 2 && v[1] != v[2]) return 1; continue }
            if (n == 3 && v[1] != v[3]) return 1
            if (n == 4 && (v[1] != v[3] || v[2] != v[4])) return 1
          }
          return 0
        }
        chk($0) { print NR ": " substr($0, 1, 120) }
      ' "$FILE" 2>/dev/null | head -5)"
      [ -n "$hits" ] && REPORT="$REPORT
  [uneven-spacing] Uneven spacing: top and bottom, left and right, or horizontal and vertical gaps differ (Section 3)
$(printf '%s\n' "$hits" | sed 's/^/    line /')"
    fi
    add transition-all "transition: all animates unintended properties (Section 5)" "transition(-property)?[[:space:]]*:[[:space:]]*all([^A-Za-z-]|$)|(^|[[:space:]\"'\`])transition-all([[:space:]\"'\`]|$)"
    add outline-removed "Focus outline removed; needs a visible :focus-visible replacement (Section 9)" "outline[[:space:]]*:[[:space:]]*(none|0)([^0-9.]|$)|(^|[[:space:]\"'\`:])outline-none([[:space:]\"'\`]|$)"
  fi
  if [ "$CODE" -eq 1 ] || [ "$ENVFILE" -eq 1 ]; then
    add public-secret "Secret exposed to the frontend; keep it on the server and read it at runtime (Section 11)" "(NEXT_PUBLIC|VITE|EXPO_PUBLIC|REACT_APP|NUXT_PUBLIC|PUBLIC|GATSBY|VUE_APP)_[A-Z0-9_]*(SECRET|PRIVATE|SERVICE_ROLE|PASSWORD|TOKEN|API_KEY|ACCESS_KEY|_KEY)([^A-Za-z0-9_]|$)|(sk|rk)_(live|test)_[A-Za-z0-9]{8,}|sb_secret_[A-Za-z0-9_-]{8,}|AKIA[0-9A-Z]{16}|-----BEGIN (RSA |EC )?PRIVATE KEY-----" "(NEXT_PUBLIC|VITE|EXPO_PUBLIC|REACT_APP|NUXT_PUBLIC|PUBLIC|GATSBY|VUE_APP)_[A-Z0-9_]*(ANON|PUBLISHABLE|PUBLIC_KEY|SITE_KEY|MEASUREMENT_ID|CLIENT_ID|FIREBASE_API_KEY|MAPS_API_KEY|MAPBOX)"
  fi
  case "$EXT" in
    .html|.htm|.jsx|.tsx|.vue|.svelte|.astro|.mdx|.js|.ts|.mjs|.cjs)
      if ! excepted unicode-icon; then
        hits="$(grep -nE -- "<(button|a|Button|IconButton|Link|NavLink)([[:space:]>]|$)|role[[:space:]]*=[[:space:]]*[\"']button[\"']" "$FILE" 2>/dev/null \
          | grep -E -- "[>}][^<]*(✓|✔|✕|✖|✗|✘|×|←|↑|→|↓|➔|➜|➤|▲|▶|►|▼|◀|☰|⋮|⋯)" | head -5 | cut -c1-130)"
        [ -n "$hits" ] && REPORT="$REPORT
  [unicode-icon] Unicode character used as an icon in a control; use the icon set instead (Section 4)
$(printf '%s\n' "$hits" | sed 's/^/    line /')"
      fi ;;
  esac
  # pastel-card: tinted card backgrounds (Tailwind classes on card-like boxes, and CSS rules for cards).
  case "$EXT" in
    .html|.htm|.css|.scss|.sass|.less|.js|.jsx|.ts|.tsx|.mjs|.cjs|.vue|.svelte|.astro|.mdx)
      if ! excepted pastel-card; then
        hits="$(awk '
          function hexval(c) { return index("0123456789abcdef", c) - 1 }
          function pastel(h,   r, g, b, mx, mn) {
            h = tolower(h)
            if (length(h) == 3) h = substr(h,1,1) substr(h,1,1) substr(h,2,1) substr(h,2,1) substr(h,3,1) substr(h,3,1)
            r = hexval(substr(h,1,1)) * 16 + hexval(substr(h,2,1))
            g = hexval(substr(h,3,1)) * 16 + hexval(substr(h,4,1))
            b = hexval(substr(h,5,1)) * 16 + hexval(substr(h,6,1))
            mx = r; if (g > mx) mx = g; if (b > mx) mx = b
            mn = r; if (g < mn) mn = g; if (b < mn) mn = b
            return ((mx + mn) / 510 > 0.85 && mx - mn >= 10)
          }
          {
            line = $0
            if (length(line) > 2000) next
            found = 0
            if (line ~ /class(Name)?[ \t]*=|:class[ \t]*=|class:|@apply|cn\(|clsx\(|cva\(|tw`|twMerge\(/ \
                && line ~ /(^|[ \t"\047`{])rounded(-(sm|md|lg|xl|2xl|3xl))?($|[ \t"\047`}])/ \
                && line ~ /(^|[ \t"\047`{])(border(-[0-9])?|p[xy]?-[0-9.]+|shadow(-[a-z]+)?)($|[ \t"\047`}])/) {
              rest = line
              while (match(rest, /(^|[ \t"\047`{])bg-(red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(50|100|200)(\/[0-9]+)?($|[ \t"\047`}])/)) { found = 1; break }
              rest = line
              while (match(rest, /(^|[ \t"\047`{])bg-\[#([0-9a-fA-F][0-9a-fA-F][0-9a-fA-F]([0-9a-fA-F][0-9a-fA-F][0-9a-fA-F])?)\]($|[ \t"\047`}])/)) {
                tok = substr(rest, RSTART, RLENGTH); rest = substr(rest, RSTART + RLENGTH - 1)
                h = tok; sub(/.*bg-\[#/, "", h); sub(/\].*/, "", h)
                if (pastel(h)) found = 1
              }
            }
            bpos = 0
            for (i = length(line); i > 0; i--) if (substr(line, i, 1) == "{") { bpos = i; break }
            if (bpos > 0) { s = substr(line, 1, bpos - 1); gsub(/^[ \t]+|[ \t]+$/, "", s); if (s != "") sel = s }
            if (tolower(sel) ~ /card/ && match(line, /[Bb][Aa][Cc][Kk][Gg][Rr][Oo][Uu][Nn][Dd](-[Cc][Oo][Ll][Oo][Rr])?[ \t]*:[ \t]*#[0-9a-fA-F][0-9a-fA-F][0-9a-fA-F]([0-9a-fA-F][0-9a-fA-F][0-9a-fA-F])?([^0-9a-fA-F]|$)/)) {
              h = substr(line, RSTART, RLENGTH); sub(/.*#/, "", h); sub(/[^0-9a-fA-F].*$/, "", h)
              if (length(h) == 3 || length(h) == 6) if (pastel(h)) found = 1
            }
            if (index(line, "}") > 0) sel = ""
            if (found) print NR ":" line
          }' "$FILE" 2>/dev/null | head -5 | cut -c1-130)"
        [ -n "$hits" ] && REPORT="$REPORT
  [pastel-card] Pastel or tinted card background; cards use the page background or a neutral (Section 1)
$(printf '%s\n' "$hits" | sed 's/^/    line /')"
      fi
      if ! excepted temporary-content; then
        hits="$(grep -nE -- 'app-standards:[[:space:]]*temporary' "$FILE" 2>/dev/null | head -5 | cut -c1-130)"
        [ -n "$hits" ] && REPORT="$REPORT
  [temporary-content] Temporary value still in the project; replace it before launch (Section 7)
$(printf '%s\n' "$hits" | sed 's/^/    line /')"
      fi ;;
  esac
  # not-contrast: "X, not Y" and "X beats Y" lines in page text.
  case "$EXT" in
    .md|.mdx|.txt|.html|.htm|.jsx|.tsx|.vue|.svelte|.astro)
      if [ "$DEVDOC" -eq 0 ] && ! excepted not-contrast; then
        hits="$(awk -v ext="$EXT" '
          function bad(s) {
            gsub(/\342\200\231/, "\047", s); gsub(/^[ \t]+|[ \t]+$/, "", s)
            if (s == "") return 0
            if (s ~ /[A-Za-z\047"]+,[ \t]+not[ \t]+(a |an |the )?[A-Za-z]/) return 1
            if (s ~ /(^|[.!?][ \t]+)[A-Z][A-Za-z0-9_\047-]*([ \t]+[A-Za-z0-9_\047-]+)?([ \t]+[A-Za-z0-9_\047-]+)?[ \t]+beats[ \t]+[A-Za-z0-9_\047-]+([ \t]+[A-Za-z0-9_\047-]+)?([ \t]+[A-Za-z0-9_\047-]+)?[ \t]*[.!]?[ \t]*$/) return 1
            return 0
          }
          {
            line = $0
            if (length(line) > 2000) next
            md = (ext == ".md" || ext == ".mdx" || ext == ".txt")
            if (md && line ~ /^[ \t]*```/) { fence = !fence; next }
            if (fence || (md && line ~ /^    /)) next
            if (!md && line ~ /^[ \t]*(\/\/|\/\*|\*|#([ \t]|$)|<!--)/) next
            hit = 0
            if (md) { s = line; gsub(/`[^`]*`/, " ", s); hit = bad(s) }
            else {
              rest = line
              while (!hit && match(rest, />[^<>{}]+</)) { hit = bad(substr(rest, RSTART + 1, RLENGTH - 2)); rest = substr(rest, RSTART + RLENGTH - 1) }
              if (!hit && line !~ /[<>{}();=]/) hit = bad(line)
            }
            if (hit) print NR ":" line
          }' "$FILE" 2>/dev/null | head -5 | cut -c1-130)"
        [ -n "$hits" ] && REPORT="$REPORT
  [not-contrast] \"X, not Y\" or \"X beats Y\" line in page text; state the point directly (Section 7)
$(printf '%s\n' "$hits" | sed 's/^/    line /')"
      fi ;;
  esac
  case "$EXT" in
    .html|.htm|.css|.scss|.sass|.less|.js|.jsx|.ts|.tsx|.mjs|.cjs|.vue|.svelte|.astro|.mdx)
      if ! excepted input-font-size; then
        hits="$( {
          awk '{
            line = $0
            if (length(line) > 2000) next
            b = 0
            for (i = length(line); i > 0; i--) if (substr(line, i, 1) == "{") { b = i; break }
            if (b > 0) { s = substr(line, 1, b - 1); gsub(/^[ \t]+|[ \t]+$/, "", s); if (s != "") sel = s }
            if (tolower(sel) ~ /(^|[^a-z0-9_-])(input|textarea|select)([^a-z0-9_-]|$)/) {
              l = tolower(line)
              if (match(l, /font-size[ \t]*:[ \t]*[0-9]*\.?[0-9]+(px|rem|em)/)) {
                t = substr(l, RSTART, RLENGTH); sub(/font-size[ \t]*:[ \t]*/, "", t)
                u = t; sub(/^[0-9]*\.?[0-9]+/, "", u); v = t; sub(/(px|rem|em)$/, "", v); v = v + 0
                if ((u == "px" && v < 16) || (u != "px" && v < 1)) print NR ":" line
              }
            }
            if (index(line, "}") > 0) sel = ""
          }' "$FILE" 2>/dev/null
          grep -nE -- '<(input|textarea|select|Input|Textarea|Select)([^A-Za-z0-9_]|$)' "$FILE" 2>/dev/null \
            | awk '{
                rest = $0; found = 0
                while (match(rest, /(^|[ \t"\047`{])(text-xs|text-sm|text-\[[0-9]*\.?[0-9]+px\])($|[ \t"\047`}])/)) {
                  tok = substr(rest, RSTART, RLENGTH); rest = substr(rest, RSTART + RLENGTH - 1)
                  if (tok ~ /text-\[/) { v = tok; sub(/.*text-\[/, "", v); sub(/px\].*/, "", v); if (v + 0 < 16) found = 1 } else found = 1
                }
                if (found) print
              }'
        } | sort -t: -k1,1n -u | head -5 | cut -c1-130)"
        [ -n "$hits" ] && REPORT="$REPORT
  [input-font-size] Input text smaller than 16px; iPhones zoom the page on focus (Section 6)
$(printf '%s\n' "$hits" | sed 's/^/    line /')"
      fi ;;
  esac
  case "$EXT" in
    .html|.htm|.jsx|.tsx|.vue|.svelte|.astro|.mdx|.js|.ts|.mjs|.cjs)
      if ! excepted button-ellipsis; then
        hits="$(grep -nE -- "<(button|Button)([[:space:]>]|$)|role[[:space:]]*=[[:space:]]*[\"']button[\"']" "$FILE" 2>/dev/null \
          | grep -E -- "[>}][^<>{}]*(…|\.\.\.)[[:space:]]*(<|$)" | head -5 | cut -c1-130)"
        [ -n "$hits" ] && REPORT="$REPORT
  [button-ellipsis] Button label ending with an ellipsis (Section 7)
$(printf '%s\n' "$hits" | sed 's/^/    line /')"
      fi ;;
  esac
  case "$EXT" in
    .html|.htm|.jsx|.tsx|.vue|.svelte|.astro|.mdx|.js|.ts|.mjs|.cjs)
      if ! excepted title-tooltip; then
        hits="$(grep -nE -- "<[A-Za-z][A-Za-z0-9.-]*[^>]*[[:space:]]title[[:space:]]*=[[:space:]]*[\"'{]" "$FILE" 2>/dev/null \
          | grep -vE -- "<(title|abbr|iframe|link|frame|style|meta|svg|html|head|input)([[:space:]>/]|$)" | head -5 | cut -c1-130)"
        [ -n "$hits" ] && REPORT="$REPORT
  [title-tooltip] HTML title attribute used as a tooltip (Section 15)
$(printf '%s\n' "$hits" | sed 's/^/    line /')"
      fi ;;
  esac
  if [ "$BASE" = "package.json" ]; then
    add icon-set "Banned icon source: Lucide, or a paid Font Awesome package or Kit (Section 4)" "\"(lucide[a-z-]*|@lucide/[a-z-]+|@fortawesome/(pro|sharp|duotone|sharp-duotone)-[a-z-]+|@awesome\.me/kit-[a-z0-9-]+)\"[[:space:]]*:"
  fi
  if [ "$BASE" = "vercel.json" ] && ! excepted vercel-config; then
    local v=""
    grep -q '"\$schema"' "$FILE" || v="$v
    line 1: Add \"\$schema\": \"https://openapi.vercel.sh/vercel.json\""
    local legacy
    legacy="$(grep -nE '^[[:space:]]{0,4}"(name|version|alias|builds)"[[:space:]]*:' "$FILE" | head -4)"
    [ -n "$legacy" ] && v="$v
$(printf '%s\n' "$legacy" | sed 's/^/    line /;s/$/ (legacy property)/')"
    [ -n "$v" ] && REPORT="$REPORT
  [vercel-config] vercel.json problem that can stop deployment (Section 13)$v"
  fi
}

if [ "$MODE" = "--stop" ]; then
  # An Antigravity subagent finishing is not the end of the user's turn.
  if [ "$PLATFORM" = antigravity ]; then
    ROOT_ID="$(json_str rootConversationId)"; CONV_ID="$(json_str conversationId)"
    [ -n "$ROOT_ID" ] && [ -n "$CONV_ID" ] && [ "$ROOT_ID" != "$CONV_ID" ] && done_quiet
  fi
  [ -f "$STATE_FILES" ] || done_quiet
  ALL=""
  while IFS= read -r f; do
    [ -z "$f" ] && continue
    prepare "$f" || continue
    REPORT=""
    gate_checks
    [ -n "$REPORT" ] && ALL="$ALL
${FILE#$ROOT/}$REPORT"
  done < "$STATE_FILES"
  BLOCKS="$(cat "$STATE_BLOCKS" 2>/dev/null || echo 0)"
  if [ -z "$ALL" ] || [ "$BLOCKS" -ge 2 ]; then
    rm -f "$STATE_FILES" "$STATE_BLOCKS"
    done_quiet
  fi
  BLOCKS=$((BLOCKS + 1))
  printf '%s' "$BLOCKS" > "$STATE_BLOCKS"
  if [ "$BLOCKS" -ge 2 ]; then
    TAIL='This is the final check for this turn. Fix what you can; anything left open goes under "Notes" in the delivery summary, or is recorded as an exception in .app-standards.json if the user explicitly approved it.'
  else
    TAIL='Fix each one, or record it as an exception in .app-standards.json if the user explicitly approved it.'
  fi
  MSG="app-standards end-of-turn check: files changed in this turn still break rules that must be fixed before finishing (dashes, separator characters, banned fonts, encoded images or pasted icon drawings, and vague section titles).$ALL
$TAIL"
  case "$PLATFORM" in
    cursor) printf '{"followup_message":"%s"}\n' "$(json_escape "$MSG")" ;;
    antigravity) printf '{"decision":"continue","reason":"%s"}\n' "$(json_escape "$MSG")" ;;
    *) printf '{"decision":"block","reason":"%s"}\n' "$(json_escape "$MSG")" ;;
  esac
  exit 0
fi

# Hook mode: Claude, Grok, Antigravity, and Cursor send one file path; Codex sends the patch text of an apply_patch edit.
TARGETS="$(json_str file_path)"
[ -z "$TARGETS" ] && TARGETS="$(json_str target_file)"
[ -z "$TARGETS" ] && [ "$PLATFORM" = antigravity ] && TARGETS="$(json_str Path)"
[ -z "$TARGETS" ] && [ "$PLATFORM" = antigravity ] && TARGETS="$(json_str TargetFile)"
if [ -z "$TARGETS" ]; then
  TARGETS="$(printf '%s' "$INPUT" | grep -oE '\*\*\* (Add File|Update File|Move to): [^\\"]+' | sed -E 's/^\*\*\* (Add File|Update File|Move to): //; s/[[:space:]]+$//' | awk '!seen[$0]++')"
fi
[ -z "$TARGETS" ] && done_quiet
COUNT="$(printf '%s\n' "$TARGETS" | grep -c .)"
ALL=""
while IFS= read -r T; do
  [ -z "$T" ] && continue
  prepare "$T" || continue
  mkdir -p "$STATE_DIR" 2>/dev/null && { grep -qxF "$FILE" "$STATE_FILES" 2>/dev/null || printf '%s\n' "$FILE" >> "$STATE_FILES"; }
  REPORT=""
  gate_checks
  flag_checks
  [ -n "$REPORT" ] && ALL="${ALL:+$ALL

}${FILE#$ROOT/}$REPORT"
done <<EOF
$TARGETS
EOF
[ -z "$ALL" ] && done_quiet
WHAT="file"; [ "$COUNT" -gt 1 ] && WHAT="files"
MSG="app-standards lint found possible rule violations in the $WHAT just edited.
$ALL
These are flags, not blocks. Each one is either fixed, or recorded as an exception in .app-standards.json if the user explicitly approved it."
if [ "$PLATFORM" = cursor ]; then
  printf '{"additional_context":"%s"}\n' "$(json_escape "$MSG")"
  exit 0
fi
if [ "$PLATFORM" = antigravity ]; then
  # Antigravity can only replace the tool's output, so the findings go after it. The output stays in its JSON-escaped
  # form. Versions that don't send it (before App 2.38 and CLI 1.5.22) get no message, so the output is never wiped.
  RESULT_FIELD="$(printf '%s' "$INPUT" | grep -oE '"result"[[:space:]]*:[[:space:]]*"(\\.|[^"\\])*"' | head -1)"
  [ -z "$RESULT_FIELD" ] && done_quiet
  RESULT="$(printf '%s' "$RESULT_FIELD" | sed -E 's/^"result"[[:space:]]*:[[:space:]]*"//; s/"$//')"
  [ -n "$RESULT" ] && RESULT="$RESULT\\n\\n"
  printf '{"overwriteResult":"%s%s"}\n' "$RESULT" "$(json_escape "$MSG")"
  exit 0
fi
printf '{"hookSpecificOutput":{"hookEventName":"PostToolUse","additionalContext":"%s"}}\n' "$(json_escape "$MSG")"
exit 0
