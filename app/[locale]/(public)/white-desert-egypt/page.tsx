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
const PATH = "/white-desert-egypt";
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  const locale = await getLocale();
  const url = `${SITE_URL}/${locale}${PATH}`;
  return {
    title: t("guide_wd_title"),
    description: t("guide_wd_meta_desc"),
    keywords: t("guide_wd_meta_keywords"),
    alternates: buildAlternates(PATH, locale),
    openGraph: {
      type: "article",
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocales(locale),
      title: t("guide_wd_og_title"),
      description: t("guide_wd_og_desc"),
      url,
      images: [`${SITE_URL}/img/white-desert-camping.webp`],
    },
    twitter: {
      card: "summary_large_image",
      site: "@bedouintrailseg",
      title: t("guide_wd_twitter_title"),
      description: t("guide_wd_twitter_desc"),
      images: [`${SITE_URL}/img/white-desert-camping.webp`],
    },
  };
}

export default async function WhiteDesertEgyptPage() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  const url = `${SITE_URL}/${locale}${PATH}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: "White Desert Egypt",
    description: "The White Desert (Sahara el Beyda) is a national park in Egypt's Western Desert known for surreal chalk-white rock formations, desert camping, and safari tours.",
    url,
    image: `${SITE_URL}/img/white-desert-camping.webp`,
    geo: { "@type": "GeoCoordinates", latitude: 27.25, longitude: 28.05 },
    touristType: ["Adventure travelers", "Nature lovers", "Photographers", "Desert enthusiasts"],
    isAccessibleForFree: false,
    address: { "@type": "PostalAddress", addressCountry: "EG", addressRegion: "New Valley Governorate" },
    author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Bedouin Trails" },
    datePublished: "2025-01-15",
    sameAs: "https://en.wikipedia.org/wiki/White_Desert_National_Park",
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "h3"] },
    dateModified: "2026-09-19",
    inLanguage: locale,
  };

  return (
    <div className={styles["guide-page"]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [1, 2, 3, 4].map((i) => ({ "@type": "Question", name: t(`guide_wd_faq${i}_q`), acceptedAnswer: { "@type": "Answer", text: t(`guide_wd_faq${i}_a`) } })) }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t("breadcrumb_home"), item: `${SITE_URL}/${locale}` }, { "@type": "ListItem", position: 2, name: t("guide_wd_breadcrumb"), item: url }] }) }} />
      <Breadcrumbs
        items={[
          { name: t("breadcrumb_home"), url: `${SITE_URL}/${locale}` },
          { name: t("guide_wd_breadcrumb"), url },
        ]}
      />

      <GuideHero src="/img/bg.webp" alt="White Desert Egypt chalk rock formations" h1={t("guide_wd_h1")} path={PATH} />

      <div className={styles["guide-content"]}>
        <p>{t("guide_wd_intro_p")}</p>

        <h2>{t("guide_wd_what_h2")}</h2>
        <p>{t("guide_wd_what_p")}</p>

        <h2>{t("guide_wd_highlights_h2")}</h2>
        <ul>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <li key={i}><strong>{t(`guide_wd_highlight${i}_bold`)}</strong> — {t(`guide_wd_highlight${i}_text`)}</li>
          ))}
        </ul>

        <h2>{t("guide_wd_tours_h2")}</h2>
        <p>{t("guide_wd_tours_p")}</p>
        <ul>
          {[1, 2, 3].map((i) => (
            <li key={i}><strong>{t(`guide_wd_tour${i}_bold`)}</strong> — {t(`guide_wd_tour${i}_text`)}</li>
          ))}
        </ul>

        <h2>{t("guide_wd_besttime_h2")}</h2>
        <p>{t("guide_wd_besttime_p")}</p>

        <h2>{t("guide_wd_getting_h2")}</h2>
        <p>{t("guide_wd_getting_p")}</p>

        <h2>{t("guide_wd_camping_h2")}</h2>
        <p>{t("guide_wd_camping_p")}</p>

        <div className={styles["faq-section"]}>
          <h2>{t("guide_wd_faq_h2")}</h2>
          {[1, 2, 3, 4].map((i) => (
            <div className={styles["faq-item"]} key={i}>
              <h3>{t(`guide_wd_faq${i}_q`)}</h3>
              <p>{t(`guide_wd_faq${i}_a`)}</p>
            </div>
          ))}
        </div>

        <div className={styles["highlight-box"]}>
          <p>
            Explore related guides:{" "}
            <Link href="/white-desert-hiking">White Desert Hiking Expedition</Link>,{" "}
            <Link href="/white-desert-safari">White Desert Safari</Link>,{" "}
            <Link href="/camel-trek">Camel Trek Egypt</Link>,{" "}
            <Link href="/white-desert-camping">White Desert Camping</Link>,{" "}
            <Link href="/best-time-to-visit-white-desert">Best Time to Visit</Link>.
          </p>
        </div>

        <RelatedGuides guides={[
          { href: "/white-desert-tour-from-cairo", labelKey: "rg_white_tour" },
          { href: "/white-desert-camping", labelKey: "rg_camping" },
          { href: "/best-time-to-visit-white-desert", labelKey: "rg_besttime" },
          { href: "/egypt-safari-tours", labelKey: "rg_safari_tours" },
        ]} />

        <RelatedTrips locale={locale as Locale} heading={t("featured_desert_tours")} ctaLabel={t("view_tour")} slugs={["5-days-hiking-program", "5-day-white-desert-camel-trekking-camping-expedition", "8-days-egypt-adventure-journey"]} />

        <div className={styles["cta-section"]}>
          <p>{t("guide_wd_cta")}</p>
          <Link href="/journeys" className={styles["cta-button"]}>
            {t("guide_wd_cta_button")}
          </Link>
        </div>
      </div>
    </div>
  );
}
