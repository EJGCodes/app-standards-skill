# Email and Messaging

Read this before sending any email or text message: account emails, receipts, notifications, or marketing.

## Unsubscribing and Preferences
- **[Messaging]** Every email and text includes an unsubscribe link. Unsubscribing takes one click, requires no login, and is honored immediately.
- **[Messaging]** When more than one message type is sent, provide a preferences page where users choose which types they still want, alongside an option to unsubscribe from all.
- Required transactional messages (receipts, password resets, verification, security alerts, and every billing email in the Emails and Notifications table in `trials-and-subscriptions.md`) are not part of unsubscribe options.

## Email Deliverability
**[Accounts] [Messaging]** Configure a production email system that reliably delivers password resets, email confirmations, sign-in links, and security alerts:
- Use Resend by default (Postmark or Amazon SES if the user prefers), connected to Supabase Auth through custom SMTP. Supabase's built-in email is rate-limited and meant only for development.
- Send from a dedicated subdomain (such as `mail.` or `notify.`).
- Add SPF, DKIM, and DMARC records (start DMARC at `p=none` and tighten after monitoring).
- Keep transactional and marketing email on separate streams so marketing problems can't block account emails.
- Email templates follow the design and writing rules in this skill.

## Email Standards
**[Accounts] [Messaging]**
- **Templates:** build them with React Email. Each email has a plain-text version alongside the HTML, a `lang` attribute, a preheader line, a layout about 600 px wide that reads well on phones, real text instead of text in images, alt text on every image, and absolute HTTPS links. It works in dark mode.
- **Sender:** a clear sender name, and a monitored reply-to address instead of a "no-reply" address.
- **Sending:** emails are sent from the server as background jobs (see `connectivity-and-requests.md`), with retries and an idempotency key so a retry never sends twice.
- **Bounces and complaints:** handle Resend's webhooks, and stop sending to any address that hard-bounces or marks mail as spam.
- **Tracking:** no open or click tracking on transactional emails. On marketing emails, use it only with the consent required in the user's regions.
- **Marketing email:**
  - Sent only to people who opted in, confirmed through a link in the first email (double opt-in).
  - Every marketing email includes the sender's physical mailing address.
  - Every marketing email carries the `List-Unsubscribe` and `List-Unsubscribe-Post` headers for one-click unsubscribe, which Gmail and Yahoo require from bulk senders (check the current docs).
  - Keep the spam complaint rate under 0.3% (check the current docs).
- **Testing:** before launch, send every template to Gmail, Outlook, and Apple Mail, in light and dark mode.
