export type Submission = {
  type: "early-access" | "investor";
  name?: string;
  email: string;
  interest?: string;
  firm?: string;
  message?: string;
};

export type Email = { subject: string; html: string; text: string };

// Palette lifted from the site (app/globals.css @theme).
const GOLD = "#E6C97A";
const GROUND = "#08090A"; // page background
const SURFACE = "#0D0F0E"; // card background
const BORDER = "#1E2422";
const TEXT = "#FFFFFF";
const MUTED = "#9CA3AF";

// Email clients will not render SVG, so the wordmark is a PNG served
// over absolute HTTPS. Falls back to alt text when images are blocked.
const LOGO_URL = "https://www.aisound.music/email-logo.png";

export function isValidEmail(value: unknown): value is string {
  return typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function layout(bodyHtml: string): string {
  // bgcolor attributes sit alongside inline styles because Outlook desktop
  // ignores CSS backgrounds on tables. Every text element carries an explicit
  // colour so nothing inherits a client's default dark-on-dark.
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
</head>
<body bgcolor="${GROUND}" style="margin:0;padding:0;background-color:${GROUND};font-family:Helvetica,Arial,sans-serif;color:${TEXT};">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="${GROUND}" style="background-color:${GROUND};margin:0;padding:0;">
<tr><td align="center" style="padding:24px;">

<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" bgcolor="${SURFACE}" style="width:100%;max-width:600px;background-color:${SURFACE};border:1px solid ${BORDER};border-radius:12px;">
<tr><td style="padding:28px 32px 0;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
<tr><td align="right" style="text-align:right;">
<img src="${LOGO_URL}" width="160" height="48" alt="AuClair by AiSound"
     style="display:inline-block;width:160px;height:48px;border:0;outline:none;text-decoration:none;">
</td></tr>
</table>
<div style="height:1px;line-height:1px;font-size:0;background-color:${GOLD};margin:22px 0 28px;">&nbsp;</div>
</td></tr>
<tr><td style="padding:0 32px 32px;font-size:16px;line-height:1.65;color:${TEXT};">
${bodyHtml}
</td></tr>
</table>

</td></tr>
</table>
</body>
</html>`;
}

function row(label: string, value?: string): string {
  return (
    `<p style="margin:0 0 12px;color:${TEXT};font-size:16px;line-height:1.6;">` +
    `<strong style="color:${MUTED};font-weight:normal;">${label}:</strong> ` +
    `${escapeHtml(value || "—")}</p>`
  );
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
    `<h2 style="margin:0 0 20px;font-size:20px;font-weight:bold;color:${GOLD};">${heading}</h2>` +
      row("Name", sub.name) +
      row("Email", sub.email) +
      third +
      (sub.message
        ? `<p style="margin:20px 0 0;color:${TEXT};font-size:16px;line-height:1.6;">` +
          `<strong style="color:${MUTED};font-weight:normal;">Message:</strong><br/>` +
          `${escapeHtml(sub.message)}</p>`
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
    ? "Thanks for signing up. You'll be among the first to hear when AuClair is ready, and we'll send occasional product updates along the way."
    : "Thanks for getting in touch. We've received your inquiry and someone from our team will reply personally.";

  // Someone can enter an address that isn't theirs, so waitlist signups get
  // an opt-out line. Inquiries are a deliberate act and don't need one.
  const note = isEarly ? "If you didn't sign up, you can ignore this message." : "";

  const html = layout(
    `<p style="margin:0 0 18px;color:${TEXT};font-size:16px;line-height:1.65;">${greeting}</p>` +
      `<p style="margin:0 0 18px;color:${TEXT};font-size:16px;line-height:1.65;">${bodyText}</p>` +
      (note
        ? `<p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:${MUTED};">${note}</p>`
        : "") +
      `<p style="margin:28px 0 0;font-size:14px;line-height:1.6;color:${MUTED};">Replies to this message reach us directly.</p>`,
  );

  const text = [
    sub.name ? `Hi ${sub.name.split(" ")[0]},` : "Hi,",
    "",
    bodyText,
    ...(note ? ["", note] : []),
    "",
    "Replies to this message reach us directly.",
    "",
    "AuClair by AiSound",
  ].join("\n");

  return { subject, html, text };
}
