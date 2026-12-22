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
const PATH = "/what-to-pack-white-desert";
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  const locale = await getLocale();
  const url = `${SITE_URL}/${locale}${PATH}`;
  return {
    title: t("guide_packing_title"),
    description: t("guide_packing_meta_desc"),
    keywords: t("guide_packing_meta_keywords"),
    alternates: buildAlternates(PATH, locale),
    openGraph: {
      type: "article",
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocales(locale),
      title: t("guide_packing_og_title"),
      description: t("guide_packing_og_desc"),
      url,
      images: [`${SITE_URL}/img/adventure.webp`],
    },
    twitter: {
      card: "summary_large_image",
      site: "@bedouintrailseg",
      title: t("guide_packing_twitter_title"),
      description: t("guide_packing_twitter_desc"),
      images: [`${SITE_URL}/img/adventure.webp`],
    },
  };
}

export default async function PackingGuidePage() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  const url = `${SITE_URL}/${locale}${PATH}`;

  return (
    <div className={styles["guide-page"]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Article",
        headline: t("guide_packing_h1"), description: t("guide_packing_meta_desc"),
        url, image: `${SITE_URL}/img/adventure.webp`,
        publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Bedouin Trails", logo: { "@type": "ImageObject", url: `${SITE_URL}/img/logo.png` } },
        mainEntityOfPage: url,
        author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Bedouin Trails" },
        datePublished: "2025-01-15",
        dateModified: "2026-07-26",
        about: [{ "@type": "Place", name: "White Desert National Park", sameAs: "https://en.wikipedia.org/wiki/White_Desert_National_Park" }],
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "h3"] },
        inLanguage: locale,
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: t("guide_packing_h1"),
        description: t("guide_packing_meta_desc"),
        image: `${SITE_URL}/img/adventure.webp`,
        supply: [
          { "@type": "HowToSupply", name: t("guide_packing_clothing_li1_bold") },
          { "@type": "HowToSupply", name: t("guide_packing_clothing_li2_bold") },
          { "@type": "HowToSupply", name: t("guide_packing_sun_li1_bold") },
          { "@type": "HowToSupply", name: t("guide_packing_footwear_li1_bold") },
          { "@type": "HowToSupply", name: t("guide_packing_personal_li1_bold") },
        ],
        step: [
          { "@type": "HowToStep", name: t("guide_packing_clothing_h3"), text: [1, 2, 3, 4, 5, 6, 7].map((i) => t(`guide_packing_clothing_li${i}_bold` as Parameters<typeof t>[0])).join(", ") },
          { "@type": "HowToStep", name: t("guide_packing_footwear_h3"), text: [1, 2].map((i) => t(`guide_packing_footwear_li${i}_bold` as Parameters<typeof t>[0])).join(", ") },
          { "@type": "HowToStep", name: t("guide_packing_sun_h3"), text: [1, 2, 3, 4].map((i) => t(`guide_packing_sun_li${i}_bold` as Parameters<typeof t>[0])).join(", ") },
          { "@type": "HowToStep", name: t("guide_packing_wind_h3"), text: t("guide_packing_wind_li1_bold") },
          { "@type": "HowToStep", name: t("guide_packing_personal_h3"), text: [1, 2, 3, 4, 5, 6, 7].map((i) => t(`guide_packing_personal_li${i}_bold` as Parameters<typeof t>[0])).join(", ") },
        ],
        inLanguage: locale,
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t("breadcrumb_home"), item: `${SITE_URL}/${locale}` }, { "@type": "ListItem", position: 2, name: t("guide_packing_breadcrumb"), item: url }] }) }} />
      <Breadcrumbs
        items={[
          { name: t("breadcrumb_home"), url: `${SITE_URL}/${locale}` },
          { name: t("guide_packing_breadcrumb"), url },
        ]}
      />

      <GuideHero src="/img/adventure.webp" alt="What to pack for White Desert Egypt packing list" h1={t("guide_packing_h1")} path={PATH} />

      <div className={styles["guide-content"]}>
        <p>{t("guide_packing_intro_p")}</p>

        <h2>{t("guide_packing_provided_h2")}</h2>
        <p>{t("guide_packing_provided_intro")}</p>
        <ul>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <li key={i}>{t(`guide_packing_provided_li${i}`)}</li>
          ))}
        </ul>

        <h2>{t("guide_packing_essential_h2")}</h2>

        <h3>{t("guide_packing_clothing_h3")}</h3>
        <ul>
          <li>
            <strong>{t("guide_packing_clothing_li1_bold")}</strong> {t("guide_packing_clothing_li1_text")}
          </li>
          <li>
            <strong>{t("guide_packing_clothing_li2_bold")}</strong> {t("guide_packing_clothing_li2_text")}
          </li>
          <li>
            <strong>{t("guide_packing_clothing_li3_bold")}</strong> — {t("guide_packing_clothing_li3_text")}
          </li>
          <li>
            <strong>{t("guide_packing_clothing_li4_bold")}</strong> — {t("guide_packing_clothing_li4_text")}
          </li>
          <li>
            <strong>{t("guide_packing_clothing_li5_bold")}</strong> — {t("guide_packing_clothing_li5_text")}
          </li>
          <li>
            <strong>{t("guide_packing_clothing_li6_bold")}</strong> — {t("guide_packing_clothing_li6_text")}
          </li>
          <li>
            <strong>{t("guide_packing_clothing_li7_bold")}</strong> — {t("guide_packing_clothing_li7_text")}
          </li>
        </ul>

        <h3>{t("guide_packing_footwear_h3")}</h3>
        <ul>
          {[1, 2].map((i) => (
            <li key={i}>
              <strong>{t(`guide_packing_footwear_li${i}_bold`)}</strong> — {t(`guide_packing_footwear_li${i}_text`)}
            </li>
          ))}
        </ul>

        <h3>{t("guide_packing_sun_h3")}</h3>
        <ul>
          {[1, 2, 3, 4].map((i) => (
            <li key={i}>
              <strong>{t(`guide_packing_sun_li${i}_bold`)}</strong> — {t(`guide_packing_sun_li${i}_text`)}
            </li>
          ))}
        </ul>

        <h3>{t("guide_packing_wind_h3")}</h3>
        <ul>
          <li>
            <strong>{t("guide_packing_wind_li1_bold")}</strong> — {t("guide_packing_wind_li1_text")}
          </li>
        </ul>

        <h3>{t("guide_packing_personal_h3")}</h3>
        <ul>
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            <li key={i}>
              <strong>{t(`guide_packing_personal_li${i}_bold`)}</strong> — {t(`guide_packing_personal_li${i}_text`)}
            </li>
          ))}
        </ul>

        <h2>{t("guide_packing_notpack_h2")}</h2>
        <ul>
          {[1, 2, 3, 4, 5].map((i) => (
            <li key={i}>
              <strong>{t(`guide_packing_notpack_li${i}_bold`)}</strong> — {t(`guide_packing_notpack_li${i}_text`)}
            </li>
          ))}
        </ul>

        <div className={styles["highlight-box"]}>
          <p>{t("guide_packing_highlight")}</p>
        </div>

        <h2>{t("guide_packing_seasonal_h2")}</h2>

        <h3>{t("guide_packing_autumn_h3")}</h3>
        <p>{t("guide_packing_autumn_p")}</p>

        <h3>{t("guide_packing_winter_h3")}</h3>
        <p>{t("guide_packing_winter_p")}</p>

        <h3>{t("guide_packing_spring_h3")}</h3>
        <p>{t("guide_packing_spring_p")}</p>

        <RelatedGuides guides={[
          { href: "/best-time-to-visit-white-desert", labelKey: "rg_besttime" },
          { href: "/desert-safety-guide", labelKey: "rg_safety" },
          { href: "/how-to-get-to-white-desert", labelKey: "rg_howto" },
          { href: "/white-desert-camping", labelKey: "rg_camping" },
        ]} />

        <RelatedTrips locale={locale as Locale} heading={t("featured_desert_tours")} ctaLabel={t("view_tour")} slugs={["5-days-hiking-program", "5-day-white-desert-camel-trekking-camping-expedition"]} />

        <div className={styles["cta-section"]}>
          <p>{t("guide_packing_cta")}</p>
          <Link href="/journeys" className={styles["cta-button"]}>
            {t("guide_browse_tours")}
          </Link>
        </div>
      </div>
    </div>
  );
}
