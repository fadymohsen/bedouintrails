import { Link } from "@/lib/i18n/navigation";
import type { Metadata } from "next";
import { getTranslations, getLocale } from "next-intl/server";
import Breadcrumbs from "@/components/breadcrumbs/breadcrumbs";
import GuideHero from "@/components/guides/guide-hero";
import RelatedTrips from "@/components/guides/related-trips";
import RelatedGuides from "@/components/guides/related-guides";
import styles from "@/components/guides/guides.module.scss";

import type { Locale } from "@/lib/i18n/config";
import { SITE_URL, buildAlternates, ogLocale, ogAlternateLocales } from "@/lib/seo";
const PATH = "/camel-trek";
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  const locale = await getLocale();
  const url = `${SITE_URL}/${locale}${PATH}`;
  return {
    title: t("guide_camel_title"),
    description: t("guide_camel_meta_desc"),
    keywords: t("guide_camel_meta_keywords"),
    alternates: buildAlternates(PATH, locale),
    openGraph: {
      type: "article",
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocales(locale),
      title: t("guide_camel_og_title"),
      description: t("guide_camel_og_desc"),
      url,
      images: [`${SITE_URL}/img/camel-ride.webp`],
    },
    twitter: {
      card: "summary_large_image",
      site: "@bedouintrailseg",
      title: t("guide_camel_twitter_title"),
      description: t("guide_camel_twitter_desc"),
      images: [`${SITE_URL}/img/camel-ride.webp`],
    },
  };
}

export default async function CamelTrekPage() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  const url = `${SITE_URL}/${locale}${PATH}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Camel Trek in Egypt's Western Desert — Complete Guide",
    description:
      "Multi-day camel trekking adventure through the White Desert, Black Desert, and Sahara landscapes with experienced Bedouin guides and traditional camping.",
    url,
    image: `${SITE_URL}/img/camel-ride.webp`,
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Bedouin Trails", logo: { "@type": "ImageObject", url: `${SITE_URL}/img/logo.png` } },
    mainEntityOfPage: url,
    author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Bedouin Trails" },
    datePublished: "2025-01-15",
    dateModified: "2026-09-19",
    about: [{ "@type": "Place", name: "Western Desert, Egypt", sameAs: "https://en.wikipedia.org/wiki/Western_Desert_(Egypt)" }],
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "h3"] },
    inLanguage: locale,
  };

  return (
    <div className={styles["guide-page"]}>
      <Breadcrumbs
        items={[
          { name: t("breadcrumb_home"), url: `${SITE_URL}/${locale}` },
          { name: t("guide_camel_breadcrumb"), url },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [1, 2, 3].map((i) => ({ "@type": "Question", name: t(`guide_camel_faq${i}_q`), acceptedAnswer: { "@type": "Answer", text: t(`guide_camel_faq${i}_a`) } })) }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t("breadcrumb_home"), item: `${SITE_URL}/${locale}` }, { "@type": "ListItem", position: 2, name: t("guide_camel_breadcrumb"), item: url }] }) }} />

      <GuideHero src="/img/camel-ride.webp" alt="Camel trek Egypt Western Desert" h1={t("guide_camel_h1")} path={PATH} />

      <div className={styles["guide-content"]}>
        <p>{t("guide_camel_intro_p")}</p>

        <h2>{t("guide_camel_why_h2")}</h2>
        <p>{t("guide_camel_why_p")}</p>

        <div className={styles["highlight-box"]}>
          <p>{t("guide_camel_highlight")}</p>
        </div>

        <h2>{t("guide_camel_options_h2")}</h2>

        <h3>{t("guide_camel_options_2day_h3")}</h3>
        <p>{t("guide_camel_options_2day_p")}</p>

        <h3>{t("guide_camel_options_3day_h3")}</h3>
        <p>{t("guide_camel_options_3day_p")}</p>

        <h3>{t("guide_camel_options_5day_h3")}</h3>
        <p>{t("guide_camel_options_5day_p")}</p>

        <h2>{t("guide_camel_expect_h2")}</h2>
        <ul>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <li key={i}>
              <strong>{t(`guide_camel_expect_li${i}_bold`)}</strong> — {t(`guide_camel_expect_li${i}_text`)}
            </li>
          ))}
        </ul>

        <h2>{t("guide_camel_packing_h2")}</h2>
        <ul>
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            <li key={i}>{t(`guide_camel_packing_li${i}`)}</li>
          ))}
        </ul>

        <h2>{t("guide_camel_bestseason_h2")}</h2>
        <p>{t("guide_camel_bestseason_p")}</p>

        <div className={styles["faq-section"]}>
          <h2>{t("guide_camel_faq_h2")}</h2>
          {[1, 2, 3].map((i) => (
            <div className={styles["faq-item"]} key={i}>
              <h3>{t(`guide_camel_faq${i}_q`)}</h3>
              <p>{t(`guide_camel_faq${i}_a`)}</p>
            </div>
          ))}
        </div>

        <div className={styles["highlight-box"]}>
          <p>
            Explore related guides:{" "}
            <Link href="/white-desert-hiking">White Desert Hiking Expedition</Link>,{" "}
            <Link href="/white-desert-egypt">White Desert Egypt</Link>,{" "}
            <Link href="/multi-day-desert-trek">Multi-Day Desert Trek</Link>,{" "}
            <Link href="/desert-trekking-egypt">Desert Trekking Guide</Link>,{" "}
            <Link href="/white-desert-safari">White Desert Safari</Link>.
          </p>
        </div>

        <RelatedGuides guides={[
          { href: "/multi-day-desert-trek", labelKey: "rg_multi_day" },
          { href: "/desert-trekking-egypt", labelKey: "rg_desert_trek" },
          { href: "/white-desert-safari", labelKey: "rg_white_safari" },
          { href: "/what-to-pack-white-desert", labelKey: "rg_packing" },
        ]} />

        <RelatedTrips locale={locale as Locale} heading={t("featured_desert_tours")} ctaLabel={t("view_tour")} slugs={["5-day-white-desert-camel-trekking-camping-expedition", "8-days-camel-program"]} />

        <div className={styles["cta-section"]}>
          <p>{t("guide_camel_cta")}</p>
          <Link href="/journeys" className={styles["cta-button"]}>
            {t("guide_camel_cta_button")}
          </Link>
        </div>
      </div>
    </div>
  );
}
