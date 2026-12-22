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
const PATH = "/desert-safety-guide";
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  const locale = await getLocale();
  const url = `${SITE_URL}/${locale}${PATH}`;
  return {
    title: t("guide_safety_title"),
    description: t("guide_safety_meta_desc"),
    keywords: t("guide_safety_meta_keywords"),
    alternates: buildAlternates(PATH, locale),
    openGraph: {
      type: "article",
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocales(locale),
      title: t("guide_safety_og_title"),
      description: t("guide_safety_og_desc"),
      url,
      images: [`${SITE_URL}/img/adventure4.webp`],
    },
    twitter: {
      card: "summary_large_image",
      site: "@bedouintrailseg",
      title: t("guide_safety_og_title"),
      description: t("guide_safety_og_desc"),
      images: [`${SITE_URL}/img/adventure4.webp`],
    },
  };
}

export default async function DesertSafetyPage() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  const url = `${SITE_URL}/${locale}${PATH}`;

  return (
    <div className={styles["guide-page"]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Article",
        headline: t("guide_safety_h1"), description: t("guide_safety_meta_desc"),
        url, image: `${SITE_URL}/img/adventure4.webp`,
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
        name: t("guide_safety_h1"),
        description: t("guide_safety_meta_desc"),
        image: `${SITE_URL}/img/adventure4.webp`,
        step: [
          { "@type": "HowToStep", name: t("guide_safety_sun_h2"), text: [1, 2, 3, 4].map((i) => t(`guide_safety_sun_${i}_bold` as Parameters<typeof t>[0])).join(". ") },
          { "@type": "HowToStep", name: t("guide_safety_hydration_h2"), text: t("guide_safety_hydration_p") },
          { "@type": "HowToStep", name: t("guide_safety_navigation_h2"), text: t("guide_safety_navigation_p") },
          { "@type": "HowToStep", name: t("guide_safety_wildlife_h2"), text: t("guide_safety_wildlife_p") },
          { "@type": "HowToStep", name: t("guide_safety_night_h2"), text: t("guide_safety_night_p") },
          { "@type": "HowToStep", name: t("guide_safety_medical_h2"), text: t("guide_safety_medical_p") },
          { "@type": "HowToStep", name: t("guide_safety_vehicle_h2"), text: t("guide_safety_vehicle_p") },
          { "@type": "HowToStep", name: t("guide_safety_why_guide_h2"), text: t("guide_safety_why_guide_p") },
        ],
        inLanguage: locale,
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t("breadcrumb_home"), item: `${SITE_URL}/${locale}` }, { "@type": "ListItem", position: 2, name: t("guide_safety_breadcrumb"), item: url }] }) }} />
      <Breadcrumbs
        items={[
          { name: t("breadcrumb_home"), url: `${SITE_URL}/${locale}` },
          { name: t("guide_safety_breadcrumb"), url },
        ]}
      />

      <GuideHero src="/img/adventure4.webp" alt="Desert safety guide Egypt Western Desert" h1={t("guide_safety_h1")} path={PATH} />

      <div className={styles["guide-content"]}>
        <p>{t("guide_safety_intro")}</p>

        <h2>{t("guide_safety_sun_h2")}</h2>
        <ul>
          {[1, 2, 3, 4].map((i) => (
            <li key={i}>
              <strong>{t(`guide_safety_sun_${i}_bold`)}</strong> — {t(`guide_safety_sun_${i}`)}
            </li>
          ))}
        </ul>

        <h2>{t("guide_safety_hydration_h2")}</h2>
        <p>{t("guide_safety_hydration_p")}</p>
        <ul>
          {[1, 2, 3].map((i) => (
            <li key={i}>{t(`guide_safety_hydration_${i}`)}</li>
          ))}
        </ul>

        <div className={styles["highlight-box"]}>
          <p>{t("guide_safety_highlight")}</p>
        </div>

        <h2>{t("guide_safety_navigation_h2")}</h2>
        <p>{t("guide_safety_navigation_p")}</p>

        <h2>{t("guide_safety_wildlife_h2")}</h2>
        <p>{t("guide_safety_wildlife_p")}</p>
        <ul>
          {[1, 2, 3].map((i) => (
            <li key={i}>{t(`guide_safety_wildlife_${i}`)}</li>
          ))}
        </ul>

        <h2>{t("guide_safety_night_h2")}</h2>
        <p>{t("guide_safety_night_p")}</p>
        <ul>
          {[1, 2, 3].map((i) => (
            <li key={i}>{t(`guide_safety_night_${i}`)}</li>
          ))}
        </ul>

        <h2>{t("guide_safety_medical_h2")}</h2>
        <p>{t("guide_safety_medical_p")}</p>
        <ul>
          {[1, 2, 3].map((i) => (
            <li key={i}>{t(`guide_safety_medical_${i}`)}</li>
          ))}
        </ul>

        <h2>{t("guide_safety_vehicle_h2")}</h2>
        <p>{t("guide_safety_vehicle_p")}</p>

        <h2>{t("guide_safety_why_guide_h2")}</h2>
        <p>{t("guide_safety_why_guide_p")}</p>

        <RelatedGuides guides={[
          { href: "/what-to-pack-white-desert", labelKey: "rg_packing" },
          { href: "/best-time-to-visit-white-desert", labelKey: "rg_besttime" },
          { href: "/how-to-get-to-white-desert", labelKey: "rg_howto" },
          { href: "/desert-trekking-egypt", labelKey: "rg_desert_trek" },
        ]} />

        <RelatedTrips locale={locale as Locale} heading={t("featured_desert_tours")} ctaLabel={t("view_tour")} slugs={["5-days-hiking-program", "8-days-hiking-program"]} />

        <div className={styles["cta-section"]}>
          <p>{t("guide_safety_cta")}</p>
          <Link href="/journeys" className={styles["cta-button"]}>
            {t("guide_browse_tours")}
          </Link>
        </div>
      </div>
    </div>
  );
}
