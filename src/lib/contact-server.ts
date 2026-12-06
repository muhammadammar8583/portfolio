import { createServerFn } from "@tanstack/react-start";
import nodemailer, { type Transporter } from "nodemailer";
import { z } from "zod";

const RECIPIENT_EMAIL = "ammarmalik8583@gmail.com";

const contactSchema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.email().trim().max(320),
  message: z.string().trim().min(1).max(5000),
});

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(data: { name: string; email: string; message: string }): string {
  const name = escapeHtml(data.name);
  const email = escapeHtml(data.email);
  const message = escapeHtml(data.message).replace(/\n/g, "<br>");

  return `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:0;background-color:#f4f4f7;font-family:'Segoe UI',Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f7;padding:40px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 2px 12px rgba(16,24,40,0.08);">
            <tr>
              <td style="height:6px;background:linear-gradient(90deg,#6366f1,#8b5cf6);"></td>
            </tr>
            <tr>
              <td style="padding:36px 40px 24px 40px;">
                <p style="margin:0 0 6px 0;font-size:12px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#8b5cf6;">
                  Portfolio Inquiry
                </p>
                <h1 style="margin:0;font-size:22px;line-height:1.3;color:#111827;font-weight:700;">
                  New message from ${name}
                </h1>
              </td>
            </tr>
            <tr>
              <td style="padding:0 40px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e5e7eb;">
                  <tr><td style="height:1px;"></td></tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 40px 0 40px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding-bottom:14px;">
                      <p style="margin:0 0 2px 0;font-size:12px;font-weight:600;color:#9ca3af;text-transform:uppercase;letter-spacing:0.05em;">Name</p>
                      <p style="margin:0;font-size:15px;color:#111827;">${name}</p>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <p style="margin:0 0 2px 0;font-size:12px;font-weight:600;color:#9ca3af;text-transform:uppercase;letter-spacing:0.05em;">Email</p>
                      <p style="margin:0;font-size:15px;">
                        <a href="mailto:${email}" style="color:#6366f1;text-decoration:none;">${email}</a>
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 40px 36px 40px;">
                <p style="margin:0 0 8px 0;font-size:12px;font-weight:600;color:#9ca3af;text-transform:uppercase;letter-spacing:0.05em;">Message</p>
                <div style="background-color:#f9fafb;border:1px solid #e5e7eb;border-radius:12px;padding:18px 20px;font-size:15px;line-height:1.6;color:#374151;">
                  ${message}
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 40px;background-color:#f9fafb;border-top:1px solid #e5e7eb;">
                <p style="margin:0;font-size:12px;color:#9ca3af;">
                  Sent from your portfolio's contact form &middot; Reply directly to respond to ${name}.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

let transporter: Transporter | undefined;

function getTransporter(): Transporter {
  const user = process.env["GMAIL_USER"] || RECIPIENT_EMAIL;
  const pass = process.env["GMAIL_APP_PASSWORD"];
  if (!pass) {
    throw new Error("Email sending is not configured: missing GMAIL_APP_PASSWORD secret.");
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });
  }
  return transporter;
}

export const sendContactMessage = createServerFn({ method: "POST" })
  .validator(contactSchema)
  .handler(async ({ data }) => {
    const mailer = getTransporter();

    try {
      await mailer.sendMail({
        from: `"Portfolio Contact" <${process.env["GMAIL_USER"] || RECIPIENT_EMAIL}>`,
        to: process.env["GMAIL_USER"] || RECIPIENT_EMAIL,
        replyTo: data.email,
        subject: `Portfolio Inquiry from ${data.name}`,
        text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
        html: buildEmailHtml(data),
      });
    } catch (err) {
      console.error("Failed to send contact email:", err);
      throw new Error("Failed to send message. Please try again later.");
    }

    return { ok: true } as const;
  });
