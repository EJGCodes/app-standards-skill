# Security

Read this before building any backend, authentication, session, or data storage.

## Default Backend: Supabase
Use Supabase (Postgres) in most cases, unless the user specifies otherwise or the project requires something else.
- Enable row-level security on every table in an exposed schema, with policies that limit each user to their own rows (using `auth.uid()`).
- Give the `anon` role no access to any user data. Logged-out visitors have no access to any data that would normally require an account.
- Use Supabase Auth for sign-up, sign-in, and sessions (account rules in `accounts-and-onboarding.md`).
- The `anon` key may appear in the client only because RLS protects every table. The `service_role` key stays on the server.
- Run privileged operations in Edge Functions or server-side code, never in the client.
- Keep user files in private storage buckets with access policies.
- Place `SECURITY DEFINER` functions in a non-exposed schema with a fixed `search_path`.
- Enforce idempotency with a unique constraint on an idempotency key column (or a database function that checks it).
- Run the Supabase Security Advisor and Performance Advisor before delivery and fix every issue they report.

With a different backend, apply the equivalent per-user authorization check on every query.

## Server Rules
- Require authentication and authorization on API endpoints to send a request or return data.
- Keep API keys and sensitive info on the server, and allow changes only through server-side access.
- Secrets never reach the frontend in any form: not in frontend environment variables (`NEXT_PUBLIC_`, `VITE_`, `EXPO_PUBLIC_`, and similar), the bundle, network responses, console output, logs, or browser storage.
- Server functions read keys from the host's secret store when they run, never baked in at build time.
- Keys that a service designs to be public and requires in the frontend are the exception, used only as that service documents: the Supabase anon (publishable) key with row-level security on, the Stripe publishable key, and the Sentry DSN. Follow each external service's own requirements here.
- The server makes the final decision on every action.
- Protect admin routes and permission-restricted content on the server, not only by hiding them in the UI.
- Encrypt sensitive data in transit and at rest, and lock record access.
- Hash passwords with Argon2id or bcrypt (Supabase Auth does this by default).
- **[Payments]** Verify the signature on every payment webhook and process each event only once.

## Rate Limiting
- Rate-limit everything possible, strictest on sign-in, sign-up, password reset, and form submissions.
- Limit by user and by IP address, and return `429 Too Many Requests` with a `Retry-After` header.
- Enforce the limits on the server with Upstash by default (`@upstash/ratelimit` with Upstash Redis), with its token kept on the server. It counts requests across every server instance, which in-memory counters can't.
- Upstash limits requests inside the app but can't stop a network-level DDoS attack, so the host's firewall and DDoS protection (such as the Vercel Firewall) also sit in front of the app, with rate limit rules for the most-used and most expensive routes.
- AI model calls go through a production AI gateway from the server (the Vercel AI Gateway by default, or OpenRouter), never from the browser, and never through a local developer proxy or an unofficial "free" model route.
- Rate-limit every feature that connects to an external API or service (AI, email, SMS, payments, maps, and similar), with per-user limits and an overall cap, within each provider's limits.
- Sign-in and code-sending limits are in `accounts-and-onboarding.md` (brute-force protection).

## Sessions and Storage
- Use cookie-based sessions with `@supabase/ssr`, never the default localStorage session storage.
- Session cookies are HttpOnly, Secure, and SameSite. Scope them to the exact subdomain that needs them.
- In native apps, store tokens in the OS keychain or platform secure storage.
- Browser storage (localStorage, sessionStorage, IndexedDB) holds only non-sensitive interface preferences, plus the encrypted unsent work described in `connectivity-and-requests.md`.
- Drafts and onboarding progress for logged-in users save to the server. While offline, and for logged-out users, unsent work is saved on the device, encrypted (see `connectivity-and-requests.md`). Every kind of saved draft expires (lifetimes in `ux-patterns.md`).
- PWA offline caching covers only public pages and the app shell, never user data.

### Refresh Tokens
- Keep access tokens short-lived and renew them with refresh tokens: Supabase Auth's defaults, with refresh token rotation and reuse detection on, so a stolen refresh token stops working once the real one is used.
- Refresh tokens live only in HttpOnly cookies on the web and in the keychain or platform secure storage in native apps, never in browser storage or URLs.
- Signing out revokes the session's refresh token on the server. "Sign out of all other devices" (see `accounts-and-onboarding.md`) revokes every other one.
- Refreshing never keeps a session alive past the idle timeouts below. Only user activity does.
- Tokens from outside services that the app keeps using for a user (such as Google APIs) and the MCP server's OAuth tokens follow the same pattern: short-lived access tokens, rotating refresh tokens, and refresh tokens stored encrypted on the server.

## Client-Only Frontends
When the app has accounts and the user chooses a client-only frontend (such as React with Vite):
- Route authentication through a small server-side function (such as a Supabase Edge Function) that sets HttpOnly session cookies.
- Never fall back to storing tokens or user data in browser storage. The encrypted unsent work in `connectivity-and-requests.md` is the only exception.
- Note the tradeoff in the delivery summary.

## CSRF Protection
Protect every state-changing request (create, update, delete, payments, settings changes): SameSite session cookies, plus a CSRF token or Origin header check on the server.

## Data Exposure
Never expose user data, tokens, or secure database content anywhere a user could find it:
- localStorage, sessionStorage, or IndexedDB (apart from the encrypted unsent work in `connectivity-and-requests.md`, which never holds sensitive data).
- URL parameters or query strings.
- Page source or JavaScript bundles.
- Console output.
- Cookies without the HttpOnly flag.
- Error messages.
- API responses that return more fields than the screen needs.

## Cross-Site Scripting
- Sanitize all user content and submissions.
- Encode output for its context (HTML, attribute, URL, JavaScript).
- Never use `innerHTML`, `dangerouslySetInnerHTML`, `v-html`, or `eval` on user content. When user HTML or Markdown must be rendered, sanitize it with DOMPurify.
- Use Trusted Types where supported.
- Block `javascript:` URLs anywhere user input becomes a link.

## Content-Security-Policy
- Never allow `'unsafe-inline'` or `'unsafe-eval'` for scripts.
- Statically generated pages use a hash-based CSP, so they stay fully cacheable.
- Server-rendered dynamic pages use a nonce-based CSP, set in middleware so each response gets a fresh nonce.
- Allow `'unsafe-inline'` for styles only when the framework requires it, and note it in the delivery summary.
- Auth and payment provider scripts (Google and Apple sign-in, Stripe.js) must load from the provider's servers. They are allowed by name in the CSP, exempt from self-hosting and Subresource Integrity, and loaded only on the pages that use them.
- The Sentry SDK is installed through npm and bundled, never loaded from its CDN. Its ingest domain is the only Sentry entry in `connect-src`.
- Third-party embeds are allowed by domain in `frame-src` (see Third-Party Embeds in `web-developer-checklist.md`).

## OWASP Top 10
- **Injection:** treat every user input as data, never as code or commands, whatever field it comes from:
  - SQL and NoSQL: parameterized queries only, never queries built from strings.
  - HTML, CSS, and JavaScript: encode output for its context, and never insert user input into markup, style attributes, stylesheets, or scripts (see Cross-Site Scripting).
  - Shell commands: never pass user input to a shell. Use APIs that take arguments as a list.
  - File paths: never build a path from user input. Map it to an ID, and reject `..` and absolute paths.
  - Email headers: strip line breaks from anything placed in a header.
  - Templates: never compile user input as a template.
  - CSV and spreadsheet exports: prefix cells starting with `=`, `+`, `-`, `@`, a tab, or a carriage return with an apostrophe so they can't run as formulas.
  - Any other interpreter (regular expressions, LDAP, XML, log files): escape or validate input for it.
- **Cross-site scripting:** see above.
- **Broken access control:** row-level security and server-side authorization checks.
- **Server-side request forgery:** block internal and private addresses in any feature that fetches a user-supplied URL.
- **Mass assignment:** the server accepts only the fields it expects.
- **Insecure deserialization:** never deserialize untrusted data into objects or code.
- **Clickjacking:** `frame-ancestors` in the CSP.
- **Vulnerable components:** dependency scanning (below).

## Dependency and Integration Scanning
- Run the package manager's audit (such as `npm audit`). Fix every high or critical issue, and report any that cannot be fixed.
- Also treat these as high risk and fix or report them:
  - Secrets committed to code or config (scan with Gitleaks).
  - Abandoned or unmaintained packages, and packages with suspicious install scripts or names resembling popular packages.
  - Third-party scripts loaded without Subresource Integrity (except the provider scripts above).
  - Wildcard CORS (`*`) on authenticated endpoints.
  - Open redirects.
  - Public storage buckets holding user files.
  - OAuth or API permissions broader than the feature needs.
  - Webhooks without signature verification.
- Confirm every external API integration works and fails cleanly.

## Never Ship to Production
- Source maps (.map files), and builds configured to generate them.
- Exposed source directories, `.git`, `.env` files, or server directory listings.
- `console.log`, `debugger` statements, and verbose debug output.
- Test accounts, seed data, mock data, and test API keys.
- Debug routes, test pages, Storybook, and other development tools.
- Detailed error pages or stack traces.
- Development builds or unminified bundles.
- Hardcoded `localhost` URLs.
- Unfinished features reachable by users.
- Commented-out code containing credentials or internal details.

## Idle Timeouts

| Application type | Idle timeout | Maximum session |
|---|---|---|
| Financial, health, admin panels | 15 min | 12 hours |
| Business and productivity apps | 45 min | None |
| E-commerce and general consumer apps | 24 hours | None |
| Creative and low-risk apps | 7 days | None |

- A session ends only when the user is truly inactive: activity in any tab or on any device keeps it alive. Only financial, health, and admin apps also have a maximum session length.
- Supabase's built-in inactivity timeout and session time-box are paid-plan features. Use them when available; otherwise enforce these timeouts in the application.
- Signing out after an idle timeout is separate from the home screen reset in `ux-patterns.md`, which keeps the user signed in.
- Warn the user 2 minutes before an idle logout, and save their unsaved work as a server-side draft.

## Logout and Expiry
Private data is never accessible after logout or session expiry:
- The server rejects every request from an expired session.
- Clear all in-memory and cached user data on logout.
- Send `Cache-Control: no-store` on private pages so the back button cannot show them.
- Exclude private data from service worker caches.

## MCP Servers
**[MCP]** These apply when the app offers an MCP server that AI tools connect to.
- Serve it from the backend over HTTP (the Streamable HTTP transport). It never runs in the browser, and users never install a local server.
- Follow the current MCP authorization spec, which is based on OAuth 2.1 (check the current docs):
  - The first time an AI tool connects, the user signs in with their app account and approves a consent screen that lists what the tool will be able to read and change.
  - Publish the server's protected resource metadata, so AI tools can find where to sign in.
  - Accept only tokens issued for this server (check the token's audience), reject expired tokens with a 401, and never accept tokens in the URL.
  - Prefer Client ID Metadata Documents for registering AI tools. Dynamic Client Registration is deprecated.
- Read-only and read-write access are separate permissions.
- Every tool call goes through the same authorization and database rules (row-level security) as the app's own API, treats every input as data, and is rate-limited and logged.
- Destructive tools (deleting or sending something) ask the user to confirm.
- Users can see every connected AI tool, and disconnect it, under "Connected apps" in their account settings. Disconnecting revokes its tokens at once.
- When the app itself uses an outside MCP server, it connects from the backend, with the keys kept on the server.

