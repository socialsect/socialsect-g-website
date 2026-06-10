import { Resend } from "resend";
import { NextResponse } from "next/server";
import { formatContactEmail, parseContactSubmission } from "@/lib/contact";

const FROM_EMAIL = "noreply@gosocialsect.com";

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !toEmail) {
    return NextResponse.json(
      { error: "Email service is not configured." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const submission = parseContactSubmission(body);
  if (!submission) {
    return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
  }

  const { subject, text, html } = formatContactEmail(submission);
  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: `SocialSect <${FROM_EMAIL}>`,
    to: [toEmail],
    replyTo: submission.email,
    subject,
    text,
    html,
  });

  if (error) {
    console.error("Resend error:", error);
    return NextResponse.json(
      { error: "Failed to send your message. Please try again." },
      { status: 502 }
    );
  }

  return NextResponse.json({ success: true });
}
