import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";
import { confirmation, isValidEmail, notification, type Submission } from "./emails";

const AUDIENCE_ID = process.env.RESEND_AUDIENCE_ID!;
const TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "Josh@aisound.music";
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

export async function POST(req: NextRequest) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const body = await req.json();
    const { type, name, email, interest, firm, message } = body;

    if (!isValidEmail(email)) {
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
