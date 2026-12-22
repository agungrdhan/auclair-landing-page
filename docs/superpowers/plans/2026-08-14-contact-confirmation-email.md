# Contact Form Confirmation Email Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Send an automatic confirmation to anyone who submits the contact form, while keeping the owner notification and never letting a failed confirmation cost a lead.

**Architecture:** Email bodies move out of the route into a pure `emails.ts` module exporting `notification()` and `confirmation()` builders. The route becomes orchestration only: best-effort audience write, critical owner notification, best-effort submitter confirmation. Every Resend call has its returned `error` inspected, because the SDK resolves rather than throws on API rejection.

**Tech Stack:** Next.js 16.2.6 (App Router, Turbopack), React 19.2.4, TypeScript, Resend SDK 6.12.4, Node 22.23.0.

## Global Constraints

- Read `node_modules/next/dist/docs/` before writing Next-specific code. This repo's `AGENTS.md` requires it; this Next version differs from training data.
- Resend's `emails.send()` and `contacts.create()` return `{ data, error }` and **do not throw** on API errors. Check `error` explicitly after every call.
- The Resend send payload field is `replyTo` (camelCase) in SDK 6.12.4.
- No new npm dependencies. No test framework is installed.
- The test file must import with an explicit `.ts` extension (`from "./emails.ts"`). Verified on this machine: Node's type-stripping resolver fails on an extensionless relative import, and `tsc` rejects the `.ts` extension unless `allowImportingTsExtensions` is set. Task 1 Step 1 enables that flag, which is legal because `noEmit` is already true. `npm run build` was confirmed to still pass with it.
- Sender is `CONTACT_FROM_EMAIL`, falling back to `onboarding@resend.dev`. Destination is `CONTACT_TO_EMAIL`, falling back to `Josh@aisound.music`. Do not change these fallbacks.
- Email HTML: light background, single column, `max-width: 600px`, inline styles only. Wordmark is styled **text**, never an image — no email client renders SVG and image-blocking is on by default in Outlook and much of Gmail.
- Every interpolated form field passes through `escapeHtml`.
- Confirmation subject lines, verbatim: `You're on the AuClair waitlist` and `We've received your inquiry`.
- Notification subject lines are unchanged: `Early Access Request — {name or email}` and `Investor Inquiry — {firm or name or email}`.

### Deviation from the spec, flagged for approval

The spec states no test framework is introduced and verification is manual. Planning
surfaced a better option at zero cost: **Node 22.23.0 runs TypeScript directly**
(verified on this machine) and ships `node:test` and `node:assert` in core. Task 1
therefore includes a real unit test file runnable with `node --test`, with **no install
and no new dependency** — which honours the spec's intent (avoid tooling burden) while
actually testing `escapeHtml`, the one piece where a silent bug is a security-adjacent
problem.

The honest cost is one line of config: `allowImportingTsExtensions: true` in
`tsconfig.json`. It is required because Node's resolver needs the explicit `.ts`
extension while `tsc` rejects it by default. Both behaviours were verified on this
machine, and `npm run build` was confirmed to still pass with the flag set.

If this is unwanted, delete Task 1 Steps 1–3 and 5, drop `tsconfig.json` from the Step 7
commit, and rely on the end-to-end checks in Task 4.

## File Structure

| File | Responsibility |
|---|---|
| `app/api/contact/emails.ts` *(create)* | Pure email builders and HTML helpers. No network, no Resend import. |
| `app/api/contact/emails.test.ts` *(create)* | Unit tests for the builders, run via `node --test`. |
| `app/api/contact/route.ts` *(modify)* | Orchestration only: validate, audience write, two sends, respond. |
| `app/components/Contact.tsx` *(modify)* | Adds a visible error state to both forms. |

---

### Task 1: Email template module

**Files:**
- Create: `app/api/contact/emails.ts`
- Create: `app/api/contact/emails.test.ts`
- Modify: `tsconfig.json` (one line)

**Interfaces:**
- Consumes: nothing.
- Produces: `type Submission`, `type Email`, `escapeHtml(value: string): string`, `notification(sub: Submission): Email`, `confirmation(sub: Submission): Email`. Task 2 imports `notification`, `confirmation` and `Submission`.

- [ ] **Step 1: Allow `.ts` extension imports**

Add one line to `compilerOptions` in `tsconfig.json`, after `"incremental": true,`:

```json
    "allowImportingTsExtensions": true,
```

Without it, Step 5 fails with `TS5097`. Do not reformat the rest of the file — the diff should be exactly one added line.

- [ ] **Step 2: Write the failing test**

Create `app/api/contact/emails.test.ts`:

```ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { escapeHtml, notification, confirmation, type Submission } from "./emails.ts";

const early: Submission = {
  type: "early-access",
  name: "Ada Lovelace",
  email: "ada@example.com",
  interest: "Artist / Creator",
  message: "Excited",
};

const investor: Submission = {
  type: "investor",
  name: "Grace Hopper",
  email: "grace@example.com",
  firm: "Navy Ventures",
};

test("escapeHtml neutralises markup", () => {
  assert.equal(escapeHtml(`<script>alert("x")</script>`),
    "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;");
  assert.equal(escapeHtml("Tom & Jerry"), "Tom &amp; Jerry");
});

test("notification subjects match the existing format", () => {
  assert.equal(notification(early).subject, "Early Access Request — Ada Lovelace");
  assert.equal(notification(investor).subject, "Investor Inquiry — Navy Ventures");
});

test("notification falls back to email when name is absent", () => {
  assert.equal(
    notification({ type: "early-access", email: "x@y.com" }).subject,
    "Early Access Request — x@y.com",
  );
});

test("confirmation subjects are the approved copy", () => {
  assert.equal(confirmation(early).subject, "You're on the AuClair waitlist");
  assert.equal(confirmation(investor).subject, "We've received your inquiry");
});

test("submitted fields are escaped in the notification body", () => {
  const evil = notification({
    type: "investor",
    name: "<script>alert(1)</script>",
    email: "e@example.com",
  });
  assert.ok(!evil.html.includes("<script>"));
  assert.ok(evil.html.includes("&lt;script&gt;"));
});

test("every email carries a plain-text alternative", () => {
  for (const e of [notification(early), confirmation(early), notification(investor), confirmation(investor)]) {
    assert.ok(e.text.length > 0);
    assert.ok(!e.text.includes("<"));
  }
});
```

- [ ] **Step 3: Run the test to verify it fails**

Run: `node --test app/api/contact/emails.test.ts`
Expected: FAIL — cannot find module `./emails.ts`.

- [ ] **Step 4: Write the implementation**

Create `app/api/contact/emails.ts`:

```ts
export type Submission = {
  type: "early-access" | "investor";
  name?: string;
  email: string;
  interest?: string;
  firm?: string;
  message?: string;
};

export type Email = { subject: string; html: string; text: string };

const GOLD = "#E6C97A";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function layout(bodyHtml: string): string {
  return `<!doctype html>
<html>
<body style="margin:0;padding:24px;background:#F4F5F5;font-family:Helvetica,Arial,sans-serif;color:#1A1D1C;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:10px;">
<tr><td style="padding:32px 32px 0;">
<div style="font-size:22px;font-weight:bold;letter-spacing:-0.02em;color:${GOLD};">AuClair</div>
<div style="font-size:12px;color:#6B7280;margin-top:4px;">by AiSound</div>
<div style="height:1px;line-height:1px;background:${GOLD};margin:20px 0 28px;">&nbsp;</div>
</td></tr>
<tr><td style="padding:0 32px 32px;font-size:16px;line-height:1.6;">
${bodyHtml}
</td></tr>
</table>
</body>
</html>`;
}

function row(label: string, value?: string): string {
  return `<p style="margin:0 0 12px;"><strong>${label}:</strong> ${escapeHtml(value || "—")}</p>`;
}

export function notification(sub: Submission): Email {
  const isEarly = sub.type === "early-access";
  const subject = isEarly
    ? `Early Access Request — ${sub.name || sub.email}`
    : `Investor Inquiry — ${sub.firm || sub.name || sub.email}`;

  const heading = isEarly ? "New Early Access Sign-Up" : "New Investor Inquiry";
  const third = isEarly
    ? row("Profile", sub.interest || "Not specified")
    : row("Fund / Firm", sub.firm);

  const html = layout(
    `<h2 style="margin:0 0 20px;font-size:19px;">${heading}</h2>` +
      row("Name", sub.name) +
      row("Email", sub.email) +
      third +
      (sub.message
        ? `<p style="margin:16px 0 0;"><strong>Message:</strong><br/>${escapeHtml(sub.message)}</p>`
        : ""),
  );

  const text = [
    heading,
    `Name: ${sub.name || "—"}`,
    `Email: ${sub.email}`,
    isEarly ? `Profile: ${sub.interest || "Not specified"}` : `Fund / Firm: ${sub.firm || "—"}`,
    sub.message ? `Message: ${sub.message}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return { subject, html, text };
}

export function confirmation(sub: Submission): Email {
  const isEarly = sub.type === "early-access";
  const subject = isEarly
    ? "You're on the AuClair waitlist"
    : "We've received your inquiry";

  const greeting = sub.name ? `Hi ${escapeHtml(sub.name.split(" ")[0])},` : "Hi,";

  const bodyText = isEarly
    ? "Thanks for signing up. You're on the list for early access to AuClair, and we'll be in touch when it's ready for you. If you didn't request this, you can ignore this message."
    : "Thanks for getting in touch. We've received your inquiry and someone will reply personally, usually within a day or two.";

  const html = layout(
    `<p style="margin:0 0 16px;">${greeting}</p>` +
      `<p style="margin:0 0 16px;">${bodyText}</p>` +
      `<p style="margin:24px 0 0;font-size:14px;color:#6B7280;">Replies to this message reach us directly.</p>`,
  );

  const text = [
    sub.name ? `Hi ${sub.name.split(" ")[0]},` : "Hi,",
    "",
    bodyText,
    "",
    "Replies to this message reach us directly.",
    "",
    "AuClair by AiSound",
  ].join("\n");

  return { subject, html, text };
}
```

- [ ] **Step 5: Run the test to verify it passes**

Run: `node --test app/api/contact/emails.test.ts`
Expected: PASS — 6 tests.

- [ ] **Step 6: Typecheck**

Run: `npx tsc --noEmit`
Expected: no output. If it reports `TS5097`, Step 1 was skipped.

- [ ] **Step 7: Commit**

```bash
git add app/api/contact/emails.ts app/api/contact/emails.test.ts tsconfig.json
git commit -m "feat: add contact email template builders"
```

---

### Task 2: Wire the route to the builders

**Files:**
- Modify: `app/api/contact/route.ts` (replace the whole file)

**Interfaces:**
- Consumes: `notification`, `confirmation`, `Submission` from `./emails`.
- Produces: `POST` handler returning `200 { success: true }` or `500 { error: string }`.

- [ ] **Step 1: Replace the route implementation**

Replace the entire contents of `app/api/contact/route.ts`:

```ts
import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";
import { confirmation, notification, type Submission } from "./emails";

const resend = new Resend(process.env.RESEND_API_KEY);
const AUDIENCE_ID = process.env.RESEND_AUDIENCE_ID!;
const TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "Josh@aisound.music";
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { type, name, email, interest, firm, message } = body;

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const submission: Submission = {
      type: type === "early-access" ? "early-access" : "investor",
      name,
      email,
      interest,
      firm,
      message,
    };

    // Best-effort: a duplicate sign-up must not cost us the lead.
    if (submission.type === "early-access") {
      const { error } = await resend.contacts.create({
        email,
        firstName: name?.split(" ")[0] ?? "",
        lastName: name?.split(" ").slice(1).join(" ") ?? "",
        audienceId: AUDIENCE_ID,
        unsubscribed: false,
      });
      if (error) console.error("Audience write failed:", error);
    }

    // Critical: the only send whose failure fails the request.
    const owner = notification(submission);
    const { error: notifyError } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject: owner.subject,
      html: owner.html,
      text: owner.text,
    });

    if (notifyError) {
      console.error("Notification send failed:", notifyError);
      return NextResponse.json({ error: "Failed to send" }, { status: 500 });
    }

    // Best-effort: the lead is already captured.
    const reply = confirmation(submission);
    const { error: confirmError } = await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      replyTo: TO_EMAIL,
      subject: reply.subject,
      html: reply.html,
      text: reply.text,
    });

    if (confirmError) console.error("Confirmation send failed:", confirmError);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}
```

- [ ] **Step 2: Typecheck and lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: tsc silent. Lint reports the pre-existing `Cannot access refs during render` error at `app/components/Team.tsx:348` and 14 warnings — **this is expected and unrelated**. No new problems in `route.ts`.

- [ ] **Step 3: Commit**

```bash
git add app/api/contact/route.ts
git commit -m "feat: send confirmation email and check Resend error responses"
```

---

### Task 3: Visible error state on both forms

**Files:**
- Modify: `app/components/Contact.tsx` — `EarlyAccessForm` (around lines 34–61) and `InvestorForm` (around lines 156–183)

**Interfaces:**
- Consumes: the `POST /api/contact` contract from Task 2.
- Produces: no exports. UI change only.

- [ ] **Step 1: Add error state to `EarlyAccessForm`**

In `EarlyAccessForm`, add the state declaration after the existing `submitting` state:

```tsx
  const [error, setError] = useState(false);
```

Replace its `handleSubmit` body with:

```tsx
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "early-access", ...form }),
      });
      if (res.ok) setSubmitted(true);
      else setError(true);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };
```

- [ ] **Step 2: Render the error in `EarlyAccessForm`**

Replace the closing note (currently `<p ...>No spam. Early access and product updates only.</p>`) with:

```tsx
      {error ? (
        <p className="text-[#E58177] text-sm text-center mt-3" role="alert">
          Something went wrong sending that. Please try again, or email us directly.
        </p>
      ) : (
        <p className="text-[#4D5560] text-sm text-center mt-3">
          No spam. Early access and product updates only.
        </p>
      )}
```

- [ ] **Step 3: Add error state to `InvestorForm`**

In `InvestorForm`, add after the existing `submitting` state:

```tsx
  const [error, setError] = useState(false);
```

Replace its `handleSubmit` body with:

```tsx
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "investor", ...form }),
      });
      if (res.ok) setSubmitted(true);
      else setError(true);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };
```

- [ ] **Step 4: Render the error in `InvestorForm`**

Replace its closing note (currently `<p ...>We look forward to connecting with you soon.</p>`) with:

```tsx
      {error ? (
        <p className="text-[#E58177] text-sm text-center mt-3" role="alert">
          Something went wrong sending that. Please try again, or email us directly.
        </p>
      ) : (
        <p className="text-[#4D5560] text-sm text-center mt-3">
          We look forward to connecting with you soon.
        </p>
      )}
```

- [ ] **Step 5: Typecheck and lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: tsc silent. Same single pre-existing `Team.tsx:348` lint error as before, no new ones.

- [ ] **Step 6: Commit**

```bash
git add app/components/Contact.tsx
git commit -m "fix: show an error when a contact submission fails"
```

---

### Task 4: End-to-end verification

**Files:** none modified. This task produces evidence, not code.

**Interfaces:**
- Consumes: Tasks 1–3.
- Produces: a verified working feature.

> **Before starting:** early-access submissions write into the live "AuClair Early Access" audience. Either point `RESEND_AUDIENCE_ID` at a separate test audience for the duration, or delete the test contacts afterwards.

- [ ] **Step 1: Restart the dev server**

The server must restart to pick up `.env.local`. Use the preview tooling, not a bare shell command.
Expected in the log: `Environments: .env.local` and `Ready in ~250ms`.

- [ ] **Step 2: Submit an inquiry**

Submit the Inquiry tab with a real name, `CONTACT_TO_EMAIL` as the address, and a firm.
Expected: success panel; notification and confirmation both arrive; confirmation subject is `We've received your inquiry`.

- [ ] **Step 3: Check Reply-To on both messages**

Expected: replying to the notification addresses the submitter; replying to the confirmation addresses `CONTACT_TO_EMAIL`.

- [ ] **Step 4: Submit early access, then submit it a second time**

Expected: both submissions succeed; the second logs `Audience write failed:` in the server output but still returns success and still sends both emails.

- [ ] **Step 5: Force a notification failure**

Temporarily set `RESEND_API_KEY=re_invalid` in `.env.local`, restart, and submit.
Expected: the form shows "Something went wrong sending that", the entered values remain, and the server logs `Notification send failed:`. **Restore the real key and restart afterwards.**

- [ ] **Step 6: Submit a name containing markup**

Use `<script>alert(1)</script>` as the name.
Expected: it appears as literal text in the received email; no rendered element.

- [ ] **Step 7: Open a confirmation in Gmail dark mode**

Expected: legible — gold wordmark on white, dark body text, no inverted-to-invisible text.

- [ ] **Step 8: Commit any fixes and report**

Report which of steps 2–7 passed, with the actual observed output. Do not claim success for a step that was not run.

## Self-Review

**Spec coverage.** Both tabs confirmed (Task 1 `confirmation`, Task 2 wiring). Reply-To to the real mailbox (Task 2). Lightly branded HTML, text wordmark (Task 1 `layout`). Lead-capture-wins failure rule (Task 2). Audience best-effort (Task 2). Form error state (Task 3). `escapeHtml` (Task 1). No new env vars (Task 2 uses `CONTACT_TO_EMAIL` for the confirmation's Reply-To). Verification list maps to Task 4 Steps 2–7. Rollout needs no task — the fallbacks are unchanged.

**Placeholder scan.** No TBD/TODO. Every code step carries complete code. Every verification step names the command and the expected output.

**Type consistency.** `Submission` and `Email` are defined once in Task 1 and imported unchanged in Task 2. `notification`/`confirmation` keep the same names and `(sub: Submission) => Email` signature throughout. `escapeHtml` is exported for the test and used internally. Task 2's destructuring of `{ error }` matches the SDK's `{ data, error }` envelope confirmed in `node_modules/resend/dist/index.d.mts:122`.

**Known gap.** The plan does not test the rendered HTML against real email clients beyond the single Gmail dark-mode check in Task 4 Step 7. Full client-matrix testing needs a service such as Litmus and is out of scope.
