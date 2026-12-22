# Contact form confirmation email — design

**Date:** 2026-08-13
**Status:** Approved, ready for implementation planning

## Problem

The contact form has two tabs, Early Access and Inquiry. Both notify the site owner
and neither replies to the person who submitted. A visitor fills in the form, sees a
"Done!" panel, and receives nothing — no record that their submission was received and
no address to follow up against.

Separately, the current route loses leads in two ways that this work touches directly.
A duplicate audience write throws and aborts the whole request before the notification
is sent, and a failed request produces no visible feedback in the UI at all.

## Goals

- Every submission, on both tabs, sends a confirmation to the submitter.
- The site owner keeps receiving the notification they get today.
- A failed confirmation never costs the owner a lead.
- Email copy lives in the repository, reviewable and revertible.

## Non-goals

- No test framework is introduced. Two email templates in a landing page do not justify
  one; verification is manual and scripted below.
- No React Email dependency. Plain template functions are sufficient at this size.
  Migrating later is straightforward if the emails grow elaborate.
- No hosted templates in the Resend dashboard. Keeping copy outside git costs review,
  diffing and rollback for a benefit (editing without a deploy) that is not needed yet.
- No change to `aisound.music`. This is built and verified against `aisoundmusic.club`
  and moves over by changing environment variables only.

## Decisions

| Question | Decision |
|---|---|
| Which tabs send a confirmation | Both, with wording suited to each |
| Where replies to the confirmation go | `Reply-To` set to the real mailbox (`CONTACT_TO_EMAIL`) |
| Email appearance | Lightly branded HTML — light background, single column, gold accent |
| If the confirmation send fails | Capturing the lead wins: log it, still return success |
| Implementation shape | Two sequential sends; templates extracted to their own module |

## Architecture

### New file — `app/api/contact/emails.ts`

Exports pure functions. No Resend import, no network calls, no side effects.

```ts
type Submission = {
  type: "early-access" | "investor";
  name?: string;
  email: string;
  interest?: string;   // early-access only
  firm?: string;       // investor only
  message?: string;
};

type Email = { subject: string; html: string; text: string };

export function notification(sub: Submission): Email;
export function confirmation(sub: Submission): Email;
```

Two module-private helpers:

- `layout(bodyHtml: string): string` — the branded wrapper shared by every email.
- `escapeHtml(value: string): string` — applied to every interpolated field.

### Changed file — `app/api/contact/route.ts`

Keeps orchestration only: validate, add to audience, send, respond. No HTML remains
in this file.

### Changed file — `app/components/Contact.tsx`

Both form components gain an error state. No other change.

## Branding constraints

The wordmark is **styled text, not the logo image**.

- `/logo.svg` is an SVG, and no major email client renders SVG reliably.
- Image blocking is on by default in Outlook and much of Gmail, so an image-based
  header appears as a broken box on first open.

The header is therefore the word `AuClair` in a web-safe stack, in `#E6C97A`, above a
1px rule in the same gold. Should the real logo be wanted later it must be a PNG at an
absolute HTTPS URL, and must still degrade to text when blocked.

The body is a single column, `max-width: 600px`, on a light background with dark text,
using inline styles throughout. This combination renders consistently across Gmail,
Outlook and Apple Mail including their dark modes. A dark-background design was
considered and rejected: Outlook strips background colours and Gmail's dark mode can
invert dark-on-dark text into illegibility.

## Data flow

1. `POST /api/contact` receives `{ type, ...fields }`.
2. Reject with `400` if `email` is absent. Unchanged from today.
3. Early Access only — add the contact to the Resend audience. **Best-effort:** on
   throw, log and continue.
4. Build and send the owner notification. **Awaited and critical.** `replyTo` is set to
   the submitter's address so the owner can reply directly from their inbox.
5. Only if step 4 succeeded, build and send the submitter confirmation, wrapped in its
   own `try/catch`. `replyTo` is `CONTACT_TO_EMAIL`.
6. Return `200 { success: true }`. Only a failed notification returns `500`.

No new environment variables. The confirmation's `Reply-To` reuses `CONTACT_TO_EMAIL`,
which already holds the real mailbox.

### Subject lines

| Email | Subject |
|---|---|
| Confirmation, early access | `You're on the AuClair waitlist` |
| Confirmation, inquiry | `We've received your inquiry` |
| Notification, early access | `Early Access Request — {name or email}` (unchanged) |
| Notification, inquiry | `Investor Inquiry — {firm or name or email}` (unchanged) |

### Confirmation copy

Early access — confirms the signup, sets the expectation that contact comes later, and
does not promise a date:

> Thanks for signing up. You're on the list for early access to AuClair, and we'll be
> in touch when it's ready for you. If you didn't request this, you can ignore this
> message.

Inquiry — acknowledges receipt and commits to a human reply:

> Thanks for getting in touch. We've received your inquiry and someone will reply
> personally, usually within a day or two.

Both close with a line noting the address replies reach.

## Error handling

| Failure | Behaviour |
|---|---|
| `email` missing | `400`, unchanged |
| Audience write fails | Logged via `console.error`, request continues |
| Notification send fails | `500`, form shows an error, visitor can retry |
| Confirmation send fails | Logged via `console.error`, request still returns `200` |

**The Resend SDK does not throw on API errors.** `emails.send()` and
`contacts.create()` return a `{ data, error }` envelope and resolve successfully even
when the API rejects the request; only transport-level faults reject the promise. The
returned `error` must therefore be inspected explicitly after every call.

This is a live defect, not a theoretical one. The current route wraps its sends in
`try/catch` and returns `{ success: true }` whenever the promise resolves — so a
rejected send (sandbox-sender restrictions, an invalid key, a suppressed address)
currently produces a "Done!" panel and a lead that was never delivered anywhere.
"Fails" in the table above means *either* a rejected promise *or* a non-null `error`.

The notification is the only send that can fail the request. This follows from the
decision that capturing the lead wins: from the owner's side the submission is already
safe once the notification is delivered, so a bounced confirmation — a typo'd address,
a dead mailbox — must not present as failure.

Two existing defects are corrected because they sit inside this behaviour:

**Audience writes become best-effort.** Today a throw from `contacts.create` aborts the
request before the notification sends. The likeliest cause is someone signing up twice,
so as it stands a repeat visitor silently costs a lead.

**The form gains a visible error state.** Both tabs currently run
`if (res.ok) setSubmitted(true)` with no `else`, so a `500` produces nothing — the
spinner stops and the form sits unchanged. Without this, the "visitor sees an error and
can retry" half of the failure rule does not exist in the UI. The error message appears
near the submit button and leaves the filled-in fields intact.

**Field escaping.** Every interpolated value passes through `escapeHtml`. Today a name
containing `<` or `&` mangles the email body.

## Verification

Manual, against `aisoundmusic.club` with the local dev server:

1. Submit Early Access. Confirm the notification reaches `CONTACT_TO_EMAIL` and the
   confirmation reaches the submitted address.
2. Submit Inquiry. Confirm the same two emails arrive with inquiry wording.
3. Check `Reply-To` on both: replying to the notification addresses the submitter;
   replying to the confirmation addresses `CONTACT_TO_EMAIL`.
4. Submit the same email address twice on Early Access. Confirm the duplicate no longer
   breaks the flow and the notification still arrives.
5. Set a deliberately invalid `RESEND_API_KEY` and submit. Confirm the form shows an
   error and retains the entered values.
6. Submit a name containing `<script>alert(1)</script>`. Confirm it renders as literal
   text in the received email.
7. Open a received confirmation in Gmail with dark mode enabled. Confirm it is legible.

**Caveat:** Early Access submissions write into the live "AuClair Early Access"
audience. Test against a separate audience, or delete the test contacts afterwards.

## Rollout

Local `.env.local` already carries the verified sender and destination. Production is
unaffected until the same four variables are set in Vercel, because `route.ts` falls
back to the previous hardcoded values when they are absent.
