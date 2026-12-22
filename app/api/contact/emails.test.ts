import { test } from "node:test";
import assert from "node:assert/strict";
import { escapeHtml, isValidEmail, notification, confirmation, type Submission } from "./emails.ts";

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

test("submitted message is escaped in the notification body", () => {
  const evil = notification({
    type: "investor",
    email: "e@example.com",
    message: "<img src=x onerror=alert(1)>",
  });
  assert.ok(!evil.html.includes("<img src=x onerror=alert(1)>"));
  assert.ok(evil.html.includes("&lt;img src=x onerror=alert(1)&gt;"));
});

test("submitted name is escaped in the confirmation greeting", () => {
  const evil = confirmation({
    type: "investor",
    name: "<b>Grace</b> Hopper",
    email: "e@example.com",
  });
  assert.ok(!evil.html.includes("<b>Grace</b>"));
  assert.ok(evil.html.includes("&lt;b&gt;Grace&lt;/b&gt;"));
});

test("every email carries a plain-text alternative", () => {
  const evilSubmission: Submission = {
    type: "investor",
    name: "<b>Grace</b>",
    email: "e@example.com",
    firm: "<i>Navy</i> Ventures",
    message: "<script>alert(1)</script>",
  };
  for (const e of [
    notification(early),
    confirmation(early),
    notification(investor),
    confirmation(investor),
    notification(evilSubmission),
    confirmation(evilSubmission),
  ]) {
    assert.ok(e.text.length > 0);
  }

  // The plain-text body must carry markup verbatim, not HTML-escaped: escaping
  // it would show entities like &lt;script&gt; literally to a text-mail reader.
  const evilNotification = notification(evilSubmission);
  assert.ok(evilNotification.text.includes("<script>alert(1)</script>"));
  assert.ok(!evilNotification.text.includes("&lt;"));
  assert.ok(!evilNotification.text.includes("&amp;"));

  const evilConfirmation = confirmation(evilSubmission);
  assert.ok(evilConfirmation.text.includes("<b>Grace</b>"));
  assert.ok(!evilConfirmation.text.includes("&lt;"));
  assert.ok(!evilConfirmation.text.includes("&amp;"));
});

test("isValidEmail accepts a normal address", () => {
  assert.equal(isValidEmail("ada@example.com"), true);
});

test("isValidEmail rejects an array of addresses", () => {
  assert.equal(isValidEmail(["victim1@x.com", "victim2@x.com"]), false);
});

test("isValidEmail rejects an empty string", () => {
  assert.equal(isValidEmail(""), false);
});

test("isValidEmail rejects null", () => {
  assert.equal(isValidEmail(null), false);
});

test("isValidEmail rejects a number", () => {
  assert.equal(isValidEmail(12345), false);
});

test("isValidEmail rejects a string with no @", () => {
  assert.equal(isValidEmail("not-an-email"), false);
});
