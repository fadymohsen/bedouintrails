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
const PATH = "/egypt-desert-tour";
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  const locale = await getLocale();
  const url = `${SITE_URL}/${locale}${PATH}`;
  return {
    title: t("guide_edt_title"),
    description: t("guide_edt_meta_desc"),
    keywords: t("guide_edt_meta_keywords"),
    alternates: buildAlternates(PATH, locale),
    openGraph: {
      type: "article",
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocales(locale),
      title: t("guide_edt_og_title"),
      description: t("guide_edt_og_desc"),
      url,
      images: [`${SITE_URL}/img/western-desert-hero.webp`],
    },
    twitter: {
      card: "summary_large_image",
      site: "@bedouintrailseg",
      title: t("guide_edt_twitter_title"),
      description: t("guide_edt_twitter_desc"),
      images: [`${SITE_URL}/img/western-desert-hero.webp`],
    },
  };
}

export default async function EgyptDesertTourPage() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  const url = `${SITE_URL}/${locale}${PATH}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Egypt Desert Tour — Discover the Western Desert with Bedouin Trails",
    description:
      "All-inclusive Egypt desert tours from Cairo — White Desert safaris, camel treks, Bahariya Oasis, and multi-day Sahara expeditions with experienced Bedouin guides.",
    url,
    image: `${SITE_URL}/img/western-desert-hero.webp`,
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Bedouin Trails", logo: { "@type": "ImageObject", url: `${SITE_URL}/img/logo.png` } },
    mainEntityOfPage: url,
    author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Bedouin Trails" },
    datePublished: "2026-08-30",
    dateModified: "2026-08-30",
    about: [{ "@type": "Place", name: "Western Desert, Egypt", sameAs: "https://en.wikipedia.org/wiki/Western_Desert_(Egypt)" }],
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "h3"] },
    inLanguage: locale,
  };

  return (
    <div className={styles["guide-page"]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [1, 2, 3, 4].map((i) => ({ "@type": "Question", name: t(`guide_edt_faq${i}_q`), acceptedAnswer: { "@type": "Answer", text: t(`guide_edt_faq${i}_a`) } })) }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t("breadcrumb_home"), item: `${SITE_URL}/${locale}` }, { "@type": "ListItem", position: 2, name: t("guide_edt_breadcrumb"), item: url }] }) }} />
      <Breadcrumbs
        items={[
          { name: t("breadcrumb_home"), url: `${SITE_URL}/${locale}` },
          { name: t("guide_edt_breadcrumb"), url },
        ]}
      />

      <GuideHero src="/img/western-desert-hero.webp" alt="Egypt desert tour Western Desert landscape" h1={t("guide_edt_h1")} path={PATH} />

      <div className={styles["guide-content"]}>
        <p>{t("guide_edt_intro_p")}</p>

        <h2>{t("guide_edt_types_h2")}</h2>

        <h3>{t("guide_edt_type1_h3")}</h3>
        <p>{t("guide_edt_type1_p")}</p>

        <h3>{t("guide_edt_type2_h3")}</h3>
        <p>{t("guide_edt_type2_p")}</p>

        <h3>{t("guide_edt_type3_h3")}</h3>
        <p>{t("guide_edt_type3_p")}</p>

        <h3>{t("guide_edt_type4_h3")}</h3>
        <p>{t("guide_edt_type4_p")}</p>

        <h2>{t("guide_edt_included_h2")}</h2>
        <ul>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <li key={i}>{t(`guide_edt_included_li${i}`)}</li>
          ))}
        </ul>

        <h2>{t("guide_edt_besttime_h2")}</h2>
        <p>{t("guide_edt_besttime_p")}</p>

        <h2>{t("guide_edt_why_h2")}</h2>
        <p>{t("guide_edt_why_p")}</p>

        <div className={styles["faq-section"]}>
          <h2>{t("guide_edt_faq_h2")}</h2>
          {[1, 2, 3, 4].map((i) => (
            <div className={styles["faq-item"]} key={i}>
              <h3>{t(`guide_edt_faq${i}_q`)}</h3>
              <p>{t(`guide_edt_faq${i}_a`)}</p>
            </div>
          ))}
        </div>

        <RelatedGuides guides={[
          { href: "/white-desert-egypt", labelKey: "rg_white_desert" },
          { href: "/white-desert-hiking", labelKey: "rg_wdhike" },
          { href: "/camel-trek", labelKey: "rg_camel_trek" },
          { href: "/egypt-safari-tours", labelKey: "rg_safari_tours" },
          { href: "/best-time-to-visit-white-desert", labelKey: "rg_besttime" },
          { href: "/white-desert-tour-cost", labelKey: "rg_cost" },
        ]} />

        <RelatedTrips locale={locale as Locale} heading={t("featured_desert_tours")} ctaLabel={t("view_tour")} slugs={["5-days-hiking-program", "8-days-egypt-adventure-journey", "13-days-grand-egypt-desert-oases-journey"]} />

        <div className={styles["cta-section"]}>
          <p>{t("guide_edt_cta")}</p>
          <Link href="/journeys" className={styles["cta-button"]}>
            {t("guide_edt_cta_button")}
          </Link>
        </div>
      </div>
    </div>
  );
}
