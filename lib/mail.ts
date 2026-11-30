import "server-only";
import { Resend } from "resend";
import nodemailer from "nodemailer";
import {
  oneLine,
  renderContactAdminEmail,
  renderContactConfirmationEmail,
  renderLeadEmail,
  renderOtpEmail,
  renderReviewNotificationEmail,
  type ReviewNotification,
} from "@/lib/mail-templates";
import { CONTACT_CONFIRMATION } from "@/lib/mail-i18n";
import type { Locale } from "@/lib/i18n/config";

export type { ReviewNotification };

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

// Nodemailer talks to Resend's SMTP service. Same API key as the Resend SDK:
// SMTP username is always "resend", the password is the API key.
const SMTP_PORT = Number(process.env.SMTP_PORT ?? 465);
const smtp = process.env.RESEND_API_KEY
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST ?? "smtp.resend.com",
      port: SMTP_PORT,
      secure: SMTP_PORT === 465,
      auth: { user: "resend", pass: process.env.RESEND_API_KEY },
      connectionTimeout: 8_000,
      greetingTimeout: 8_000,
      socketTimeout: 15_000,
    })
  : null;
const FROM = process.env.MAIL_FROM ?? "Bedouin Trails <no-reply@bedouintrails.com>";
const SITE_EMAIL = process.env.SITE_EMAIL ?? "info@bedouintrails.com";
const CONTACT_INBOX = process.env.CONTACT_INBOX_EMAIL ?? SITE_EMAIL;
const INFO_FROM = `Bedouin Trails <${SITE_EMAIL}>`;

type SendPayload = { from: string; to: string; replyTo?: string; subject: string; html: string; text?: string };

// Sends through Nodemailer (Resend SMTP). If SMTP fails for any reason it falls
// back to the Resend API, so a mail-transport problem alone never drops a
// message. THROWS only if both fail. Only error codes/messages are logged:
// no keys, no recipients, no message bodies.
async function deliver(payload: SendPayload): Promise<void> {
  if (!resend || !smtp) {
    if (process.env.NODE_ENV === "production") throw new Error("Email is not configured (RESEND_API_KEY is missing).");
    console.log(`[mail:dev] ${payload.subject}`);
    return;
  }

  try {
    await smtp.sendMail(payload);
    return;
  } catch (err) {
    const e = err as { code?: string; message?: string };
    console.error(`[mail] SMTP send failed (${e.code ?? "no code"}): ${e.message ?? "unknown"}. Falling back to the Resend API.`);
  }

  const { error } = await resend.emails.send(payload);
  if (error) throw new Error(`Resend rejected the email (${error.name}): ${error.message}`);
}

// For emails that must never break the request that triggered them.
async function deliverQuietly(payload: SendPayload): Promise<void> {
  try {
    await deliver(payload);
  } catch (err) {
    console.error("[mail] non-critical email failed:", err instanceof Error ? err.message : "unknown error");
  }
}

export async function sendOtpEmail(to: string, otp: number): Promise<void> {
  const subject = "Your verification code";
  const { html, text } = renderOtpEmail(otp);

  if (!resend) {
    console.log(`[mail:dev] OTP for ${to}: ${otp}`);
    return;
  }

  await resend.emails.send({ from: FROM, to, subject, html, text });
}

// Contact messages are not stored anywhere else, so a failure here must reach
// the caller (it throws) instead of being swallowed.
export async function sendContactEmail(input: { name: string; email: string; phone?: string; message: string }): Promise<void> {
  const { html, text } = renderContactAdminEmail(input);
  await deliver({
    from: INFO_FROM,
    to: CONTACT_INBOX,
    replyTo: input.email,
    subject: `New contact form message from ${oneLine(input.name, 80)}`,
    html,
    text,
  });
}

// "We got your message" copy for the visitor. Best-effort: never throws.
export async function sendContactConfirmationEmail(input: { name: string; email: string }, locale: Locale = "en"): Promise<void> {
  const copy = CONTACT_CONFIRMATION[locale] ?? CONTACT_CONFIRMATION.en;
  const { html, text } = renderContactConfirmationEmail(input, locale);
  await deliverQuietly({ from: INFO_FROM, to: input.email, replyTo: SITE_EMAIL, subject: copy.subject, html, text });
}

// Tells the admin a review arrived. Best-effort: never throws.
export async function sendReviewNotificationEmail(input: ReviewNotification): Promise<void> {
  const status = input.published ? "published" : "waiting for your approval";
  const { html, text } = renderReviewNotificationEmail(input);
  await deliverQuietly({
    from: INFO_FROM,
    to: CONTACT_INBOX,
    subject: `New ${input.stars}-star review for ${oneLine(input.tripName, 80)} (${status})`,
    html,
    text,
  });
}

export async function sendLeadEmail(input: { name: string; phone: string }): Promise<void> {
  const { html, text } = renderLeadEmail(input);
  await deliver({
    from: INFO_FROM,
    to: CONTACT_INBOX,
    subject: `New safari season lead from ${oneLine(input.name, 80)}`,
    html,
    text,
  });
}
