# SEO and Discovery

Read this before building any [Public] page: URLs, page titles and descriptions, crawlability, structured data, sitemaps, link previews, multilingual pages, and articles.

## URLs and Page Organization
- URLs are lowercase, use hyphens, describe the page, and stay shallow (`/guides/pricing`, not `/p?id=82`).
- Never use a trailing slash. 301-redirect any trailing slash URL (`/about/`) to its clean version (`/about`). The home page (`/`) is the only exception.
- Pages never show file extensions (`.html`, `.php`, `.aspx`). Configure the host or framework to serve clean paths, and 301-redirect extension URLs to clean ones.
- Standard machine-readable files and downloads keep their extensions: robots.txt, sitemap.xml, humans.txt, security.txt, site.webmanifest, favicon.ico, RSS feeds, and downloadable files such as PDF invoices.
- Choose www or non-www and 301-redirect the other version.
- Every page has a canonical tag pointing to its own clean URL.
- Moved pages 301-redirect straight to the new address, with no chains.
- Every page is linked from at least one other page.
- Breadcrumbs on pages more than two levels deep, with BreadcrumbList structured data.
- Page titles (the browser tab) follow the format "Site Name - Page Name", with the page name one or two words at most (such as "Acme - Pricing"), so the title fits the tab cleanly. The home page uses the site name alone. Titles stay about 60 characters or fewer; meta descriptions stay about 155 characters or fewer; both are unique per page and describe the page accurately.
- Every page, the home page included, has a meta description of one or two sentences that says what the page offers. It doesn't repeat the page title, list keywords, or open with the site name. `og:description` follows the same rule.

## Crawlability
- Public pages are server-rendered or statically generated.
- Navigation uses real `<a href>` links, never click handlers.
- Important content is in the HTML on page load, not only behind tabs, accordions, or other interactions.
- `noindex` on account, cart, checkout, search results, error pages, and other private or utility pages.
- robots.txt blocks private, account, and admin routes and points to the sitemap.
- Never hide text with CSS (or any other trick) for search engines to read. Content collapsed in tabs and accordions for readers is fine.

## AI Search
- Google's AI features (AI Overviews and AI Mode) use the same ranking and quality systems as regular Search, so the SEO rules here are what make a page eligible for them.
- Don't add `llms.txt` files, AI-specific markup, or Markdown copies for Google, and don't split content into small chunks or rewrite it for AI systems. Google ignores these.
- Add an `llms.txt` file or similar only when the user asks for it for another service that uses it.

## Structured Data (JSON-LD)
Use JSON-LD only, never microdata. Never put placeholder values in structured data, Open Graph tags, or any other machine-readable data. Add a type only when the page actually shows that content:

| Page | Type |
|---|---|
| Home page | Organization or LocalBusiness, WebSite |
| Pages with breadcrumbs | BreadcrumbList |
| Product pages | Product (with Offer) |
| Blog posts and articles | Article or BlogPosting |
| Events | Event |
| Videos | VideoObject |
| Apps and software | SoftwareApplication |
| Recipes | Recipe |

- Every value must match the visible content exactly.
- Leave out unconfirmed fields. Never publish placeholders.
- Review and rating markup only for real reviews shown on the page.
- No FAQPage or HowTo markup for Google: Google no longer shows FAQ rich results (since May 2026) or HowTo rich results. FAQ pages themselves are still fine, and existing markup does no harm.
- Articles and blog posts include `datePublished`, plus `dateModified` once revised, and an `author` only when it is a real person or organization the user named.
- Validate with Google's Rich Results Test and the Schema Markup Validator.

## Multilingual Sites
- Each language has its own URL (such as `/es`).
- Add `hreflang` tags for every language version, plus `x-default`.
- Set the correct `lang` attribute on every page.
- Choose the starting language from the browser's language settings (the `Accept-Language` header on the server, `navigator.languages` in the browser). Never choose it by IP address or location, and always show a visible way to change it.

## Sitemap
- Generated automatically at build time.
- Lists only canonical, indexable URLs, with accurate `lastmod` dates.
- Referenced in robots.txt.
- Over 50,000 URLs: split into multiple sitemaps with a sitemap index.

## Open Graph
**Every [Public] page:**
- `og:title`, `og:description`, `og:url`, `og:type` and `og:site_name`.
- `og:image` at 1200×630 with `og:image:alt`.
- `twitter:card` set to `summary_large_image`.

**The default preview image** (used by every page without its own):
- Made for previews, not taken from the page: the logo or product name and at most one short line, on a plain background in the brand colors or with a product image.
- Readable when shown small: no small text, no screenshot of a whole page, and nothing important near the edges, which some apps crop.
- PNG or JPEG under 5 MB, served from the site with an absolute URL.
- When the user has no images, build it from the logo and brand colors. That's a designed graphic, so the image rules in `icons-and-media.md` still hold.

**Multi-user content sharing apps:** every shareable item (post, profile, listing) gets its own server-rendered tags built from that item's content.
- The preview image is the item's own image. When it has none, use the site's default image.
- When an image is uploaded, crop and resize a copy to 1200×630 on the server for previews, keeping the original untouched.
- Generate custom per-item preview images only when the builder asks for them.

**Privacy:** private, unlisted, deleted, and logged-in-only content never appears in Open Graph tags. Those URLs fall back to generic site tags.

## Articles and Long-Form Content
These apply to articles, blog posts, guides, and documentation.
- Show a byline with the real author's name, only when the user names one. Never invent authors or credentials.
- Show the published date, and a "last updated" date whenever the content is revised.
- Add a table of contents to articles with 5 or more sections, or over about 1,500 words.
- The main topic appears naturally in the title, the H1, and the first paragraph. Never repeat keywords to stuff them in.
- Keep it readable: sentences averaging about 15 to 20 words, and paragraphs of 2 to 4 sentences.
- Link factual claims to their sources.
- Length comes from the topic, never from a word count target (see Content Volume).
