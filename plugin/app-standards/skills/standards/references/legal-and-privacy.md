# Legal and Privacy

Read this before building legal pages, cookie consent, deletion, or analytics. Email and text messaging rules, including unsubscribing, are in `email.md`.

## Required Pages
- **[Data]** Privacy policy, terms of service, and a data deletion request system.
- **[Web] [Data]** Cookie policy and consent banner whenever non-essential cookies or trackers are used. A site using only essential cookies does not show a banner.
- **[Payments]** Refund policy, and the full total (including taxes and fees) shown before the user commits to paying. No hidden fees.

## Legal Questions
At the start of the project, ask the builder whether they want to provide these details, so they don't have to fill them in manually later:
- Legal business name, address, and contact email.
- Countries or regions where the site operates or has users.
- Third-party services that receive user data (payments, analytics, email, error monitoring, rate limiting, and similar).
- Data retention periods.
- **[Payments]** Refund window, cancellation terms, and dispute process.

If the builder does not answer, build with labeled placeholder fields and ask again after the first build is done.

## Legal Page Content
- Generate every legal page with complete structure and plain-language content, styled to match the site, with a dedicated print layout.
- Fill in only details confirmed by the builder or by the build itself (for example, naming Stripe if the build uses Stripe).
- Mark every remaining detail as a clearly labeled field, such as "[Company legal name]."
- List all open fields under "Open legal fields" in the delivery summary and recommend legal review before launch.
- Never invent business names, addresses, jurisdictions, retention periods, or third-party services.

## Cookie Consent
- Show the banner as a non-blocking bar at the bottom of the screen, never a modal.
- Group non-essential cookies into categories (such as analytics, marketing, and preferences), each with its own toggle. All are off by default.
- "Accept all," "Reject all" and "Save choices" have equal visual weight.
- Nothing non-essential loads before consent.
- Store the consent choice on the parent domain so it applies to every subdomain.
- Include a "Cookie settings" link in the footer so users can change their choices at any time.
- The cookie policy lists every cookie by name, purpose, category, and duration.
- The theme preference cookie is essential, because the user explicitly chose it.

## Data Deletion
- **[Accounts]** Self-serve "Delete my account and data" in the account section.
- **[Data]** A deletion request form for people without accounts.
- Requesting account deletion turns off renewal for every subscription at once, so the user is never charged again, and the subscription ends completely when the deletion finishes. If the user cancels the deletion, renewal stays off until they turn it back on.
- Account deletion takes effect after a 14-day grace period. Signing back in during that period cancels it. The confirmation states the exact date deletion completes.
- Delete everything except legally required records (such as invoices kept for tax purposes), which are kept with personal details removed. State this on the deletion confirmation and in the privacy policy.
- Deletion follows the easy-exit rules in `accounts-and-onboarding.md`.

## Analytics
- Add analytics only when they are necessary to the site or improve it.
- Use PostHog by default. Until the visitor consents to analytics cookies, run it in cookieless mode (memory persistence), and turn on cookies only after they opt in.
- Choose the PostHog region that fits the users (EU or US cloud).
- When session replay is used, mask every form input and any text showing personal data.
- When the site needs only simple page counts, privacy-friendly analytics that need no consent (such as Plausible or Fathom) are fine instead.
- List the analytics service in the privacy policy.
- Use Google Analytics only when the user asks for it, and only behind the cookie consent categories.
- Sentry handles error monitoring by default. Configure it to strip personal data, set no cookies, and keep Session Replay off (PostHog handles replays). Set up this way, it counts as essential and loads before consent. List it in the privacy policy.

## Data Collection
Collect only what a feature requires.

## Collection Notices
Wherever a form or feature collects personal data, show a short notice at that point:
- **Where:** sign-up, newsletter and waitlist forms, contact and checkout forms, uploads, and AI features that keep what users send. Account settings that only change existing data don't need one.
- **How it looks:** one line of small text directly under the submit button, in the normal text color (not faded below the contrast rules), saying what is collected and why, with a link to the privacy policy. For example: "We'll use your email only to send launch updates. See our Privacy Policy."
- **Sign-up:** use the standard wording, "By creating an account, you agree to our Terms and Privacy Policy," with both linked.
- **Marketing:** consent to marketing email is a separate, unchecked checkbox, never part of the notice or the sign-up wording (see `email.md`).
- Links in the notice open in a new tab, following the link rules in `web-developer-checklist.md`.
