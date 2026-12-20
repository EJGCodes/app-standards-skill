# Web Developer Checklist

Read this before building any [Web] project. It holds the implementation details for the web rules in SKILL.md. URLs, page titles, crawlability, structured data, sitemaps, link previews, and multilingual pages are in `seo.md`. The final section lists tasks only the human builder can do; copy every applicable one into the delivery summary under "Builder launch tasks."

## Link Behavior
- External links always open in a new tab.
- Internal links open in the same tab, except links inside a task (form, checkout, sign-up, settings) that lead to a non-function page (FAQ, help center, legal pages), which open in a new tab so the user keeps their progress.
- Links to non-function pages from the nav, footer, home page, or any other non-task page open in the same tab.
- Every new-tab link has `rel="noopener noreferrer"` and a visible icon with accessible text (such as "opens in a new tab"). Hide the icon in print.
- Link text makes sense out of context (no "here" or "read more").
- Before delivery, crawl every internal and external link with a link checker (lychee or linkinator). Expect zero broken links and zero redirect chains.

## Subdomains
Use subdomains to separate apps and audiences:
- `app.` for the logged-in product, `api.` for the API, `admin.` for admin tools, `status.` for a status page, and `mail.` (or similar) for sending email.

Content placement:
- **Blog:** its own subdomain (`blog.`) once it has enough content to warrant multiple pages. On portfolio and personal sites, the blog is always a folder (`/blog`).
- **Help center:** its own subdomain (`help.`) once it has enough content to warrant multiple pages.
- **Docs:** always a folder (`/docs`).
- Smaller blogs and help sections stay as folders until they grow.

Rules:
- Scope cookies to the exact subdomain that needs them. The cookie consent choice is the exception: store it on the parent domain.
- When the app lives on `app.`, the marketing site's logo always goes home, and its nav shows a "Sign in" link that sends signed-in users straight to their dashboard.
- Each subdomain follows every rule in this skill (headers, robots.txt, error pages).
- The AI cannot create DNS records. Configure the code, and list the DNS steps under Builder launch tasks.

## Language Switching
These apply to native apps as well as websites.
- Start in the device or browser language when the app supports it, and fall back to the default language otherwise.
- Switching language keeps the user on the same page or screen, with their state (scroll position, typed input, and open items) unchanged.
- Save the choice on the account when signed in, and in an essential preference cookie (or the app's settings in native apps) otherwise. The saved choice wins over the device language from then on.
- Dates, times, numbers, and currency follow the chosen language's formats.
- Right-to-left languages (such as Arabic and Hebrew) flip the layout with `dir="rtl"` and logical CSS properties (`margin-inline-start` instead of `margin-left`).
- Text can grow by 30% or more in other languages without breaking the layout.

## Public Files
**humans.txt** (every [Public] site):
- Create `/humans.txt` with the standard TEAM, THANKS, and SITE sections, linked with `<link rel="author" href="/humans.txt">`.
- Fill in the SITE section from the build (language, standards, tools used).
- Leave TEAM and THANKS as labeled placeholders. Never ask the builder for personal information to fill them.

**security.txt** (sites with [Accounts] or [Backend]):
- Create `/.well-known/security.txt` with the required `Contact` and `Expires` fields (Expires no more than one year ahead).
- Publish it only once a real contact is confirmed. Until then, list it under Builder launch tasks.

## Error Pages
- Every error page matches the site's design and writing rules. Creative applications may give the message more personality, but it must still offer a clear way back.
- 404: explains that the page wasn't found, links home, and offers site navigation or search. It returns a real 404 status. A single-page app's catch-all route must also return 404, never a 200 "soft 404."
- 500: custom server error page.
- 503: maintenance page with a `Retry-After` header.
- Error pages get `noindex`.

## Browser Support
- Last two versions of Chrome, Edge, Firefox, Safari (macOS and iOS) and Samsung Internet.
- Other Chromium-based browsers: Opera, Brave, Vivaldi.
- Firefox-based browsers: Firefox ESR, LibreWolf, Waterfox, Tor Browser (whose stricter security levels disable JavaScript, which the no-JavaScript rules cover).
- Platforms: Windows, macOS, Linux, iOS, and Android.
- Browserslist `defaults`, Autoprefixer, `@supports` fallbacks and feature detection. Never detect browsers by user agent.

## Without JavaScript
Public pages display core content and navigation with clean formatting when JavaScript fails to load:
- Content that JavaScript would reveal is visible by default.
- Layout never depends on JavaScript.
- Menus fall back to a visible list or a native `<details>` element.
- Images use native `loading="lazy"`, never JavaScript-only lazy loading.
- Interactive features may require JavaScript, but show a clean message instead of breaking.

Logged-in apps may require JavaScript, with a clean, styled `<noscript>` message.

## Scrolling and Layout
- Turn off the rubber-band bounce on desktop: set `overscroll-behavior: none` on `<html>` inside `@media (pointer: fine)`. Keep the default on touch devices so pull-to-refresh still works. Test hybrid touch laptops separately, since `pointer` describes only the main input.
- Show only scrollbars that are needed. Fix the overflow that causes stray scrollbars instead of hiding them. Test on macOS with "Show scroll bars" set to "Always," which matches what Windows users see.
- Let CSS handle layout with flexbox, grid, and natural sizing. Never measure elements with JavaScript to position or size them when CSS can do it.

## Viewport
- `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">` on every page.
- Respect safe-area insets with `env(safe-area-inset-*)`.
- Never disable zoom.

## Print Styles
**Every page:**
- Hide the nav, footer, buttons, cookie banner, new-tab icons, and interactive controls.
- Black text on a white background, even when dark mode is on.
- Print the URL after each external link.
- Keep cards, images, and table rows from splitting across pages, and repeat table headers on every page.
- Set page margins with `@page`, and show the site name and page URL at the top.
- Remaining content reflows to fill the page with no empty gaps, leftover spacing, or stray borders, keeping the same type hierarchy, spacing, and alignment as on screen.

**Dedicated print layouts:** receipts, invoices, order confirmations, tickets, and legal pages, each laid out to print cleanly on a single standard page where possible.

## Media Compression

| Media | Format | Settings |
|---|---|---|
| Photos | AVIF or WebP, with a JPEG fallback where needed | Visually lossless (about quality 75 to 85) |
| Logos, screenshots, line art, text graphics | Lossless WebP or PNG | Lossless |
| Icons and illustrations | SVG | Optimized with SVGO |
| Animated GIFs | MP4 (H.264) plus WebM, or animated WebP | Convert with ffmpeg. Play as `<video autoplay muted loop playsinline>` with a still image fallback, paused when reduced motion is on |
| GIFs that must stay GIFs | GIF | Compress with gifsicle (`-O3 --lossy=30`), reduce colors and frame count |
| Video | MP4 (H.264) plus WebM or AV1 | Poster image, `preload="none"` or `"metadata"`, captions |
| Audio | AAC or Opus | Compressed, never auto-playing with sound |

- Serve responsive sizes with `srcset` and `sizes`.
- Lazy-load everything below the fold with native `loading="lazy"`. Never lazy-load the main above-the-fold image (the LCP image), which slows the page's main paint.
- Give every image except the LCP image `decoding="async"`.
- Give every image and video `width` and `height` attributes.
- Image file names describe the image, in lowercase with hyphens (`blue-running-shoes.webp`, not `IMG_1234.jpg`).
- Size goals and flags for each image:

| Image | Goal | Flag over |
|---|---|---|
| Thumbnails | Under 50 KB | 100 KB |
| Content images | Under 100 KB | 150 KB |
| Hero and banner images | Under 200 KB | 250 KB |

- Judge the format and size actually served (in the browser's network panel), not the file extension in the URL.
- Strip location (GPS) and camera data from every image served. Keep only creator and copyright details, and only when they are real.
- For short decorative loops, an H.264 MP4 `<source>` inside `<picture>` plays like an image in Safari while other browsers show the still fallback. Put the MP4 source behind `media="(prefers-reduced-motion: no-preference)"`. Use `<video>` instead when users need playback controls or the animation carries information.

## Favicon Set
- `favicon.ico` (32×32, with 16×16 inside).
- `favicon.svg`, adapting to dark mode with a `prefers-color-scheme` media query inside the SVG.
- `apple-touch-icon.png` (180×180).
- `site.webmanifest` with icons at 192×192 and 512×512, plus a 512×512 maskable icon. Build a full installable PWA (service worker, offline support) only when the user asks for one.
- `theme-color` meta tags matching the page background in light and dark mode, using the `media` attribute, so the browser's own interface blends with the page.
- `color-scheme` set on `<html>` (`light` or `dark`, matching the active theme) so scrollbars, form controls, and other browser-drawn parts match the theme.

## Performance
- Preload the largest above-the-fold image (the LCP image) and set `fetchpriority="high"` on it.
- Inline critical CSS. Load fonts with `font-display: swap` and preload the main font file.
- Defer non-critical JavaScript and split code by route. First-party initial JavaScript stays at or under 170 KB compressed. Auth and payment provider scripts don't count, and load only on the pages that use them.
- Serve over HTTP/2 or HTTP/3 with Brotli compression and a CDN (Vercel provides all three).
- Add `preconnect` only for origins the page actually needs.
- Load third-party scripts only when required.
- Subset fonts: ship only the characters and scripts the site uses (with `unicode-range`), and only the weights and variable-font axes it uses.
- Move long or expensive work (parsing large files, heavy calculations) to Web Workers so the page stays responsive.
- Render long lists with virtualization (such as virtua) or `content-visibility: auto`, so only visible rows are drawn.
- Keep typing fast: prefer uncontrolled inputs, and keep any work done on each keystroke small.
- Keep re-renders few and fast (check with React DevTools or React Scan in React apps), and batch DOM reads and writes to avoid repeated layout recalculation.
- Create, update, and delete requests (POST, PATCH, DELETE) complete in under 500 ms.

Every page scores 90 or more in Performance, Accessibility, and Best Practices, and every indexable public page also scores 90 or more in SEO. Core Web Vitals stay in the "good" range (LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less).

| What is measured | Tool |
|---|---|
| Public pages, mobile | PageSpeed Insights, mobile score |
| Public pages, desktop | PageSpeed Insights, desktop score |
| Login-only or undeployed pages | Lighthouse with mobile and desktop emulation |
| Real users after launch | Search Console Core Web Vitals report |

The SEO score target applies only to indexable public pages. Performance, Accessibility, and Best Practices apply everywhere.

## Third-Party Embeds
Videos, maps, social posts, booking widgets, chat widgets, and other embedded services:
- **Click to load:** show a static preview (a thumbnail with a play button, or a still map image) and load the real embed only when the user clicks. Use YouTube's privacy-enhanced domain (`youtube-nocookie.com`).
- **Space:** reserve the embed's exact space with `aspect-ratio` or set dimensions, so nothing shifts when it loads.
- **Iframes:** every iframe has a `title`, `loading="lazy"`, a `sandbox` that allows only what the embed needs, and its domain listed in the CSP `frame-src`.
- **Consent:** an embed that sets cookies or tracks visitors waits for the matching cookie consent category, or for the click above, with a line saying it loads content from that service.
- **Failure:** if an embed fails, times out, or is blocked, a plain link to the content takes its place, never an empty box or a broken frame.
- **Chat and support widgets:** load when the user first opens them, from a button the site draws itself.
- **Look:** match the site's theme where the provider allows it (such as a dark map style in dark mode).
- List each embedded service that receives visitor data in the privacy policy.

## HTTP Headers
**Caching and validation:**

| Response | Header |
|---|---|
| Static assets with a content hash in the filename | `Cache-Control: public, max-age=31536000, immutable` |
| HTML pages | `Cache-Control: no-cache`, with an `ETag` so unchanged pages return a fast 304 |
| Private pages | `Cache-Control: no-store` |
| API responses | Caching set explicitly on every endpoint |

- Compress text responses with Brotli, falling back to gzip.
- Set `Vary` correctly whenever content changes by language or encoding.

**Security:**
- Content-Security-Policy: hash-based on static pages, nonce-based on dynamic pages (rules in `security.md`), including `frame-ancestors`.
- Strict-Transport-Security, X-Content-Type-Options, Referrer-Policy, and Permissions-Policy (enable only the features the site uses).
- Cross-Origin-Opener-Policy: `same-origin`, or `same-origin-allow-popups` on pages with popup sign-in or payment flows.
- Remove `X-Powered-By` and detailed `Server` values.
- API responses get security headers too: `X-Content-Type-Options: nosniff` on every response, the correct `Content-Type`, and `Cache-Control: no-store` on anything with private data.
- HSTS preload only when the builder confirms it.

## Vercel Configuration

Vercel is the default host. A `vercel.json` with outdated or invalid settings stops the site from deploying, so follow these rules exactly.

**Rules:**
- Start every `vercel.json` with `"$schema": "https://openapi.vercel.sh/vercel.json"`, so editors validate it.
- Use only current, documented properties. Never use the legacy properties `name`, `version`, `alias`, or `builds`, and never combine `builds` with `functions`.
- Prefer `headers`, `redirects`, `rewrites`, `cleanUrls`, and `trailingSlash` over `routes`.
- Keep `vercel.json` minimal. With Next.js, SvelteKit, Nuxt, or Astro, set headers in the framework's own configuration where it supports them (for example, `headers()` in `next.config`), and use `vercel.json` only for what the framework can't do.
- Every header value is a single line. Never break a long value, such as a Content-Security-Policy, across lines.
- The file must be valid JSON: no comments and no trailing commas.

**Template:**

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "cleanUrls": true,
  "trailingSlash": false,
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "Strict-Transport-Security", "value": "max-age=63072000; includeSubDomains" },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Cross-Origin-Opener-Policy", "value": "same-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
      ]
    },
    {
      "source": "/assets/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    }
  ]
}
```

- Change `/assets/(.*)` to the folder where the framework writes hashed files (such as `/_next/static/(.*)` for Next.js or `/_astro/(.*)` for Astro). Frameworks on Vercel often set this caching already; don't duplicate it.
- Add the Content-Security-Policy per the rules above: hashes in the static configuration, nonces in middleware.
- Enable only the Permissions-Policy features the site uses (passkeys, for example, need `publickey-credentials-get`).

**Validation before delivery:**
- Parse `vercel.json` as JSON and check that every top-level key is a current documented property.
- When the Vercel CLI is available, run `vercel build` and fix every error.
- When it isn't, list the build check under "Unverified checks," and add "Check deployed headers" to the builder launch tasks.

On other hosts, follow the same principles and write the equivalent configuration.

## Builder Launch Tasks
Tasks the AI cannot complete. Add each applicable one to the delivery summary, explained with `launch-task-guide.md`. The launch-tasks command, where the platform has it (see `platforms.md`), writes them to a checklist file.

**Domains and hosting**
- Connect the domain and any subdomains in Vercel (or the chosen host), and create their DNS records.
- Check the deployed headers after the first deployment.
- Set the production environment variables in the host.
- Create the Sentry project and the Upstash Redis database, and add their keys to the host.

**Email**
- Add the email DNS records (SPF, DKIM, DMARC) and verify the sending domain with the email provider.

**Accounts**
- Create OAuth apps with each sign-in provider (Google Cloud, Apple Developer, Microsoft Entra, GitHub, Discord) and add the credentials to Supabase.
- Set up an SMS provider (such as Twilio) to enable phone sign-in and text message codes.
- Review the Supabase production settings (site and redirect URLs, custom SMTP, leaked password protection, advisors).

**Payments**
- Switch payments to live mode and register the production webhook.
- Set up Stripe's billing features in the live account (customer emails, Smart Retries, the Customer Portal, Stripe Tax, and Radar).
- **[Trials]** Confirm every billing email (trial reminders, renewal notices, receipts, and the rest) sends from the live accounts.

**Search and sharing**
- Submit the sitemap in Google Search Console and Bing Webmaster Tools.
- Run PageSpeed Insights on the deployed public pages, and check the Search Console Core Web Vitals report once real-user data is available.
- Check link previews with the Facebook Sharing Debugger and LinkedIn Post Inspector.

**Content and legal**
- Fill in every open legal field and have the legal pages reviewed.
- Replace every content placeholder, including a placeholder favicon or text-only logo.
- Replace every temporary value (marked `app-standards: temporary` in the code) with real content.
- Fill in the TEAM and THANKS sections of humans.txt.
- Confirm a security contact so security.txt can be published, and renew it before its `Expires` date.

**Testing**
- Test on real devices and browsers (for example with BrowserStack).
- Test with real screen readers: VoiceOver (macOS and iOS), NVDA, JAWS, and TalkBack.

**Optional**
- Submit the domain to the HSTS preload list (hstspreload.org). Removal takes months, so only do this once every subdomain supports HTTPS.
- Make the site an installable PWA with offline support for public pages.
- Block disposable email addresses at sign-up, using a maintained blocklist.
