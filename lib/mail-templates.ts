import { SITE_URL } from "@/lib/seo";
import { CONTACT_CONFIRMATION } from "@/lib/mail-i18n";
import type { Locale } from "@/lib/i18n/config";

// Branded HTML emails. Email clients (Gmail, Outlook, Apple Mail) ignore most
// modern CSS, so everything here is table-based with inline styles. Every
// dynamic value goes through escapeHtml() before it reaches the markup.

const C = {
  page: "#E9E4D6", // sand
  white: "#FFFFFF",
  dark: "#2A2E1E", // site olive
  orange: "#E94B17", // site brand orange
  orangeDark: "#CD4213",
  terracotta: "#A63D22", // from the logo
  gold: "#D98E32", // from the logo
  cream: "#F6F2E8",
  text: "#2B2F1E",
  muted: "#6B6F5C",
  border: "#E3DDCB",
  eyebrow: "#F0A04B",
  starOn: "#E8A317",
  starOff: "#D8D3C2",
  okBg: "#E6F4EA",
  okText: "#1E6B34",
  warnBg: "#FEF1D6",
  warnText: "#8A5A00",
};

const WHATSAPP_URL = "https://wa.me/201002717380";
const WHATSAPP_LABEL = "+20 10 02717380";
const SITE_EMAIL = process.env.SITE_EMAIL ?? "info@bedouintrails.com";

type Dir = "ltr" | "rtl";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Escaped text with line breaks preserved.
function multiline(value: string): string {
  return escapeHtml(value).replace(/\r?\n/g, "<br>");
}

// Subjects / link text must be a single line.
export function oneLine(value: string, max = 120): string {
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, max);
}

function mailtoHref(email: string, subject?: string): string {
  const addr = email.replace(/[^A-Za-z0-9@._+\-]/g, encodeURIComponent);
  return `mailto:${addr}${subject ? `?subject=${encodeURIComponent(oneLine(subject))}` : ""}`;
}

function telHref(phone: string): string {
  return `tel:${phone.replace(/[^0-9+]/g, "")}`;
}

const sans = "'Segoe UI', -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif";
const serif = "Georgia, 'Times New Roman', serif";
const arabic = "Tahoma, 'Segoe UI', Arial, sans-serif";

// ---------- building blocks ----------

function button(label: string, href: string, kind: "primary" | "outline" = "primary"): string {
  const base = `display:inline-block;padding:14px 30px;font-family:${sans};font-size:16px;font-weight:600;line-height:1.2;text-decoration:none;border-radius:999px;`;
  const style =
    kind === "primary"
      ? `${base}background-color:${C.orange};color:${C.white};`
      : `${base}background-color:${C.white};color:${C.orange};border:2px solid ${C.orange};padding:12px 28px;`;
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="display:inline-table;margin:0 6px 12px 6px;"><tr><td align="center" bgcolor="${kind === "primary" ? C.orange : C.white}" style="border-radius:999px;"><a href="${escapeHtml(href)}" target="_blank" style="${style}">${escapeHtml(label)}</a></td></tr></table>`;
}

function paragraph(html: string, extra = ""): string {
  return `<p style="margin:0 0 16px 0;font-family:inherit;font-size:16px;line-height:1.65;color:${C.text};${extra}">${html}</p>`;
}

function quote(value: string, dir: Dir): string {
  const side = dir === "rtl" ? "right" : "left";
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px 0;"><tr><td bgcolor="${C.cream}" style="padding:16px 18px;border-${side}:4px solid ${C.orange};border-radius:8px;font-family:inherit;font-size:15px;line-height:1.65;color:${C.text};">${multiline(value)}</td></tr></table>`;
}

function detailRows(rows: { label: string; value: string }[], dir: Dir): string {
  const align = dir === "rtl" ? "right" : "left";
  const cells = rows
    .map(
      (r, i) =>
        `<tr><td style="padding:12px 0;${i < rows.length - 1 ? `border-bottom:1px solid ${C.border};` : ""}text-align:${align};"><div style="font-family:${sans};font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:${C.muted};margin-bottom:4px;">${escapeHtml(r.label)}</div><div style="font-family:inherit;font-size:16px;line-height:1.5;color:${C.text};">${r.value}</div></td></tr>`
    )
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px 0;">${cells}</table>`;
}

function badge(label: string, tone: "ok" | "warn"): string {
  const [bg, fg] = tone === "ok" ? [C.okBg, C.okText] : [C.warnBg, C.warnText];
  return `<span style="display:inline-block;padding:4px 12px;border-radius:999px;background-color:${bg};color:${fg};font-family:${sans};font-size:13px;font-weight:600;">${escapeHtml(label)}</span>`;
}

function stars(count: number): string {
  const n = Math.max(0, Math.min(5, Math.round(count)));
  const on = `<span style="color:${C.starOn};">${"★".repeat(n)}</span>`;
  const off = `<span style="color:${C.starOff};">${"★".repeat(5 - n)}</span>`;
  return `<span style="font-size:24px;letter-spacing:2px;line-height:1;">${on}${off}</span>`;
}

// ---------- page shell ----------

function layout(opts: {
  dir?: Dir;
  lang?: string;
  preheader: string;
  eyebrow?: string;
  heading: string;
  body: string; // trusted markup built from the blocks above
  tagline?: string;
  footnote?: string;
}): string {
  const dir = opts.dir ?? "ltr";
  const align = dir === "rtl" ? "right" : "left";
  const bodyFont = dir === "rtl" ? arabic : sans;
  const headFont = dir === "rtl" ? arabic : serif;
  const logo = `${SITE_URL}/img/email-logo.png`;
  const icon = `${SITE_URL}/img/email-icon.png`;
  const tagline = opts.tagline ?? "Desert adventures in Egypt's Western Desert";

  return `<!DOCTYPE html>
<html lang="${escapeHtml(opts.lang ?? "en")}" dir="${dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<title>${escapeHtml(opts.heading)}</title>
</head>
<body style="margin:0;padding:0;background-color:${C.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.page};font-size:1px;line-height:1px;">${escapeHtml(opts.preheader)}&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.page}" style="background-color:${C.page};">
<tr><td align="center" style="padding:28px 12px;">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background-color:${C.white};border-radius:18px;overflow:hidden;">
    <tr><td align="center" bgcolor="${C.white}" style="padding:26px 24px 20px 24px;">
      <a href="${SITE_URL}" target="_blank" style="text-decoration:none;"><img src="${logo}" width="200" height="82" alt="Bedouin Trails" style="display:block;border:0;outline:none;width:200px;height:auto;max-width:100%;"></a>
    </td></tr>
    <tr><td style="font-size:0;line-height:0;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
        <td width="34%" height="6" bgcolor="${C.terracotta}" style="height:6px;font-size:0;line-height:0;">&nbsp;</td>
        <td width="33%" height="6" bgcolor="${C.orange}" style="height:6px;font-size:0;line-height:0;">&nbsp;</td>
        <td width="33%" height="6" bgcolor="${C.gold}" style="height:6px;font-size:0;line-height:0;">&nbsp;</td>
      </tr></table>
    </td></tr>
    <tr><td bgcolor="${C.dark}" dir="${dir}" style="padding:34px 32px 36px 32px;text-align:${align};">
      ${opts.eyebrow ? `<div style="font-family:${sans};font-size:12px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:${C.eyebrow};margin-bottom:12px;">${escapeHtml(opts.eyebrow)}</div>` : ""}
      <h1 style="margin:0;font-family:${headFont};font-size:30px;line-height:1.25;font-weight:700;color:${C.white};">${escapeHtml(opts.heading)}</h1>
    </td></tr>
    <tr><td bgcolor="${C.white}" dir="${dir}" style="padding:32px 32px 20px 32px;text-align:${align};font-family:${bodyFont};">
      ${opts.body}
    </td></tr>
    <tr><td bgcolor="${C.cream}" align="center" style="padding:28px 24px 30px 24px;border-top:1px solid ${C.border};">
      <img src="${icon}" width="40" height="40" alt="" style="display:block;border:0;margin:0 auto 12px auto;border-radius:20px;">
      <div style="font-family:${serif};font-size:18px;font-weight:700;color:${C.dark};">Bedouin Trails</div>
      <div style="font-family:${bodyFont};font-size:13px;color:${C.muted};margin:4px 0 14px 0;">${escapeHtml(tagline)}</div>
      <div style="font-family:${sans};font-size:13px;line-height:2;color:${C.muted};">
        <a href="${SITE_URL}" target="_blank" style="display:inline-block;margin:0 9px;color:${C.orangeDark};text-decoration:none;">bedouintrails.com</a>
        <a href="${WHATSAPP_URL}" target="_blank" style="display:inline-block;margin:0 9px;color:${C.orangeDark};text-decoration:none;">WhatsApp <span dir="ltr" style="unicode-bidi:embed;">${WHATSAPP_LABEL}</span></a>
        <a href="${mailtoHref(SITE_EMAIL)}" style="display:inline-block;margin:0 9px;color:${C.orangeDark};text-decoration:none;">${escapeHtml(SITE_EMAIL)}</a>
      </div>
      ${opts.footnote ? `<div dir="${dir}" style="font-family:${bodyFont};font-size:12px;line-height:1.6;color:#8A8D79;margin-top:16px;">${escapeHtml(opts.footnote)}</div>` : ""}
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;
}

// Plain-text alternative (better deliverability, and for text-only clients).
export function htmlToText(html: string): string {
  return html
    .replace(/<head[\s\S]*?<\/head>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<div style="display:none[\s\S]*?<\/div>/i, "")
    .replace(/<img[^>]*alt="([^"]+)"[^>]*>/gi, "$1")
    .replace(/<img[^>]*>/gi, "")
    .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_m, href: string, label: string) => {
      const l = label.replace(/<[^>]+>/g, "").trim();
      if (href.startsWith("mailto:") || href.startsWith("tel:")) return l || href.replace(/^(mailto|tel):/, "");
      return l && !href.includes(l) ? `${l} (${href})` : href;
    })
    .replace(/<(br|\/p|\/h1|\/tr|\/div|\/table)[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;|&#8199;|&#847;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export type RenderedEmail = { html: string; text: string };
const done = (html: string): RenderedEmail => ({ html, text: htmlToText(html) });

// ---------- the emails ----------

export function renderContactAdminEmail(input: { name: string; email: string; phone?: string; message: string }): RenderedEmail {
  const rows = [
    { label: "Name", value: escapeHtml(input.name) },
    { label: "Email", value: `<a href="${mailtoHref(input.email)}" style="color:${C.orangeDark};text-decoration:none;">${escapeHtml(input.email)}</a>` },
    ...(input.phone ? [{ label: "Phone / WhatsApp", value: `<a href="${telHref(input.phone)}" style="color:${C.orangeDark};text-decoration:none;">${escapeHtml(input.phone)}</a>` }] : []),
  ];
  const body = `
    ${paragraph("Someone just wrote to you through the website contact form.")}
    ${detailRows(rows, "ltr")}
    <div style="font-family:${sans};font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:${C.muted};margin-bottom:8px;">Message</div>
    ${quote(input.message, "ltr")}
    <div style="text-align:center;padding:8px 0 4px 0;">
      ${button(`Reply to ${oneLine(input.name.split(/\s+/)[0] ?? "", 18) || "visitor"}`, mailtoHref(input.email, "Re: your message to Bedouin Trails"))}
    </div>`;
  return done(layout({ preheader: `${oneLine(input.name, 60)}: ${oneLine(input.message, 90)}`, eyebrow: "Website contact form", heading: "New contact message", body, footnote: "Replying to this email also reaches the visitor directly." }));
}

export function renderContactConfirmationEmail(input: { name: string; email: string }, locale: Locale): RenderedEmail {
  const copy = CONTACT_CONFIRMATION[locale] ?? CONTACT_CONFIRMATION.en;
  const dir: Dir = locale === "ar" ? "rtl" : "ltr";
  const lang = CONTACT_CONFIRMATION[locale] ? locale : "en";
  const body = `
    ${paragraph(`<strong>${copy.greeting.replace("{name}", escapeHtml(input.name))}</strong>`, "font-size:18px;")}
    ${paragraph(escapeHtml(copy.body).replace(WHATSAPP_LABEL, `<span dir="ltr" style="unicode-bidi:embed;white-space:nowrap;">${WHATSAPP_LABEL}</span>`))}
    <div style="text-align:center;padding:12px 0 6px 0;">
      ${button(copy.whatsappCta, WHATSAPP_URL)}${button(copy.tripsCta, `${SITE_URL}/${lang}/journeys`, "outline")}
    </div>
    ${paragraph(escapeHtml(copy.signoff), `margin-top:12px;color:${C.muted};`)}`;
  return done(layout({ dir, lang, preheader: copy.body.slice(0, 110), heading: copy.heading, body, tagline: copy.tagline, footnote: copy.footnote }));
}

export type ReviewNotification = {
  tripName: string;
  stars: number;
  comment: string | null;
  reviewerName: string;
  reviewerKind: "Verified booking" | "Account without a booking" | "Guest";
  published: boolean;
};

export function renderReviewNotificationEmail(input: ReviewNotification): RenderedEmail {
  const link = `${SITE_URL}/admin/reviews${input.published ? "" : "?status=pending"}`;
  const rows = [
    { label: "Trip", value: escapeHtml(input.tripName) },
    { label: "Rating", value: `${stars(input.stars)} <span style="font-size:14px;color:${C.muted};">&nbsp;${input.stars} / 5</span>` },
    { label: "From", value: `${escapeHtml(input.reviewerName || "Anonymous")} <span style="font-size:13px;color:${C.muted};">· ${escapeHtml(input.reviewerKind)}</span>` },
    { label: "Status", value: input.published ? badge("Published", "ok") : badge("Waiting for your approval", "warn") },
  ];
  const body = `
    ${paragraph(input.published ? "A verified guest review is now live on the website." : "A new review is waiting for you. It stays hidden until you approve it.")}
    ${detailRows(rows, "ltr")}
    <div style="font-family:${sans};font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:${C.muted};margin-bottom:8px;">Comment</div>
    ${quote(input.comment || "(no comment)", "ltr")}
    <div style="text-align:center;padding:8px 0 4px 0;">${button(input.published ? "Open the reviews page" : "Review and approve", link)}</div>`;
  return done(layout({ preheader: `${input.stars}/5 for ${oneLine(input.tripName, 60)}`, eyebrow: "Guest reviews", heading: input.published ? "New review published" : "New review to approve", body, footnote: "Sent automatically when a review is submitted on bedouintrails.com." }));
}

export function renderLeadEmail(input: { name: string; phone: string }): RenderedEmail {
  const rows = [
    { label: "Name", value: escapeHtml(input.name) },
    { label: "Phone / WhatsApp", value: `<a href="${telHref(input.phone)}" style="color:${C.orangeDark};text-decoration:none;">${escapeHtml(input.phone)}</a>` },
  ];
  const body = `
    ${paragraph("A visitor left their details in the safari season popup. Reach out while they are still interested.")}
    ${detailRows(rows, "ltr")}
    <div style="text-align:center;padding:8px 0 4px 0;">${button("Call now", telHref(input.phone))}</div>`;
  return done(layout({ preheader: `${oneLine(input.name, 60)} wants to hear about the safari season`, eyebrow: "Safari season popup", heading: "New lead", body, footnote: "Sent automatically from the website popup." }));
}

export function renderOtpEmail(otp: number): RenderedEmail {
  const code = String(otp).replace(/[^0-9]/g, "");
  const body = `
    ${paragraph("Use this code to continue. It expires shortly.")}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 22px 0;"><tr><td align="center" bgcolor="${C.cream}" style="padding:22px 12px;border:2px dashed ${C.orange};border-radius:12px;font-family:'Courier New',Courier,monospace;font-size:38px;font-weight:700;letter-spacing:10px;color:${C.dark};">${code}</td></tr></table>
    ${paragraph("If you didn't request this code, you can safely ignore this email. Nobody can use it without access to your inbox.", `font-size:14px;color:${C.muted};`)}`;
  return done(layout({ preheader: `Your Bedouin Trails verification code is ${code}`, eyebrow: "Security", heading: "Your verification code", body, footnote: "Never share this code with anyone." }));
}
