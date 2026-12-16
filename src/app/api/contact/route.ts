import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { IDENTITY } from "@/data/portfolio";

export const runtime = "nodejs";

const RECIPIENT_EMAILS = [
  "jaiyanthofficial@gmail.com",
  "jaiyanthoffl@gmail.com",
  "jaiyanthkavitha.b@gmail.com",
];

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  topic: z
    .string()
    .trim()
    .min(2, "Please add what you'd like to speak about.")
    .max(160)
    .optional(),
  subject: z.string().trim().max(160).optional(),
  message: z
    .string()
    .trim()
    .min(5, "Please share a brief note about what you'd like to discuss.")
    .max(4000),
});

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildEmailHtml(data: {
  name: string;
  email: string;
  topic: string;
  message: string;
}) {
  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #F5F0E6; padding: 24px; border: 2px solid #111111; border-radius: 16px;">
      <div style="background: #FFFFFF; border: 2px solid #111111; border-radius: 12px; padding: 24px;">
        <p style="margin: 0 0 8px; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #6C47FF;">
          Portfolio Message
        </p>
        <h2 style="margin: 0 0 16px; font-size: 20px; color: #111111;">
          ${escapeHtml(data.topic)}
        </h2>
        <div style="background: #FAF8F5; border: 1px solid #111111; border-radius: 8px; padding: 12px 16px; margin-bottom: 16px; font-size: 14px; color: #111111;">
          <div><strong>From:</strong> ${escapeHtml(data.name)}</div>
          <div><strong>Email:</strong> <a href="mailto:${escapeHtml(data.email)}" style="color: #6C47FF;">${escapeHtml(data.email)}</a></div>
        </div>
        <div style="font-size: 15px; line-height: 1.6; color: #222222; white-space: pre-wrap;">${escapeHtml(data.message)}</div>
      </div>
    </div>
  `;
}

export async function POST(request: Request) {
  try {
    const rawBody = await request.json();
    const parsed = contactSchema.safeParse(rawBody);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || "Please fill out all required fields.";
      return NextResponse.json(
        { success: false, delivered: false, error: firstError },
        { status: 400 }
      );
    }

    const { name, email, message } = parsed.data;
    const topic = parsed.data.topic || parsed.data.subject || "Portfolio Inquiry";
    const emailSubject = `[Portfolio] ${topic} — from ${name}`;
    const plainText = `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\nMessage:\n${message}`;
    const html = buildEmailHtml({ name, email, topic, message });
    const recipients = process.env.CONTACT_TO_EMAIL
      ? process.env.CONTACT_TO_EMAIL.split(",").map((addr) => addr.trim()).filter(Boolean)
      : RECIPIENT_EMAILS;

    // 1. Nodemailer via Gmail App Password or Custom SMTP
    const smtpUser = process.env.SMTP_USER || process.env.GMAIL_USER;
    const smtpPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;

    if (smtpUser && smtpPass) {
      try {
        const transporter = process.env.SMTP_HOST
          ? nodemailer.createTransport({
              host: process.env.SMTP_HOST,
              port: Number(process.env.SMTP_PORT || 587),
              secure: process.env.SMTP_SECURE === "true" || Number(process.env.SMTP_PORT) === 465,
              auth: { user: smtpUser, pass: smtpPass },
            })
          : nodemailer.createTransport({
              service: "gmail",
              auth: { user: smtpUser, pass: smtpPass },
            });

        await transporter.sendMail({
          from: `"${name.replace(/"/g, "")} via Portfolio" <${smtpUser}>`,
          to: recipients,
          replyTo: email,
          subject: emailSubject,
          text: plainText,
          html,
        });

        return NextResponse.json({
          success: true,
          delivered: true,
          provider: "smtp",
          message: "Message sent! Jaiyanth will get back to you shortly.",
        });
      } catch (smtpErr) {
        console.error("SMTP sendMail error:", smtpErr);
      }
    }

    // 2. Resend API if RESEND_API_KEY is configured
    if (process.env.RESEND_API_KEY) {
      try {
        const resendRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          signal: AbortSignal.timeout(5000),
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
            to: recipients,
            subject: emailSubject,
            reply_to: email,
            text: plainText,
            html,
          }),
        });

        if (resendRes.ok) {
          return NextResponse.json({
            success: true,
            delivered: true,
            provider: "resend",
            message: "Message sent! Jaiyanth will get back to you shortly.",
          });
        }
      } catch (resendErr) {
        console.error("Resend error:", resendErr);
      }
    }

    // 3. Web3Forms API if WEB3FORMS_ACCESS_KEY is configured
    if (process.env.WEB3FORMS_ACCESS_KEY) {
      try {
        const web3Res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          signal: AbortSignal.timeout(5000),
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: process.env.WEB3FORMS_ACCESS_KEY,
            name,
            email,
            subject: emailSubject,
            message: `Topic: ${topic}\n\n${message}`,
            to: recipients.join(","),
            from_name: `${name} (Portfolio)`,
          }),
        });

        const web3Data = await web3Res.json();
        if (web3Res.ok && web3Data.success) {
          return NextResponse.json({
            success: true,
            delivered: true,
            provider: "web3forms",
            message: "Message sent! Jaiyanth will get back to you shortly.",
          });
        }
      } catch (web3Err) {
        console.error("Web3Forms error:", web3Err);
      }
    }

    // 4. FormSubmit.co fallback (primary + _cc to secondary addresses)
    try {
      const origin = request.headers.get("origin") || "https://jaiyanthb.vercel.app";
      const [primaryRecipient, ...ccRecipients] = recipients;
      const fsRes = await fetch(`https://formsubmit.co/ajax/${primaryRecipient || IDENTITY.email}`, {
        method: "POST",
        signal: AbortSignal.timeout(4500),
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: origin,
          Referer: `${origin}/`,
        },
        body: JSON.stringify({
          name,
          email,
          _subject: emailSubject,
          _replyto: email,
          ...(ccRecipients.length > 0 ? { _cc: ccRecipients.join(",") } : {}),
          topic,
          message: plainText,
          _captcha: "false",
        }),
      });

      const fsText = await fsRes.text();
      let fsData: { success?: boolean | string; message?: string } = {};
      try {
        fsData = JSON.parse(fsText);
      } catch {
        fsData = {};
      }

      if (fsRes.ok && (fsData.success === "true" || fsData.success === true)) {
        return NextResponse.json({
          success: true,
          delivered: true,
          provider: "formsubmit",
          message: "Message sent to all three inboxes!",
        });
      }

      if (typeof fsData.message === "string" && fsData.message.toLowerCase().includes("activation")) {
        console.warn("FormSubmit activation pending:", fsData.message);
      }
    } catch (fsErr) {
      console.warn("FormSubmit fetch error:", fsErr);
    }

    // 5. No server mail provider active yet — return Gmail Web Compose + mailto URLs
    const [primary, ...cc] = recipients;
    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      primary
    )}&cc=${encodeURIComponent(cc.join(","))}&su=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(plainText)}`;

    return NextResponse.json(
      {
        success: true,
        delivered: false,
        fallbackMailto: true,
        gmailComposeUrl,
        recipients,
        message:
          "Server email is awaiting activation — click below to send directly via Gmail.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      {
        success: false,
        delivered: false,
        fallbackMailto: true,
        error: "Server processing error.",
      },
      { status: 500 }
    );
  }
}
