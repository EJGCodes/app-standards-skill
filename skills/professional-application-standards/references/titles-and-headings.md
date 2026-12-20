# Titles and Headings

Read this before writing or styling any page title, section heading, card title, or the text around them.

## Length and Fit
- A title (page, section, card, or navbar label) fits on one line on typical displays.
- On small displays (under 768 px), a title may wrap to two lines at most. Never three.
- Never cut a title off with an ellipsis.
- Section and card titles are 2 to 4 words. Hero headlines may run up to 9 words.
- Titles state plainly what follows. No exaggerated adjectives ("revolutionary," "ultimate," "seamless") and no corporate jargon that makes something sound bigger than it is.
  - Test for an exaggerated adjective: removing it changes no fact the title states, and it only makes the thing sound bigger.
  - Test for corporate jargon: the word or phrase could describe almost any product ("solutions," "next-generation," "empower," "leverage"), or would need explaining to someone outside the industry.
- Shrink title sizes slightly on small screens with `clamp()`.
- Titles that come from users or data (a long product name) may wrap to two lines inside cards, and the card leaves room so nothing overlaps.

## Case and Punctuation
- Use title case for footer section titles and navbar labels ("About Us," "Help Center"). Other titles keep their normal case.
- Titles use proper punctuation, including apostrophes and question marks ("What's Included?").

## Text Around Titles
- Text under a heading only when it adds information found nowhere else on the page, never a summary that repeats the heading.
  - Test for a low-value subtitle: it fails when it repeats the title in other words, or says nothing the page doesn't already say elsewhere.
- No eyebrow labels (small text or tags above a heading), including on timelines and numbered cards.
- No double-accented phrases: at most one word per title may differ in color, size, or rotation, and only by choice, never by default.
- Don't put a low-value subtitle directly under a page title. If the instructions or information are needed at all, they go in their own element or card, separate from the title. Hero sections are the exception: their subtitle is the tagline.
- In apps with a vertical navbar or side menu, nothing appears under the app's title or name in that menu: no subtitle, tagline, or description.
- App screens that act as a welcome screen (a start, sign-in, or first-run screen in an app or web app) never have a tagline under the title. Hero sections on websites keep theirs.
- When supporting text for a section is genuinely helpful, it goes at the bottom of the section, after its content, never at the top under the heading. Hero taglines stay directly under the H1, and empty states keep their short explanation under their heading.
  - Test for helpful: the text tells the reader something they need in order to act, and it isn't stated anywhere else on the page.
- Only complex sections get supporting text at all, such as plan comparisons, multi-step tools, or data with unusual units or terms. Simple forms, simple lists, and plain information pages get none, even when the text would pass the test for helpful.

## Section Titles
Section titles describe the actual content, ideally as a specific statement or a "how" or "what" question about it.

**Good:** "How billing works," "Plans and pricing," "Pro plan features," "Your first project."

**Banned:** "Why it matters," "Why it helps," "Why this matters," "The problem," "The solution," "The bottom line," "Under the hood," "What makes us different," "Here's the thing," "The big picture," "The magic," "Behind the scenes," "Let's dive in," and other titles that could sit above any content.

## Long-Form Pages
- Articles, blog posts, documentation, legal pages, and FAQs are exempt from the 2 to 4 word limit, from turning text into cards, and from moving supporting text to the bottom of a section. Their headings may be as long as the content needs, and an FAQ heading may be the question itself.
- Their headings are still straight and to the point: plain words that say what the section covers, with no jargon, corporate buzzwords, or exaggerated adjectives.

## Browser Tab Titles
- The page title format ("Site Name - Page Name") is in `seo.md`.
