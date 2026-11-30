import type { Locale } from "@/lib/i18n/config";

// Customer-facing "we got your message" email, one entry per site language.
// `{name}` is replaced with the (HTML-escaped) visitor name.
type ConfirmationCopy = { subject: string; greeting: string; body: string; signoff: string };

const WHATSAPP = "+20 10 02717380";

export const CONTACT_CONFIRMATION: Record<Locale, ConfirmationCopy> = {
  en: {
    subject: "We received your message – Bedouin Trails",
    greeting: "Hi {name},",
    body: `Thank you for contacting Bedouin Trails. We have received your message and our team will get back to you shortly. If your question is urgent, message us on WhatsApp: ${WHATSAPP}.`,
    signoff: "The Bedouin Trails team",
  },
  ar: {
    subject: "لقد استلمنا رسالتك – بدوين تريلز",
    greeting: "مرحبًا {name}،",
    body: `شكرًا لتواصلك مع بدوين تريلز. لقد استلمنا رسالتك وسيرد عليك فريقنا قريبًا. إذا كان استفسارك عاجلًا، تواصل معنا عبر واتساب: ${WHATSAPP}.`,
    signoff: "فريق بدوين تريلز",
  },
  de: {
    subject: "Wir haben Ihre Nachricht erhalten – Bedouin Trails",
    greeting: "Hallo {name},",
    body: `vielen Dank für Ihre Nachricht an Bedouin Trails. Wir haben sie erhalten und unser Team meldet sich in Kürze bei Ihnen. Wenn es eilig ist, schreiben Sie uns auf WhatsApp: ${WHATSAPP}.`,
    signoff: "Ihr Bedouin-Trails-Team",
  },
  es: {
    subject: "Hemos recibido tu mensaje – Bedouin Trails",
    greeting: "Hola {name}:",
    body: `Gracias por contactar con Bedouin Trails. Hemos recibido tu mensaje y nuestro equipo te responderá en breve. Si es urgente, escríbenos por WhatsApp: ${WHATSAPP}.`,
    signoff: "El equipo de Bedouin Trails",
  },
  fr: {
    subject: "Nous avons bien reçu votre message – Bedouin Trails",
    greeting: "Bonjour {name},",
    body: `Merci d'avoir contacté Bedouin Trails. Nous avons bien reçu votre message et notre équipe vous répondra très prochainement. Si c'est urgent, écrivez-nous sur WhatsApp : ${WHATSAPP}.`,
    signoff: "L'équipe Bedouin Trails",
  },
  it: {
    subject: "Abbiamo ricevuto il tuo messaggio – Bedouin Trails",
    greeting: "Ciao {name},",
    body: `Grazie per aver contattato Bedouin Trails. Abbiamo ricevuto il tuo messaggio e il nostro team ti risponderà a breve. Se è urgente, scrivici su WhatsApp: ${WHATSAPP}.`,
    signoff: "Il team di Bedouin Trails",
  },
  nl: {
    subject: "We hebben je bericht ontvangen – Bedouin Trails",
    greeting: "Hallo {name},",
    body: `Bedankt voor je bericht aan Bedouin Trails. We hebben het ontvangen en ons team neemt binnenkort contact met je op. Is het dringend? Stuur ons dan een bericht via WhatsApp: ${WHATSAPP}.`,
    signoff: "Het Bedouin Trails-team",
  },
  pt: {
    subject: "Recebemos a sua mensagem – Bedouin Trails",
    greeting: "Olá {name},",
    body: `Obrigado por contactar a Bedouin Trails. Recebemos a sua mensagem e a nossa equipa responderá em breve. Se for urgente, envie-nos uma mensagem no WhatsApp: ${WHATSAPP}.`,
    signoff: "A equipa da Bedouin Trails",
  },
  zh: {
    subject: "我们已收到您的留言 – Bedouin Trails",
    greeting: "{name}，您好：",
    body: `感谢您联系 Bedouin Trails。我们已收到您的留言，团队会尽快回复您。如有急事，请通过 WhatsApp 联系我们：${WHATSAPP}。`,
    signoff: "Bedouin Trails 团队",
  },
};
