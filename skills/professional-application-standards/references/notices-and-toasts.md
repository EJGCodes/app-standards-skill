# Notices and Toasts

Read this before adding any toast, banner, popup, notice, feature introduction, or panel that slides in from a screen edge.

## Allowed Notices
Nothing appears on page load except these state-triggered notices and the one-time feature introductions below:

| Notice | Trigger | Form |
|---|---|---|
| Cookie consent | First visit with non-essential cookies | Non-blocking bar at the bottom of the screen |
| Email verification reminder | Signed in with an unverified email | Inline non-modal banner |
| Offline message | Connection lost | Inline non-modal banner |
| Idle warning | 2 minutes before idle logout | Modal (it needs a response) |
| Trial ending | The last 3 days of a free trial | Inline non-blocking banner |
| Payment problem | A failed charge on a subscription | Inline non-blocking banner |

### Toasts
- Toasts report something that just happened. They never appear on page load.
- Where they appear depends on what they report:
  - **Form results:** from the top of the screen (see Form Result Toasts below).
  - **Background events** (an upload finishing, syncing, a lost connection): the bottom right on desktop, and the bottom on phones.
  - **A result tied to one control** (such as "Copied" after a copy button): never a toast. Show it as text under that control (see Status Text).
- Toasts sit flush against the screen edge they come from (see Corner and Edge Popouts below). They slide and fade in and out the same way, over about 400 ms each way. With reduced motion, they only fade.
- They use the same surface color as the site's cards, never a pastel tint. Error toasts add a red icon and red text, never a red background.
- Corners away from the screen edge use about 8 px of radius: never overly rounded, and never fully square.
- Success toasts stay about 4 seconds after they have fully faded in, pausing while hovered or focused. Error toasts stay until the user closes them or submits again.
- Every toast has a close button. Its hover and focus highlight covers the full height of the toast. One toast shows at a time, and a new one replaces the old.
- Error toasts use `role="alert"`, and other toasts `role="status"`, so screen readers announce them.
- A toast never covers the field the user is working in.

### Form Result Toasts
- Every form-level outcome shows a toast from the top of the screen: a failed submission, a payment that didn't go through, a successful save when the user stays on the page, and similar results for the form as a whole.
- An error toast gives a short, semi-generic summary and the next step, such as "Your payment didn't go through. Check your card details and try again." It never lists each field's error or shows raw error codes.
- Errors for individual fields still appear beside their fields, and focus still moves to the first one. The toast adds the summary; it never replaces them.

### Status Text
- Text that changes because of a button or prompt (such as "Copied," "Draft saved," or "Nothing saved yet") sits directly under that button or prompt, in space reserved for it so nothing shifts when it changes.

### One-Time Feature Introductions
- A short introduction may appear the first time a user opens a new section: a page of a website or web app, or a tab in an app, that they have never opened before.
- Use these rarely. A tutorial flow is usually better. Save introductions for features that work differently from the rest of the application.
- It appears only once. Remember that the user has seen it: on their account when they're signed in (so it doesn't return on another device), in the browser for signed-out web users, and in the app's local settings in desktop and mobile apps.
- It animates in cleanly after the page has settled, and only one shows at a time.
- It closes with a close button, Escape, and a click outside.

### Popups After Page Load
- Newsletter, discount, and permission popups never appear on page load.
- They may appear after the page has loaded, as long as they are non-invasive:
  - They animate in cleanly (such as a fade or an eased slide), with no layout shift. Never a sudden popup with no animation.
  - They never block the content or task the user is working on, and never interrupt typing. Discount prompts are the one exception: they may block the content (such as a modal), as long as they animate in cleanly and close easily.
  - They close easily (a close button and Escape), and don't return after being closed.
  - They follow the dark pattern bans below, including no confirmshaming.
- Ask for browser permissions (such as notifications or location) only after the user has had a reason to want them, never on page load. Responses follow Permission Requests below.

### Rules for Every Notice
- No notice ever covers a focused input.
- No notice is a thin strip along the top edge of the page.
- The PWA install option, when a PWA exists, sits in a menu and never appears as a prompt.

## Corner and Edge Popouts
- A popout that slides out from a screen corner or edge (such as a toast, a chat panel, or a cookie notice in a corner) sits flush against the screen edges nearest to it, with no gap.
- Its corners that touch a screen edge are square, unless the user asks for them rounded. Its corners away from the edges may be rounded.
- The content inside keeps its padding and respects safe areas (`env(safe-area-inset-*)`).
- Dropdowns and tooltips are anchored to a control, not the screen, and aren't affected.
