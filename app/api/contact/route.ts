import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";

// Zod validation schema
const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().email("Valid email is required").max(200),
  subject: z.string().min(1, "Subject is required").max(100),
  message: z.string().min(1, "Message is required").max(2000),
});

export async function POST(request: Request) {
  // Check Resend API key
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json(
      { error: "Email service not configured" },
      { status: 503 }
    );
  }

  // Parse and validate body
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON" },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { name, email, subject, message } = parsed.data;

  // Send email via Resend
  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    await resend.emails.send({
      from: "Andrea Smith Gallery <contact@andreasmithmfa.com>",
      to: ["andrea@example.com"],
      subject: `[Gallery Inquiry] ${subject} — from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        "",
        `Message:`,
        message,
      ].join("\n"),
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2B2D2F; font-size: 1.4rem; margin-bottom: 1rem;">New Gallery Inquiry</h2>
          <div style="background: #F4F1EA; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
            <p style="margin: 0.25rem 0;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 0.25rem 0;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p style="margin: 0.25rem 0;"><strong>Subject:</strong> ${subject}</p>
          </div>
          <div style="background: #FAF8F5; padding: 1rem; border-radius: 8px; border: 1px solid #E2DED6;">
            <p style="margin: 0; white-space: pre-wrap; color: #5A5F63;">${message}</p>
          </div>
          <p style="margin-top: 1rem; font-size: 0.8rem; color: #8C9196;">
            Reply directly to <a href="mailto:${email}">${email}</a> to respond.
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Resend send error:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please try again or email directly." },
      { status: 500 }
    );
  }
}
