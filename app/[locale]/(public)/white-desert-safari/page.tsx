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
const PATH = "/white-desert-safari";
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  const locale = await getLocale();
  const url = `${SITE_URL}/${locale}${PATH}`;
  return {
    title: { absolute: t("guide_wdsafari_title") },
    description: t("guide_wdsafari_meta_desc"),
    keywords: t("guide_wdsafari_meta_keywords"),
    alternates: buildAlternates(PATH, locale),
    openGraph: {
      type: "article",
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocales(locale),
      title: t("guide_wdsafari_og_title"),
      description: t("guide_wdsafari_og_desc"),
      url,
      images: [`${SITE_URL}/img/hero-white-desert-safari.webp`],
    },
    twitter: {
      card: "summary_large_image",
      site: "@bedouintrailseg",
      title: t("guide_wdsafari_twitter_title"),
      description: t("guide_wdsafari_twitter_desc"),
      images: [`${SITE_URL}/img/hero-white-desert-safari.webp`],
    },
  };
}

export default async function WhiteDesertSafariPage() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  const url = `${SITE_URL}/${locale}${PATH}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "White Desert Safari Egypt — Complete Guide to Overnight Desert Tours",
    description:
      "Everything you need to know about a White Desert safari in Egypt — tour options, what's included, the route, best time to go, and how to book from Cairo.",
    url,
    image: `${SITE_URL}/img/hero-white-desert-safari.webp`,
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Bedouin Trails",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/img/logo.png` },
    },
    mainEntityOfPage: url,
    author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Bedouin Trails" },
    datePublished: "2026-08-08",
    dateModified: "2026-08-08",
    about: [{ "@type": "Place", name: "White Desert National Park", sameAs: "https://en.wikipedia.org/wiki/White_Desert_National_Park" }],
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "h3"] },
    inLanguage: locale,
  };

  return (
    <div className={styles["guide-page"]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [1, 2, 3, 4, 5].map((i) => ({ "@type": "Question", name: t(`guide_wdsafari_faq${i}_q`), acceptedAnswer: { "@type": "Answer", text: t(`guide_wdsafari_faq${i}_a`) } })) }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t("breadcrumb_home"), item: `${SITE_URL}/${locale}` }, { "@type": "ListItem", position: 2, name: t("guide_wdsafari_breadcrumb"), item: url }] }) }} />
      <Breadcrumbs
        items={[
          { name: t("breadcrumb_home"), url: `${SITE_URL}/${locale}` },
          { name: t("guide_wdsafari_breadcrumb"), url },
        ]}
      />

      <GuideHero src="/img/hero-white-desert-safari.webp" alt="White Desert safari Egypt overnight tour" h1={t("guide_wdsafari_h1")} objectPosition="center bottom" path={PATH} />

      <div className={styles["guide-content"]}>
        <p>{t("guide_wdsafari_intro_p")}</p>

        <h2>{t("guide_wdsafari_what_h2")}</h2>
        <p>{t("guide_wdsafari_what_p")}</p>

        <h2>{t("guide_wdsafari_options_h2")}</h2>

        <h3>{t("guide_wdsafari_option1_h3")}</h3>
        <p>{t("guide_wdsafari_option1_p")}</p>

        <h3>{t("guide_wdsafari_option2_h3")}</h3>
        <p>{t("guide_wdsafari_option2_p")}</p>

        <h3>{t("guide_wdsafari_option3_h3")}</h3>
        <p>{t("guide_wdsafari_option3_p")}</p>

        <h2>{t("guide_wdsafari_route_h2")}</h2>
        <p>{t("guide_wdsafari_route_intro")}</p>
        <ul>
          {[1, 2, 3, 4, 5].map((i) => (
            <li key={i}>
              <strong>{t(`guide_wdsafari_route_li${i}_bold` as any)}</strong>{" "}
              — {t(`guide_wdsafari_route_li${i}_text` as any)}
            </li>
          ))}
        </ul>

        <h2>{t("guide_wdsafari_included_h2")}</h2>
        <ul>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <li key={i}>{t(`guide_wdsafari_included_li${i}` as any)}</li>
          ))}
        </ul>

        <h2>{t("guide_wdsafari_highlights_h2")}</h2>
        <ul>
          {[1, 2, 3, 4, 5].map((i) => (
            <li key={i}>
              <strong>{t(`guide_wdsafari_highlight${i}_bold` as any)}</strong>{" "}
              — {t(`guide_wdsafari_highlight${i}_text` as any)}
            </li>
          ))}
        </ul>

        <h2>{t("guide_wdsafari_besttime_h2")}</h2>
        <p>{t("guide_wdsafari_besttime_p")}</p>

        <h2>{t("guide_wdsafari_tips_h2")}</h2>
        <p>{t("guide_wdsafari_tips_p")}</p>

        <div className={styles["faq-section"]}>
          <h2>{t("guide_wdsafari_faq_h2")}</h2>
          {[1, 2, 3, 4, 5].map((i) => (
            <div className={styles["faq-item"]} key={i}>
              <h3>{t(`guide_wdsafari_faq${i}_q` as any)}</h3>
              <p>{t(`guide_wdsafari_faq${i}_a` as any)}</p>
            </div>
          ))}
        </div>

        <div className={styles["highlight-box"]}>
          <p>
            Explore related guides:{" "}
            <Link href="/white-desert-hiking">White Desert Hiking Expedition</Link>,{" "}
            <Link href="/white-desert-egypt">White Desert Egypt</Link>,{" "}
            <Link href="/camel-trek">Camel Trek Egypt</Link>,{" "}
            <Link href="/white-desert-camping">White Desert Camping</Link>,{" "}
            <Link href="/egypt-desert-tour">Egypt Desert Tour</Link>.
          </p>
        </div>

        <RelatedGuides guides={[
          { href: "/white-desert-tour-from-cairo", labelKey: "rg_white_tour" },
          { href: "/white-desert-egypt", labelKey: "rg_white_desert" },
          { href: "/white-desert-camping", labelKey: "rg_camping" },
          { href: "/best-time-to-visit-white-desert", labelKey: "rg_besttime" },
        ]} />

        <RelatedTrips locale={locale as Locale} heading={t("featured_desert_tours")} ctaLabel={t("view_tour")} slugs={["5-days-hiking-program", "8-days-hiking-program", "5-day-white-desert-camel-trekking-camping-expedition"]} />

        <div className={styles["cta-section"]}>
          <p>{t("guide_wdsafari_cta")}</p>
          <Link href="/journeys" className={styles["cta-button"]}>
            {t("guide_wdsafari_cta_button")}
          </Link>
        </div>
      </div>
    </div>
  );
}
