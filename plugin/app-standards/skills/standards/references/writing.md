# Writing

Read this before writing any content, labels, messages, or emails. Titles and headings are in `titles-and-headings.md`, and article rules in `seo.md`. These rules apply to content in the site or app: visible content, email templates, and legal pages. They don't apply to changelogs, dev logs, READMEs, commit messages, code comments, or developer docs unless the user asks, nor to the delivery summary or chat messages after the build.

## Quotes and Language
- Visible text uses curly quotes and apostrophes (“ ” ‘ ’). Code, attribute values, and data keep straight quotes.
- An apostrophe at the start of a shortened word or year curves the same way as in "don’t": ’90s, ’til, rock ’n’ roll. Automatic tools often turn it into an opening quote (‘90s), so check these by hand.
- Use the real ellipsis character (…) instead of three periods, and the multiplication sign (×) in dimensions and multipliers (1920 × 1080, 2× speed) instead of the letter x.
- Mark brand names, product names, code, and technical identifiers with `translate="no"` so browser translation leaves them unchanged.

## Punctuation
- Use the Oxford comma before the last item in a list of three or more ("red, white, and blue"), unless the user says otherwise.
- No em dashes, en dashes used as dashes, or spaced hyphens used as dashes. Use commas, colons, periods, or parentheses instead. The one exception is the spaced hyphen in page titles ("Site Name - Page Name").
- No separator characters between inline items: no middle dot (·), bullet (•), dot operator (⋅), or vertical bar (|), including their HTML entities (`&middot;`, `&bull;`). Instead of "5 min read · March 4," use spacing between separate elements, separate lines, or a divider drawn with CSS.
- No half-sentences or sentence fragments for emphasis.

## Links, Buttons, and Calls to Action
- Actions and next steps use buttons, not links inside a sentence, unless two or three buttons already sit below that text.
- Long-form text (articles, documentation, legal pages, and help content) may still link to other pages within sentences.
- Button labels never end with an ellipsis, including buttons that open a file picker or dialog: "Import file," never "Import file…" or "Upload…".

Every call to action, button, and instruction names the action or the outcome.

**Good:** "Create account," "Download the report," "Book a 30-minute call," "Retry upload," "Save and continue," "Next: Choose your workspace," "Skip for now."

**Banned:** "Get Started," "Learn More," "Click Here," "Submit," "Continue" (without context), "Explore."

**Exception:** provider sign-in buttons use the provider's required wording (such as "Continue with Google").

## Error and Info Messages
- Every info and error message says what happened and the specific next step, in plain language.
- A short, industry-standard opening is allowed even if it is general ("Something went wrong." "Payment declined." "You're offline."), as long as the very next sentence gives the specific cause and the next step. For example: "Something went wrong. Your deployment didn't finish because the build timed out. Retry the deployment, or check the build log."
- Banned: a general message with nothing after it, such as "Something went wrong" or "An error occurred" on its own.
- Write in a positive, problem-solving tone, including errors: focus on what the user can do next, never on blame.
- Any button in a message names its action.
- This applies to errors, notices, toasts, confirmations, and empty states.
- Never show raw error codes or stack traces.
- Exception: sign-in, sign-up, and password reset use the generic messages in `accounts-and-onboarding.md` so they never reveal whether an account exists.

## Content Volume
- Include only as much content in each section as is necessary.
- Choose the number of items from the content, never from habit. A section with 2 or 5 real items stays at 2 or 5.
- Use three items only when the real content has exactly three. Never pad or trim content to reach three.
- Avoid numbers in section titles. Write "The Components," not "The Six Components."
- A number in an introduction must match the number of items that follow.

## Phrasing Patterns to Avoid
- No "X, not Y" contrasts ("Built for teams, not individuals") and no "X beats Y" lines ("Simple beats clever"). State the point directly.
- No strings of short sentences or fragments ("Fast. Simple. Secure.") where a list, cards, or a visual would explain it better.
  - Test: three or more sentences or fragments in a row, each under about six words.
- No instructions split into several short sentences when one sentence would do.
  - Test: the sentences describe one action or one idea, and joining them loses nothing.

## Truthfulness
- All content must be truthful about the site.
- No fake reviews, testimonials, user counts, client logos, statistics, or other unsupported claims, except temporary values the user chose (below).
- Before writing stats, prices, testimonials, customer names or logos, company details, addresses, legal details, or other facts the user hasn't given, ask whether they want temporary values or placeholder text for now (with the question tool where available). When nobody can answer, such as in a scheduled run, use placeholders.
- Placeholders are clearly marked in the content (such as "[Customer quote]").
- Temporary values are realistic sample values for layout and demos. Mark each one in the code with the comment `app-standards: temporary` on the same line or the line above, so they can be found and replaced. Each one is a launch task until it's replaced.
- Never use placeholders or temporary values in public machine-readable data (JSON-LD, Open Graph, security.txt). Leave unconfirmed fields out.
- List every factual claim you wrote under "Content sources" in the delivery summary, marked "from you" (with where it came from, such as a message or a file), "temporary," or "placeholder." Mark every temporary value and placeholder "replace before launch."

## Clichés
Never use these or close variations.

**Verbs:** unlock, elevate, supercharge, empower, unleash, harness, leverage, revolutionize, transform, streamline, delve, dive in.

**Adjectives:** seamless, effortless, cutting-edge, next-level, game-changing, best-in-class, world-class, robust, powerful, intuitive.

**Phrases:** "In today's fast-paced world," "It's not just X, it's Y," "Whether you're X or Y," "Look no further," "Say goodbye to X," "Take X to the next level," "The future of X," "Designed with you in mind," "Your all-in-one X," "Imagine a world where," "At the heart of," "Ready to X?"
