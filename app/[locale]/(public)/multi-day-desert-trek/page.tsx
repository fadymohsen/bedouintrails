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
const PATH = "/multi-day-desert-trek";
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  const locale = await getLocale();
  const url = `${SITE_URL}/${locale}${PATH}`;
  return {
    title: t("guide_trek_title"),
    description: t("guide_trek_meta_desc"),
    keywords: t("guide_trek_meta_keywords"),
    alternates: buildAlternates(PATH, locale),
    openGraph: {
      type: "article",
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocales(locale),
      title: t("guide_trek_og_title"),
      description: t("guide_trek_og_desc"),
      url,
      images: [`${SITE_URL}/img/hero-multi-day-trek.webp`],
    },
    twitter: {
      card: "summary_large_image",
      site: "@bedouintrailseg",
      title: t("guide_trek_twitter_title"),
      description: t("guide_trek_twitter_desc"),
      images: [`${SITE_URL}/img/hero-multi-day-trek.webp`],
    },
  };
}

export default async function MultiDayDesertTrekPage() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  const url = `${SITE_URL}/${locale}${PATH}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Multi-Day Desert Trek Egypt — Sahara Hiking & Trekking Guide",
    description: "Plan your multi-day desert trek in Egypt. From 2-day White Desert hikes to week-long Sahara expeditions with camel support, explore desert trekking options with Bedouin Trails.",
    url,
    image: `${SITE_URL}/img/hero-multi-day-trek.webp`,
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Bedouin Trails", logo: { "@type": "ImageObject", url: `${SITE_URL}/img/logo.png` } },
    mainEntityOfPage: url,
    author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Bedouin Trails" },
    datePublished: "2025-01-15",
    dateModified: "2026-07-26",
    about: [{ "@type": "Place", name: "Western Desert, Egypt", sameAs: "https://en.wikipedia.org/wiki/Western_Desert_(Egypt)" }],
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "h3"] },
    inLanguage: locale,
  };

  return (
    <div className={styles["guide-page"]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [1, 2, 3, 4].map((i) => ({ "@type": "Question", name: t(`guide_trek_faq${i}_q`), acceptedAnswer: { "@type": "Answer", text: t(`guide_trek_faq${i}_a`) } })) }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t("breadcrumb_home"), item: `${SITE_URL}/${locale}` }, { "@type": "ListItem", position: 2, name: t("guide_trek_breadcrumb"), item: url }] }) }} />
      <Breadcrumbs
        items={[
          { name: t("breadcrumb_home"), url: `${SITE_URL}/${locale}` },
          { name: t("guide_trek_breadcrumb"), url },
        ]}
      />

      <GuideHero src="/img/hero-multi-day-trek.webp" alt="Multi-day desert trek Egypt Sahara hiking" h1={t("guide_trek_h1")} path={PATH} />

      <div className={styles["guide-content"]}>
        <p>{t("guide_trek_intro_p")}</p>

        <h2>{t("guide_trek_routes_h2")}</h2>

        <h3>{t("guide_trek_route1_h3")}</h3>
        <p>{t("guide_trek_route1_p")}</p>

        <h3>{t("guide_trek_route2_h3")}</h3>
        <p>{t("guide_trek_route2_p")}</p>

        <h3>{t("guide_trek_route3_h3")}</h3>
        <p>{t("guide_trek_route3_p")}</p>

        <h3>{t("guide_trek_route4_h3")}</h3>
        <p>{t("guide_trek_route4_p")}</p>

        <h2>{t("guide_trek_prepare_h2")}</h2>
        <ul>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <li key={i}>{t(`guide_trek_prepare_li${i}`)}</li>
          ))}
        </ul>

        <h2>{t("guide_trek_fitness_h2")}</h2>
        <p>{t("guide_trek_fitness_p")}</p>

        <h2>{t("guide_trek_besttime_h2")}</h2>
        <p>{t("guide_trek_besttime_p")}</p>

        <div className={styles["faq-section"]}>
          <h2>{t("guide_trek_faq_h2")}</h2>
          {[1, 2, 3, 4].map((i) => (
            <div className={styles["faq-item"]} key={i}>
              <h3>{t(`guide_trek_faq${i}_q`)}</h3>
              <p>{t(`guide_trek_faq${i}_a`)}</p>
            </div>
          ))}
        </div>

        <RelatedGuides guides={[
          { href: "/desert-trekking-egypt", labelKey: "rg_desert_trek" },
          { href: "/camel-trek", labelKey: "rg_camel_trek" },
          { href: "/what-to-pack-white-desert", labelKey: "rg_packing" },
          { href: "/desert-safety-guide", labelKey: "rg_safety" },
        ]} />

        <RelatedTrips locale={locale as Locale} heading={t("featured_desert_tours")} ctaLabel={t("view_tour")} slugs={["5-days-hiking-program", "8-days-hiking-program"]} />

        <div className={styles["cta-section"]}>
          <p>{t("guide_trek_cta")}</p>
          <Link href="/journeys" className={styles["cta-button"]}>
            {t("guide_trek_cta_button")}
          </Link>
        </div>
      </div>
    </div>
  );
}
