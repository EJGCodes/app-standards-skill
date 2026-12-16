# Connectivity and Requests

Read this before building anything that talks to a server or an API, saves the user's work, or takes payments. These rules apply to websites, web apps, and desktop and mobile apps alike.

## Connection Loss and Network Changes
- Detect when the connection drops and show the offline notice (see `notices-and-toasts.md`). Content that has already loaded stays visible and usable.
- Save the user's unsent work (form drafts, unsent posts, and other queued actions) on the device so it survives a closed tab or app: IndexedDB on the web, and the app's local storage in native apps. Tell the user what is waiting to send.
- Keep that saved work hidden from the user and protected from editing as far as the platform allows. On the web, encrypt it with the Web Crypto API (AES-GCM) using a non-extractable key, so the browser's developer tools show only unreadable data, and discard any entry that fails its integrity check. In native apps, encrypt it with a key held in the Keychain or Keystore.
- Delete saved work once it has been sent, on logout, and when it expires (lifetimes in `ux-patterns.md`).
- Never save passwords, payment details, tokens, or other sensitive data on the device, encrypted or not.
- When the network changes (such as from Wi-Fi to cellular) or comes back, resend waiting work and retry requests that failed during the switch, following the retry rules below.

## Payments and Important Requests
- Every payment and important state-changing request carries an idempotency key (see the double-click rule in SKILL.md Section 5).
- If the connection drops before a response arrives, the outcome is unknown. When the connection returns, ask the server for that request's status before showing success or failure. Never send a charge again blindly.
- Stripe's webhooks are the final word on whether a payment went through, and the interface shows the server's record.
- Payments, deletions, and other irreversible requests are never queued while offline. Ask the user to try again once they are back online.

## Background and Resume
- Save the app's state when it goes to the background: on `visibilitychange` and `pagehide` on the web, and on the platform's lifecycle events in native apps.
- When the app comes back, check that the session is still valid, refresh stale data, and resend waiting work, without losing the user's place: scroll position, open items, selections, and typed input all stay as they were.
- Long uploads keep going in the background where the platform allows it (background transfer tasks on iOS, WorkManager on Android, and Background Fetch or Background Sync in browsers that support them). Elsewhere, use resumable uploads (such as tus) that continue from where they stopped.

## Open in Several Places
- Tabs of the same app in one browser stay in sync through `BroadcastChannel`: signing out, theme changes, and data changes reach every tab.
- Refresh data when a tab or app regains focus, or through realtime updates (such as Supabase Realtime), without losing the user's place.
- Saves include a version check (such as an `updated_at` or `version` column in a conditional update), so a save based on out-of-date data is stopped. Show the user what changed and let them choose what to keep.
- Idempotency keys stop the same action, sent from two places, from being applied twice.

## Low Data and Low Power
- Respect data-saving settings: the `Save-Data` header and `navigator.connection.saveData` on the web, Low Data Mode on iOS (constrained network access), and Data Saver on Android. Serve smaller images, never autoplay video, skip prefetching, and refresh less often in the background.
- Respect power-saving settings: Low Power Mode on iOS and macOS, Battery Saver on Android, and Energy Saver on Windows. Reduce animation, background refresh, polling, and autoplay while they are on. Browsers don't report these modes reliably, so on the web follow reduced motion, plus the Battery Status API where it exists.
- The app works on a slow connection. Test it on a throttled 3G profile, and make sure the main content arrives first.

## Failing and Unavailable APIs
- Every request to an outside service has a timeout, about 10 seconds by default and shorter where the user is waiting on it.
- When an API is blocked, down, or too slow, show cached data where possible (with a note that it may be out of date), or a clear message with a retry button. Never an endless spinner.
- One failing service never breaks the rest of the page. Isolate each integration (error boundaries in the interface, partial results from the server).
- After repeated failures, pause requests to that service briefly before trying again, instead of hammering it.
- Retry only safe requests, with increasing delays and at most three attempts. Then show a clear message with a manual retry option.
- The server handles provider outages too: it returns a clear error, logs the failure, and never passes the provider's raw error to the user.

## Fast Responses
- Paginate lists (cursor-based for long or changing lists), and return only the fields the screen needs.
- Compress responses (Brotli or gzip).
- Cap request body sizes (1 MB for JSON unless a feature needs more), and reject oversized requests before processing them.
- Large uploads go straight to storage through signed upload URLs, never through the API. Large exports run as background jobs.
- Index the columns that queries filter and sort on, and avoid one query per item in a list.
- Create, update, and delete requests finish in under 500 ms (see `web-developer-checklist.md`).

## Only the Requests Needed
- Use a request cache that dedupes identical requests and reuses fresh data (such as TanStack Query or SWR).
- Search waits briefly after typing before sending (timing in `forms-and-data.md`).
- Cancel requests that are no longer needed (with `AbortController`) when the user navigates away or types again, and ignore responses that arrive out of order, so older results never replace newer ones.
- Run independent requests in parallel, never one after another.
- Use realtime updates instead of polling where available. When polling is needed, pause it while the page is hidden.
- Never let re-renders or effects send the same request in a loop.

## Background Jobs and Caching
- Send slow work to a background job queue (such as Supabase Queues, `pg_cron`, or Edge Function background tasks): emails, exports, image and video processing, long AI calls, and calls to other services. The user gets an immediate response and a notice when the job finishes.
- Jobs retry a limited number of times and are safe to run twice.
- Cache data that rarely changes on the server, and public data at the CDN, and clear the cache whenever the data changes. Private data never goes in a shared cache.

## Clean Code and Failures
- Handle failed requests and API timeouts cleanly on both frontend and backend.
- Leave no fixable console errors behind.
- Prevent memory leaks: clean up event listeners, timers, observers, and pending requests when a component or page closes.
- Write efficient scripts and bundles, and optimize database queries.
