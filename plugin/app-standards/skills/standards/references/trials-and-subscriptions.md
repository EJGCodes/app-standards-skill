# Trials and Subscriptions

Read this before taking any payment, or building a free trial, a subscription, or any plan that renews automatically. Payments with Stripe applies to every **[Payments]** build. The rest applies to **[Trials]** and **[Payments]** builds with recurring charges.

US law requires clear terms before payment details are taken, explicit consent to recurring charges, and a simple way to cancel (the federal ROSCA law), and many states add their own rules. California's automatic renewal law is among the strictest, so these rules are written to meet it. Laws change and vary by region, so recommend legal review of trial and subscription terms before launch, and list it in the delivery summary.

## Payments with Stripe
Use Stripe's own features for each part of payment handling, instead of building them by hand:
- **Taking payments:** Stripe Checkout or the Payment Element, never a hand-built card form. Both handle 3D Secure and other bank checks, and card details never touch the app's servers.
- **Subscriptions:** Stripe Billing, with the price and plan defined in Stripe.
- **Failed payments:** Smart Retries during the grace period, with Stripe's failed payment email and its hosted page for updating the card.
- **Billing area:** the Customer Portal for updating the card, viewing invoices, changing plans, and cancelling, set up so cancelling follows the easy-exit rules in `accounts-and-onboarding.md`. The app's own billing area links to it and shows the server's record of the plan.
- **Taxes:** Stripe Tax, so the full total shown before paying includes tax (see `legal-and-privacy.md`).
- **Fraud:** Radar, with its default rules on.
- **Refunds:** issued through Stripe, which sends the refund receipt.
- **Trial reminders:** Stripe's `trial_will_end` event fires 3 days before a trial ends, which matches the reminder for trials of 31 days or less. Longer trials schedule their own 7-day reminder.
- Stripe's webhooks are the final word on every payment (see `connectivity-and-requests.md`), and every webhook is verified and processed once (see `security.md`).

## Emails and Notifications
Every billing event sends the email below and shows its result in the app. Stripe sends receipts, invoices, failed payment emails, and card expiring emails, turned on in its email settings. The app sends everything else through Resend, following `email.md`. All of them are required transactional messages.

| Event | Email | Sent by | In the app |
|---|---|---|---|
| Trial started | Confirmation with the trial terms and a cancel link | App | The billing area shows the trial dates |
| Trial reminder | The charge date, price, and a cancel link (see Reminders) | App | The trial ending banner in the last 3 days |
| Trial cancelled | Confirmation that no charge will be made | App | The billing area shows the end date |
| Trial ended without a card | What changed and the upgrade option | App | The billing area shows the new plan |
| Subscription started | Confirmation with the terms and a cancel link | App | The billing area shows the plan |
| Each charge, including renewals and trial conversions | Receipt | Stripe | The invoice appears in the billing area |
| Renewal notice (plans of a year or longer) | See Subscriptions and Renewals | App | The billing area shows the renewal date |
| Price or terms change | See Subscriptions and Renewals | App | The billing area shows the change and its date |
| Upgrade | The new plan, its price, and when it applies | App | A form result toast, and the billing area updates |
| Downgrade | The new plan, when it applies, and what changes | App | The billing area shows the scheduled change |
| Cancellation | The exact end date and how to resume | App | The billing area shows the end date and a resume button |
| Subscription ended | What happens to access and data, and how to come back | App | The billing area shows the free or limited plan |
| Resumed or reactivated | The plan, price, and next charge date | App | A form result toast, and the billing area updates |
| Payment failed | The problem and a link to update the card | Stripe | The payment problem banner |
| Card expiring | A link to update the card before it expires | Stripe | The billing area shows the expiry date |
| Card updated | Confirmation, like a security alert | App | A form result toast |
| Refund issued | Refund receipt | Stripe | The billing area shows the refund |

Shorter plans renew with the receipt only, and no reminder before each charge.

## Setting Up a Trial
- At project start, ask whether the trial collects a payment card at sign-up (converting to paid automatically) or collects no card (asking the user to upgrade at the end). Always recommend collecting a card, while supporting either.
- Ask for the trial length and the price after the trial. Record both in the project file.

## Tracking
- Store the trial's start and end as UTC timestamps on the server, and check access on the server for every request. Never trust the browser's clock, local storage, or any value the client sends.
- With Stripe, Stripe's subscription is the source of truth: create the trial with `trial_end` (or `trial_period_days`), and mirror its state to the database through webhooks.
- Show the end date in the user's time zone and locale.

## Disclosure and Consent
Before the trial starts, show these next to the start button, clearly and in readable text:
- The trial length and the exact end date.
- The price after the trial, and how often it is charged.
- Whether a card is needed.
- How to cancel.

Then:
- The button names exactly what happens, such as "Start 14-day free trial."
- When a card is collected, the user gives explicit consent to the automatic charge: an unchecked checkbox, or button wording that states the charge. Never a pre-checked box.
- Send a confirmation email that repeats these terms and includes a direct cancel link.

## Reminders
For trials that collect a card:
- Email a reminder before the first charge: 3 days before the trial ends for trials of 31 days or less, and 7 days before for longer trials (California requires 3 to 21 days for trials over 31 days).
- The reminder states the price, the charge date, the billing frequency, and includes a direct cancel link and contact details.
- Reminders are required transactional messages. Users can't unsubscribe from them.

For trials without a card, send a reminder 3 days before the end with the upgrade option, and state what happens to their access and data.

## In-App Status
- The billing area always shows the days remaining and the end date.
- In the last 3 days of the trial, show an inline, non-blocking banner with the same details (an allowed notice; see `notices-and-toasts.md`).
- Any countdown must be real. Fake urgency is never allowed.

## Account Deletion
- Deleting an account always ends its subscriptions and trials (details in `legal-and-privacy.md`).

## Cancelling During a Trial
- Cancelling follows the easy-exit rules in `accounts-and-onboarding.md`: no more steps than signing up, and never through support.
- The user keeps access until the original end date and is never charged.
- Send a confirmation email stating that the trial is cancelled and no charge will be made.

## Upgrading Early
- A user who upgrades during the trial keeps the remaining trial days. Billing starts when the trial would have ended. (Stripe does this when the subscription keeps its `trial_end`.)

## When a Trial Ends
**With a card:**
- The plan converts to paid, and a receipt is sent.
- If the payment fails, give a grace period with automatic retries (such as Stripe Smart Retries), and show a clear message with a direct link to update the card. Move the account to a limited state; never delete it.

**Without a card:**
- Move access to the free plan if one exists, otherwise to read-only, with a one-click upgrade.
- Never delete user data at trial end. Keep it for 30 days (or the retention period from the legal questions), email a warning 7 days before deletion, then delete it following the rules in `legal-and-privacy.md`.

## One Trial per Person
Check eligibility on the server before starting a trial:
- One trial per account.
- Check the email duplicate-detection key (`accounts-and-onboarding.md`), so the same address with dots or `+tags` can't start another trial.
- For card trials, check Stripe's card fingerprint so the same card can't start a second trial.
- A user who already had a trial, including one they cancelled, doesn't get another.
- Never use device fingerprinting.

## Subscriptions and Renewals
**At sign-up:**
- Before taking payment details, show the price, billing frequency, renewal terms, and how to cancel, next to the purchase button, and get explicit consent to the automatic renewal.
- Send a confirmation email with the same terms and a direct cancel link.

**Renewal notices:**
- Plans with a term of one year or longer: email a renewal notice 30 days before renewal (California requires 15 to 45 days). It states the renewal date, price, billing frequency, and length of the next term, with a direct cancel link and contact details.
- Shorter plans renew without a notice, but every charge sends a receipt.
- Renewal notices are required transactional messages.

**Price and term changes:**
- Notify users of any price increase or change to the terms at least 30 days before it applies, with the new price, the date it applies, and a direct cancel link.

**Cancelling:**
- Cancel anytime online, from the billing area, following the easy-exit rules. Access continues to the end of the paid period, and the confirmation states the exact end date.

**Failed payments:**
- Retry automatically during a grace period, email the user with a direct link to update the card, and move the account to a limited state rather than deleting it.

## Testing
- Simulate the full lifecycle with Stripe test clocks: trial start, reminder timing, conversion, failed payment, cancellation, a second trial attempt, early upgrade, annual renewal notice, and a price change notice.
