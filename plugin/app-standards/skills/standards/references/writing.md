# Writing

Read this before writing any content, labels, messages, or emails. These rules apply to content in the site or app: visible content, email templates, and legal pages. They don't apply to changelogs, dev logs, READMEs, commit messages, code comments, or developer docs unless the user asks, nor to the delivery summary or chat messages after the build.

## Lists, Case, and Punctuation
- Use the Oxford comma before the last item in a list of three or more ("red, white, and blue"), unless the user says otherwise.
- Use title case for footer section titles and navbar labels ("About Us," "Help Center"). Other titles keep their normal case.
- Titles use proper punctuation, including apostrophes and question marks ("What's Included in the Pro Plan?").

## Links and Buttons
- Actions and next steps use buttons, not links inside a sentence, unless two or three buttons already sit below that text.
- Long-form text (articles, documentation, legal pages, and help content) may still link to other pages within sentences.

## Quotes and Language
- Visible text uses curly quotes and apostrophes (“ ” ‘ ’). Code, attribute values, and data keep straight quotes.
- An apostrophe at the start of a shortened word or year curves the same way as in "don’t": ’90s, ’til, rock ’n’ roll. Automatic tools often turn it into an opening quote (‘90s), so check these by hand.
- Button labels never end with an ellipsis, including buttons that open a file picker or dialog: "Import file," never "Import file…" or "Upload…".
- Use the real ellipsis character (…) instead of three periods, and the multiplication sign (×) in dimensions and multipliers (1920 × 1080, 2× speed) instead of the letter x.
- Mark brand names, product names, code, and technical identifiers with `translate="no"` so browser translation leaves them unchanged.

## Punctuation
- No em dashes, en dashes used as dashes, or spaced hyphens used as dashes. Use commas, colons, periods, or parentheses instead. The one exception is the spaced hyphen in page titles ("Site Name - Page Name").
- No separator characters between inline items: no middle dot (·), bullet (•), dot operator (⋅), or vertical bar (|), including their HTML entities (`&middot;`, `&bull;`). Instead of "5 min read · March 4," use spacing between separate elements, separate lines, or a divider drawn with CSS.
- No half-sentences or sentence fragments for emphasis.

## Calls to Action and Buttons
Every call to action, button, and instruction names the action or the outcome.

**Good:** "Create account," "Download the report," "Book a 30-minute call," "Retry upload," "Save and continue," "Next: Choose your workspace," "Skip for now."

**Banned:** "Get Started," "Learn More," "Click Here," "Submit," "Continue" (without context), "Explore."

**Exception:** provider sign-in buttons use the provider's required wording (such as "Continue with Google").

## Messages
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

## Articles and Long-Form Content
These apply to articles, blog posts, guides, and documentation.
- Show a byline with the real author's name, only when the user names one. Never invent authors or credentials.
- Show the published date, and a "last updated" date whenever the content is revised.
- Add a table of contents to articles with 5 or more sections, or over about 1,500 words.
- The main topic appears naturally in the title, the H1, and the first paragraph. Never repeat keywords to stuff them in.
- Keep it readable: sentences averaging about 15 to 20 words, and paragraphs of 2 to 4 sentences.
- Link factual claims to their sources.
- Length comes from the topic, never from a word count target (see Content Volume).

## Phrasing Patterns to Avoid
- No "X, not Y" contrasts ("Built for teams, not individuals") and no "X beats Y" lines ("Simple beats clever"). State the point directly.
- No strings of short sentences or fragments ("Fast. Simple. Secure.") where a list, cards, or a visual would explain it better.
- No instructions split into several short sentences when one sentence would do.

## Section Titles
Section titles describe the actual content, ideally as a specific statement or a "how" or "what" question about it.

**Good:** "How billing works," "What's included in the Pro plan," "Plans and pricing," "Setting up your first project."

**Banned:** "Why it matters," "Why it helps," "Why this matters," "The problem," "The solution," "The bottom line," "Under the hood," "What makes us different," "Here's the thing," "The big picture," "The magic," "Behind the scenes," "Let's dive in," and other titles that could sit above any content.

## Truthfulness
- All content must be truthful about the site.
- No fake reviews, testimonials, user counts, client logos, statistics, or other unsupported claims.
- When real content isn't available, use clearly marked placeholders (such as "[Customer quote]"), and list every one under "Open content placeholders" in the delivery summary.
- Never use placeholders in public machine-readable data (JSON-LD, Open Graph, security.txt). Leave unconfirmed fields out.

## Clichés
Never use these or close variations.

**Verbs:** unlock, elevate, supercharge, empower, unleash, harness, leverage, revolutionize, transform, streamline, delve, dive in.

**Adjectives:** seamless, effortless, cutting-edge, next-level, game-changing, best-in-class, world-class, robust, powerful, intuitive.

**Phrases:** "In today's fast-paced world," "It's not just X, it's Y," "Whether you're X or Y," "Look no further," "Say goodbye to X," "Take X to the next level," "The future of X," "Designed with you in mind," "Your all-in-one X," "Imagine a world where," "At the heart of," "Ready to X?"
