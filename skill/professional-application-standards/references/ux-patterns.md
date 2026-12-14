# UX Patterns

Read this before building loading states, interactions, notices, or flows.

## Loaders
Use only these:
- **Skeleton screens** for loading content. Skeletons match the dimensions of the content they replace so nothing shifts when it arrives. Server-rendered content does not need skeletons.
- **A simple circular spinner** inside a button for short actions that aren't form submissions (such as a like button or an inline toggle).
- **A centered spinner over a lightly tinted page** while a form submits (details in `forms-and-data.md`).
- **A determinate progress bar** for measurable progress, such as uploads or onboarding steps. It sits within the content, never as a strip along the top edge of the page. Step counts ("Step 2 of 4") live inside the progress component, never in a separate chip or above a heading.

Every loader:
- Waits 150 to 300 ms before appearing, so fast responses show no loader at all.
- Once shown, stays visible for at least 300 to 500 ms, so it never flickers. (React's `<Suspense>` handles this.)
- Appears only while something is loading.
- Is replaced by the content or a clear error message when loading ends.
- Never blocks interaction with content that has already loaded, except the tinted page while a form submits.

Banned: looping arrow indicators, and any thin bar or line along the top edge of the page.

### Images and Media While Loading
- Reserve each image's and video's exact space with its dimensions or `aspect-ratio`, so nothing shifts when it arrives.
- Show a neutral placeholder or a small blurred preview of the image until it loads, then fade the media in.
- If it fails to load, show a fallback (a neutral panel with an icon, plus the alt text where useful), never a broken image icon.

## Load Order
- Content loads in a sensible order: what the user needs first arrives first.
- A control that depends on data or code that hasn't loaded yet stays disabled, with a loading state, until it is ready. Nothing is clickable before the page is interactive, and no action can run before the thing it needs exists.

## Action Handling
1. Update the UI immediately (optimistic update).
2. Lock the control while the request runs.
3. Send an idempotency key so the server rejects duplicates.
4. If the server refuses, roll back the UI, preserve the user's input, and show a clear message.

Payments, deletions, and other irreversible actions wait for the server before updating the UI.

## Interaction States
Every interactive element has distinct hover, active/pressed, focus-visible, disabled, and loading states, as defined in `components.md`.

## No Dead Zones
- Anything that looks interactive is interactive, across its whole visible area.
- Never leave gaps inside a control (between an icon and its text, or a checkbox and its label) that don't respond to clicks.

## State in the URL
- Store view state in the URL (the inactivity reset below replaces it with the home screen's URL): filters, sorting, tabs, pagination, search terms, expanded panels, and any other state a user would expect to survive a refresh or to share. In React apps, a URL-state library such as nuqs makes this simple.
- Refresh, sharing a link, and the Back and Forward buttons all return the user to the same view.
- Back and Forward restore the previous scroll position.

## Autofocus
- On desktop, a page whose main purpose is a single input (search, sign-in, a one-field form) focuses it on load.
- Never autofocus on mobile: the keyboard opening causes layout shift.

## Dragging and Gestures
- While something is being dragged, turn off text selection and make the rest of the page `inert`, so selection and hover effects don't happen at the same time.
- Every drag, swipe, pinch, or path-based action also works with a click or tap control and with the keyboard, unless the gesture is the point of the feature (such as drawing).

## Keyboard Shortcuts
- Shortcuts work on non-QWERTY keyboard layouts.
- Show platform-specific symbols: ⌘ and ⌥ on Mac, Ctrl and Alt on Windows and Linux.
- Never override standard browser or system shortcuts.

## Motion
- Animate movement and scaling with CSS `transform`, and fades with `opacity`. Simple color transitions are allowed. JavaScript is only a helper, never the main source of an animation.
- Animate only when it clarifies cause and effect (such as interaction states and items entering or leaving) or adds deliberate, occasional delight. Never animate just to decorate.
- Choose easing for what is changing: ease-out for things entering or responding to input, ease-in for things leaving, and a gentler curve for large movements.

### Handle Every Change Cleanly (IMPORTANT)
- Handle every change of content or state cleanly, with no abrupt jumps in layout or content. Animation is the usual way to do it:
  - A checkbox animates its check, and a switch slides its knob.
  - The theme toggle fades the colors smoothly from one theme to the other.
  - Tabs, mode switches, and filters that change the content on the page crossfade or slide between the old and new content, instead of swapping instantly.
  - Accordions, menus, dropdowns, and panels open and close with motion.
  - Route changes use the View Transitions API where supported.
- Text the user types and live data the user didn't trigger don't need animation, but they still never make the layout jump.
- Durations: about 150 to 250 ms for small controls (checkboxes, switches, and buttons), and 200 to 350 ms for panels and content swaps.
- With reduced motion on, use a quick fade or an instant change instead.

### Same Animation Both Ways
- Anything that opens and closes, or turns on and off, uses the same type of animation at the same speed in both directions: a fade in closes with a fade out, and a slide in closes with a slide out.
- The animations don't need to be identical. Easing may mirror (ease-out when opening and ease-in when closing).
- One-time feedback with no open or closed state, such as the error shake in `forms-and-data.md`, is exempt.
- Start motion from where it physically comes from: set `transform-origin` so a menu grows from its button and a tooltip from its anchor.
- Never use `transition: all`. List only the properties being animated (usually `opacity` and `transform`).
- To animate SVG, put the parts in a `<g>` wrapper, animate the wrapper, and set `transform-box: fill-box` and `transform-origin: center` (this avoids a Safari bug).
- To scale or move text, animate a wrapper element, not the text itself, so the text stays sharp. If it still blurs, add `will-change: transform` to the wrapper.
- With reduced motion on, provide a version without movement (fades or instant changes).

## User-Error Safeguards
- Minimum tap targets of 44×44 px. Links inside running text are exempt.
- A short delay before hover menus close.
- Invisible triangles (safe zones) that keep submenus open while the pointer moves toward them.
- Undo for destructive actions where possible, and confirmation for irreversible ones.
- Warnings before leaving a page with unsaved changes.
- Saved drafts for long forms: on the server for logged-in users, and on the device, encrypted, for logged-out users (see `connectivity-and-requests.md`), each with the lifetimes below.
- User input preserved when a submission fails.
- Flexible input formats (see `forms-and-data.md`).

## Returning After Inactivity
- When a user comes back after 30 minutes without interacting (counting time the app spent in the background or the tab was hidden), the app starts them fresh at the home screen, the way TikTok resets its feed. The app stays open and they stay signed in.
- The reset returns to the home screen or main tab, clears the in-app navigation history, closes menus, modals, and popovers, clears search terms and filters, scrolls to the top, and refreshes feeds and lists with new content.
- Some states have their own shorter timer. A checkout, a held reservation, or a held seat expires after 15 minutes (or the provider's hold time), and the user is told the hold ended.
- Returning sooner, refreshing the page, or briefly switching apps never resets anything (see Background and Resume in `connectivity-and-requests.md`).
- The reset happens when the user returns, never while they are looking at the screen.
- This applies to web apps and desktop and mobile apps. On content websites (articles, documentation, product pages), a page opened from a link or bookmark stays where it is, because the URL is the page the user chose.
- Signing out after an idle timeout is a separate rule (see `security.md`).

## Opening After a Full Quit
- When a native app, desktop app, or installed web app is fully quit and opened again, it opens on the home screen.
- Links and notifications still open what they point to, and saved drafts stay within their lifetimes (below).
- In a browser, a fresh visit to the app's address opens the home screen. Never jump automatically to the last screen the user saw.

## How Long Temporary Data Lasts
Kept items survive the reset, but nothing temporary lasts forever, so a user who comes back after a long time never has to clear out old leftovers themselves.

| Temporary data | Expires after |
|---|---|
| Screen position, search terms, filters, and scroll | 30 minutes without interaction (the reset above) |
| Checkout sessions and held reservations | 15 minutes, or the provider's hold time |
| Unsent work saved on the device while offline | 7 days |
| Drafts for logged-out users | 7 days |
| Form drafts, and unsent messages or posts | 30 days without being opened |
| Shopping cart | 30 days without changes |
| Recent searches | 90 days |

- The timer restarts whenever the user opens or changes the item.
- Expired items are removed automatically and quietly.
- When a user returns to a cart, check its prices and availability again and point out anything that changed.
- These are defaults. Adjust them to fit the app, and list the lifetimes used in the delivery summary.

## Empty States
- Every empty area shows:
  - an icon from the project's icon set
  - a short heading saying what's empty
  - one sentence explaining what goes here and why it's useful
  - one button that names the first action and teaches the user how to start ("Create your first project")
- Tell the kinds apart:
  - **First use:** explain what the area is for, and offer the first action.
  - **No results:** show what was searched or filtered, and offer to clear the filters or search again.
  - **All done** (such as an empty inbox): confirm there's nothing left to do.
- Never a blank area, or a bare "No data."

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
  - **Form results:** from the top of the screen (see `forms-and-data.md`).
  - **Background events** (an upload finishing, syncing, a lost connection): the bottom right on desktop, and the bottom on phones.
  - **A result tied to one control** (such as "Copied" or "Saved"): never a toast. Show it as text under that control (see Status Text).
- Toasts sit flush against the screen edge they come from (see Corner and Edge Popouts in `components.md`), and slide in and out the same way at the same speed. With reduced motion, they fade.
- They use the same surface color as the site's cards, never a pastel tint. Error toasts add a red icon and red text, never a red background.
- Corners away from the screen edge use about 8 px of radius: never overly rounded, and never fully square.
- Fades take about 400 ms in and out.
- Success toasts stay about 4 seconds after they have fully faded in, pausing while hovered or focused. Error toasts stay until the user closes them or submits again.
- Every toast has a close button. Its hover and focus highlight covers the full height of the toast. One toast shows at a time, and a new one replaces the old.
- Error toasts use `role="alert"`, and other toasts `role="status"`, so screen readers announce them.
- A toast never covers the field the user is working in.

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

## Permission Requests
- Ask for a permission (location, camera, microphone, notifications, contacts, and similar) at the moment a feature needs it, with a short explanation first of what it's for.
- Handle each response separately:
  - **Allowed:** continue straight into the feature.
  - **Dismissed:** the feature stays available, and the user can be asked again the next time they use it.
  - **Denied:** never ask again on a loop. Offer a fallback (such as typing an address when location is denied), and when the denial is permanent, explain how to turn the permission on in the browser or device settings.
- Check the current permission state before asking, so a user who already allowed it is never asked again.

## Dark and Hidden UX Patterns
Never use:
- Pre-checked opt-in boxes.
- Confirmshaming (such as "No thanks, I don't like saving money").
- Hidden or hard-to-find cancel, unsubscribe, or account deletion options.
- Fake urgency, countdowns, or scarcity.
- Visually weaker "reject" or "decline" buttons.
- Trick questions and double negatives.
- Items or add-ons sneaked into a cart.
- Ads disguised as content or navigation.

## Harmful or Unnecessary UX
Never use:
- Popups, newsletter modals, or permission prompts on page load (after the page has loaded, see Popups After Page Load).
- Auto-playing media with sound. Only muted, non-essential loops may play automatically, and any motion that plays automatically for more than 5 seconds next to other content has a pause, stop, or hide control.
- Forced account creation just to browse.
- Disabled paste in any field, including passwords.
- Scroll-jacking. Smooth scrolling on landing pages is allowed under the rules in `layout-patterns.md`.
- Infinite scroll that makes the footer unreachable.
- Product tours that start on their own. A guided tour is allowed only when the user starts it, and it must be keyboard accessible and close with Escape.

## Offline, Requests, and Reliability
Connection loss, request handling, failing APIs, background behavior, and reliability rules are in `connectivity-and-requests.md`.
