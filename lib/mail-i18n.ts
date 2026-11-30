import type { Locale } from "@/lib/i18n/config";

// Customer-facing "we got your message" email, one entry per site language.
// `{name}` is replaced with the (HTML-escaped) visitor name.
type ConfirmationCopy = {
  subject: string;
  heading: string;
  greeting: string;
  body: string;
  signoff: string;
  whatsappCta: string;
  tripsCta: string;
  tagline: string;
  footnote: string;
};

const WHATSAPP = "+20 10 02717380";

export const CONTACT_CONFIRMATION: Record<Locale, ConfirmationCopy> = {
  en: {
    subject: "We received your message – Bedouin Trails",
    heading: "We have received your message",
    greeting: "Hi {name},",
    body: `Thank you for contacting Bedouin Trails. We have received your message and our team will get back to you shortly. If your question is urgent, message us on WhatsApp: ${WHATSAPP}.`,
    signoff: "The Bedouin Trails team",
    whatsappCta: "Chat on WhatsApp",
    tripsCta: "Explore our trips",
    tagline: "Desert adventures in Egypt's Western Desert",
    footnote: "You're receiving this email because you contacted Bedouin Trails through our website.",
  },
  ar: {
    subject: "لقد استلمنا رسالتك – بدوين تريلز",
    heading: "لقد استلمنا رسالتك",
    greeting: "مرحبًا {name}،",
    body: `شكرًا لتواصلك مع بدوين تريلز. لقد استلمنا رسالتك وسيرد عليك فريقنا قريبًا. إذا كان استفسارك عاجلًا، تواصل معنا عبر واتساب: ${WHATSAPP}.`,
    signoff: "فريق بدوين تريلز",
    whatsappCta: "تواصل عبر واتساب",
    tripsCta: "استكشف رحلاتنا",
    tagline: "مغامرات الصحراء في الصحراء الغربية بمصر",
    footnote: "وصلتك هذه الرسالة لأنك تواصلت مع بدوين تريلز عبر موقعنا الإلكتروني.",
  },
  de: {
    subject: "Wir haben Ihre Nachricht erhalten – Bedouin Trails",
    heading: "Wir haben Ihre Nachricht erhalten",
    greeting: "Hallo {name},",
    body: `vielen Dank für Ihre Nachricht an Bedouin Trails. Wir haben sie erhalten und unser Team meldet sich in Kürze bei Ihnen. Wenn es eilig ist, schreiben Sie uns auf WhatsApp: ${WHATSAPP}.`,
    signoff: "Ihr Bedouin-Trails-Team",
    whatsappCta: "Per WhatsApp schreiben",
    tripsCta: "Unsere Reisen entdecken",
    tagline: "Wüstenabenteuer in Ägyptens Westlicher Wüste",
    footnote: "Sie erhalten diese E-Mail, weil Sie Bedouin Trails über unsere Website kontaktiert haben.",
  },
  es: {
    subject: "Hemos recibido tu mensaje – Bedouin Trails",
    heading: "Hemos recibido tu mensaje",
    greeting: "Hola {name}:",
    body: `Gracias por contactar con Bedouin Trails. Hemos recibido tu mensaje y nuestro equipo te responderá en breve. Si es urgente, escríbenos por WhatsApp: ${WHATSAPP}.`,
    signoff: "El equipo de Bedouin Trails",
    whatsappCta: "Escríbenos por WhatsApp",
    tripsCta: "Descubre nuestros viajes",
    tagline: "Aventuras en el Desierto Occidental de Egipto",
    footnote: "Recibes este correo porque contactaste con Bedouin Trails a través de nuestra web.",
  },
  fr: {
    subject: "Nous avons bien reçu votre message – Bedouin Trails",
    heading: "Nous avons bien reçu votre message",
    greeting: "Bonjour {name},",
    body: `Merci d'avoir contacté Bedouin Trails. Nous avons bien reçu votre message et notre équipe vous répondra très prochainement. Si c'est urgent, écrivez-nous sur WhatsApp : ${WHATSAPP}.`,
    signoff: "L'équipe Bedouin Trails",
    whatsappCta: "Écrivez-nous sur WhatsApp",
    tripsCta: "Découvrir nos voyages",
    tagline: "Aventures dans le désert occidental d'Égypte",
    footnote: "Vous recevez cet e-mail car vous avez contacté Bedouin Trails via notre site.",
  },
  it: {
    subject: "Abbiamo ricevuto il tuo messaggio – Bedouin Trails",
    heading: "Abbiamo ricevuto il tuo messaggio",
    greeting: "Ciao {name},",
    body: `Grazie per aver contattato Bedouin Trails. Abbiamo ricevuto il tuo messaggio e il nostro team ti risponderà a breve. Se è urgente, scrivici su WhatsApp: ${WHATSAPP}.`,
    signoff: "Il team di Bedouin Trails",
    whatsappCta: "Scrivici su WhatsApp",
    tripsCta: "Scopri i nostri viaggi",
    tagline: "Avventure nel Deserto Occidentale d'Egitto",
    footnote: "Ricevi questa email perché hai contattato Bedouin Trails tramite il nostro sito.",
  },
  nl: {
    subject: "We hebben je bericht ontvangen – Bedouin Trails",
    heading: "We hebben je bericht ontvangen",
    greeting: "Hallo {name},",
    body: `Bedankt voor je bericht aan Bedouin Trails. We hebben het ontvangen en ons team neemt binnenkort contact met je op. Is het dringend? Stuur ons dan een bericht via WhatsApp: ${WHATSAPP}.`,
    signoff: "Het Bedouin Trails-team",
    whatsappCta: "Chat via WhatsApp",
    tripsCta: "Bekijk onze reizen",
    tagline: "Woestijnavonturen in Egypte's Westelijke Woestijn",
    footnote: "Je ontvangt deze e-mail omdat je contact hebt opgenomen met Bedouin Trails via onze website.",
  },
  pt: {
    subject: "Recebemos a sua mensagem – Bedouin Trails",
    heading: "Recebemos a sua mensagem",
    greeting: "Olá {name},",
    body: `Obrigado por contactar a Bedouin Trails. Recebemos a sua mensagem e a nossa equipa responderá em breve. Se for urgente, envie-nos uma mensagem no WhatsApp: ${WHATSAPP}.`,
    signoff: "A equipa da Bedouin Trails",
    whatsappCta: "Fale connosco no WhatsApp",
    tripsCta: "Descubra as nossas viagens",
    tagline: "Aventuras no Deserto Ocidental do Egito",
    footnote: "Recebe este email porque contactou a Bedouin Trails através do nosso site.",
  },
  zh: {
    subject: "我们已收到您的留言 – Bedouin Trails",
    heading: "我们已收到您的留言",
    greeting: "{name}，您好：",
    body: `感谢您联系 Bedouin Trails。我们已收到您的留言，团队会尽快回复您。如有急事，请通过 WhatsApp 联系我们：${WHATSAPP}。`,
    signoff: "Bedouin Trails 团队",
    whatsappCta: "通过 WhatsApp 联系我们",
    tripsCta: "探索我们的行程",
    tagline: "埃及西部沙漠探险",
    footnote: "您收到此邮件是因为您通过我们的网站联系了 Bedouin Trails。",
  },
};
