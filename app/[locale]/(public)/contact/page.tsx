import Image from "next/image";
import { getTranslations, getLocale } from "next-intl/server";
import type { Metadata } from "next";
import { FaFacebook, FaInstagram, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import Breadcrumbs from "@/components/breadcrumbs/breadcrumbs";
import PageHero from "@/components/page-hero/page-hero";
import ContactForm from "@/components/contact/contact-form";
import styles from "@/components/contact/contact.module.scss";

import { SITE_URL, buildAlternates, ogLocale, ogAlternateLocales } from "@/lib/seo";

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  const locale = await getLocale();
  const title = t("meta_title_contact");
  const description = t("meta_desc_contact");
  const url = `${SITE_URL}/${locale}/contact`;
  return {
    title: { absolute: title }, description,
    keywords: t("meta_keywords_contact"),
    alternates: buildAlternates("/contact", locale),
    openGraph: {
      title,
      description,
      url,
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocales(locale),
      images: [`${SITE_URL}/img/hero-contact.webp`],
    },
    twitter: { card: "summary_large_image", site: "@bedouintrailseg", title, description, images: [`${SITE_URL}/img/hero-contact.webp`] },
  };
}

export default async function ContactPage() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);

  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: t("meta_title_contact"),
    description: t("meta_desc_contact"),
    url: `${SITE_URL}/${locale}/contact`,
    mainEntity: {
      "@type": "TravelAgency",
      name: "Bedouin Trails",
      url: SITE_URL,
      telephone: "+20-10-02717380",
      email: "info@bedouintrails.com",
      address: { "@type": "PostalAddress", addressCountry: "EG", addressLocality: "Giza", addressRegion: "Giza Governorate" },
      geo: { "@type": "GeoCoordinates", latitude: 30.0131, longitude: 31.2089 },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "08:00",
        closes: "22:00",
      },
      sameAs: [
        "https://www.instagram.com/bedouintrailseg",
        "https://www.facebook.com/bedouintrails",
        "https://ar.tripadvisor.com/Attraction_Review-g294202-d34391404-Reviews-Bedouin_Trails-Giza_Giza_Governorate.html",
      ],
    },
    inLanguage: locale,
  };

  return (
    <div className={styles.contactPage}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t("home"), item: `${SITE_URL}/${locale}` }, { "@type": "ListItem", position: 2, name: t("contact"), item: `${SITE_URL}/${locale}/contact` }] }) }} />
      <Breadcrumbs
        items={[
          { name: t("home"), url: `${SITE_URL}/${locale}` },
          { name: t("contact"), url: `${SITE_URL}/${locale}/contact` },
        ]}
      />
      <PageHero title={t("contact_hero_title")} image="/img/hero-contact.webp" eyebrow={t("contact")} />

      <div className={styles.grid}>
        <div className={styles.infoCard}>
          <h2>{t("contact_experience_title")}</h2>
          <p>{t("contact_experience_text")}</p>

          <div className={styles.infoLinks}>
            <a href="https://wa.me/201002717380?text=Hello%2C%20I%27d%20like%20to%20inquire%20about%20your%20desert%20tours.%20Ref%3A%20EN-CONTACT" target="_blank" rel="noopener noreferrer">
              <FaWhatsapp size={20} /> +20 10 02717380
            </a>
            <a href="mailto:info@bedouintrails.com">
              <FaEnvelope size={20} /> info@bedouintrails.com
            </a>
          </div>

          <a
            className={styles.mapLink}
            href="https://www.google.com/maps?q=28.345849,28.8724675&z=17&hl=en"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image src="/img/googlemaps.webp" alt="Bedouin Trails office location, Giza, Egypt" loading="lazy" width={600} height={300} />
          </a>

          <div className={styles.socialRow}>
            <a
              className={styles.socialButton}
              href="https://wa.me/201002717380?text=Hello%2C%20I%27d%20like%20to%20inquire%20about%20your%20desert%20tours.%20Ref%3A%20EN-CONTACT"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>
            <a
              className={styles.socialButton}
              href="https://www.instagram.com/bedouintrailseg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              className={styles.socialButton}
              href="https://www.facebook.com/bedouintrails"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebook />
            </a>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
