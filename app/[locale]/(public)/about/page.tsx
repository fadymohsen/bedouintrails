import { Link } from "@/lib/i18n/navigation";
import { FaArrowRight } from "react-icons/fa";
import { getTranslations, getLocale } from "next-intl/server";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import type { Locale } from "@/lib/i18n/config";
import { mapAboutUs } from "@/lib/mappers/misc";
import SafeImage from "@/components/safe-image/safe-image";
import Breadcrumbs from "@/components/breadcrumbs/breadcrumbs";
import PageHero from "@/components/page-hero/page-hero";
import ScrollReveal from "@/components/scroll-reveal/scroll-reveal";
import styles from "@/components/about/about.module.scss";

import { SITE_URL, buildAlternates, ogLocale, ogAlternateLocales } from "@/lib/seo";

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  const locale = await getLocale();
  const title = t("meta_title_about");
  const description = t("meta_desc_about");
  return {
    title: { absolute: title },
    description,
    keywords: t("meta_keywords_about"),
    alternates: buildAlternates("/about", locale),
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}/about`,
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocales(locale),
      images: [`${SITE_URL}/img/hero-about.webp`],
    },
    twitter: { card: "summary_large_image", site: "@bedouintrailseg", title, description, images: [`${SITE_URL}/img/hero-about.webp`] },
  };
}

export default async function AboutPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();

  const [entries, trapCount] = await Promise.all([
    prisma.aboutUs.findMany({ orderBy: { id: "asc" } }),
    prisma.trap.count(),
  ]);
  const aboutData = entries.map((entry) => mapAboutUs(entry, locale));

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: t("meta_title_about"),
    description: t("meta_desc_about"),
    url: `${SITE_URL}/${locale}/about`,
    mainEntity: {
      "@type": "TravelAgency",
      "@id": `${SITE_URL}/#organization`,
      name: "Bedouin Trails",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/img/logo.png` },
      image: `${SITE_URL}/img/western-desert-hero.webp`,
      address: { "@type": "PostalAddress", addressCountry: "EG", addressLocality: "Giza", addressRegion: "Giza Governorate" },
      geo: { "@type": "GeoCoordinates", latitude: 30.0131, longitude: 31.2089 },
      contactPoint: { "@type": "ContactPoint", telephone: "+20-10-02717380", contactType: "reservations", availableLanguage: ["English", "Arabic"] },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "08:00",
        closes: "22:00",
      },
      priceRange: "$$",
      areaServed: [
        { "@type": "Place", name: "Egypt" },
        { "@type": "Place", name: "White Desert National Park" },
        { "@type": "Place", name: "Bahariya Oasis" },
        { "@type": "Place", name: "Western Desert, Egypt" },
      ],
      sameAs: [
        "https://www.instagram.com/bedouintrailseg",
        "https://www.facebook.com/bedouintrails",
        "https://www.tripadvisor.com/Attraction_Review-g294202-d34391404-Reviews-Bedouin_Trails-Giza_Giza_Governorate.html",
      ],
    },
    inLanguage: locale,
  };

  return (
    <div className={styles.aboutPage}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t("home"), item: `${SITE_URL}/${locale}` }, { "@type": "ListItem", position: 2, name: t("about"), item: `${SITE_URL}/${locale}/about` }] }) }} />
      <Breadcrumbs
        items={[
          { name: t("home"), url: `${SITE_URL}/${locale}` },
          { name: t("about"), url: `${SITE_URL}/${locale}/about` },
        ]}
      />

      <PageHero title={t("about_hero_title")} image="/img/hero-about.webp" eyebrow={t("about")} />

      <ScrollReveal as="div" className={styles.trustBar}>
        <div className={styles.trustItem}>
          <h3>+{trapCount}</h3>
          <p>{t("number_of_destinations")}</p>
        </div>
        <div className={styles.trustItem}>
          <h3>+1000</h3>
          <p>{t("our_clients")}</p>
        </div>
        <div className={styles.trustItem}>
          <h3>+15</h3>
          <p>{t("experience_years")}</p>
        </div>
      </ScrollReveal>

      {aboutData.map((item, index) => (
        <ScrollReveal
          as="section"
          key={item.id}
          className={`${styles.storyRow} ${index % 2 !== 0 ? styles.reverse : ""}`}
        >
          <h2 className={styles.mobileTitle}>{item.title}</h2>
          <div className={styles.imageCol} style={{ position: "relative" }}>
            <SafeImage src={item.image || "/img/adventure3.webp"} alt={item.title} loading="lazy" fill style={{ objectFit: "cover" }} />
          </div>
          <div className={styles.textCol}>
            <h2 className={styles.desktopTitle}>{item.title}</h2>
            <p>{item.description}</p>
          </div>
        </ScrollReveal>
      ))}

      <ScrollReveal as="div" className={styles.ctaBanner}>
        <div className={styles.ctaCard}>
          <h2>{t("about_footer_title")}</h2>
          <p>{t("about_footer_text")}</p>
          <Link href="/journeys" className={styles.pillButton}>
            {t("all_tours")} <FaArrowRight size={13} />
          </Link>
        </div>
      </ScrollReveal>
    </div>
  );
}
