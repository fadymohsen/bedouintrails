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
const PATH = "/private-desert-safari-egypt";
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  const locale = await getLocale();
  const url = `${SITE_URL}/${locale}${PATH}`;
  return {
    title: { absolute: t("guide_private_title") },
    description: t("guide_private_meta_desc"),
    keywords: t("guide_private_meta_keywords"),
    alternates: buildAlternates(PATH, locale),
    openGraph: {
      type: "article",
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocales(locale),
      title: t("guide_private_og_title"),
      description: t("guide_private_og_desc"),
      url,
      images: [`${SITE_URL}/img/hero-white-desert-safari.webp`],
    },
    twitter: {
      card: "summary_large_image",
      site: "@bedouintrailseg",
      title: t("guide_private_twitter_title"),
      description: t("guide_private_twitter_desc"),
      images: [`${SITE_URL}/img/hero-white-desert-safari.webp`],
    },
  };
}

export default async function PrivateDesertSafariPage() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  const url = `${SITE_URL}/${locale}${PATH}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: "Private Desert Safari Egypt",
    description: "Private desert safari tours in Egypt's White Desert and Western Desert. Fully customizable private group tours departing from Cairo or Giza with experienced Bedouin guides.",
    url,
    image: `${SITE_URL}/img/hero-white-desert-safari.webp`,
    touristType: ["Private groups", "Families", "Couples", "Corporate groups"],
    availableLanguage: ["English", "Arabic"],
    offers: {
      "@type": "Offer",
      url,
      availability: "https://schema.org/InStock",
      validFrom: "2025-01-01",
      seller: { "@type": "TravelAgency", name: "Bedouin Trails", url: SITE_URL },
    },
    provider: {
      "@type": "TravelAgency",
      name: "Bedouin Trails",
      url: SITE_URL,
    },
    about: [
      { "@type": "Place", name: "White Desert National Park", sameAs: "https://en.wikipedia.org/wiki/White_Desert_National_Park" },
      { "@type": "Place", name: "Bahariya Oasis", sameAs: "https://en.wikipedia.org/wiki/Bahariya_Oasis" },
      { "@type": "Place", name: "Western Desert, Egypt", sameAs: "https://en.wikipedia.org/wiki/Western_Desert_(Egypt)" },
    ],
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "h3"] },
    inLanguage: locale,
    datePublished: "2026-12-04",
    dateModified: "2026-12-04",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [1, 2, 3, 4].map((i) => ({
      "@type": "Question",
      name: t(`guide_private_faq${i}_q` as any),
      acceptedAnswer: { "@type": "Answer", text: t(`guide_private_faq${i}_a` as any) },
    })),
  };

  return (
    <div className={styles["guide-page"]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t("breadcrumb_home"), item: `${SITE_URL}/${locale}` }, { "@type": "ListItem", position: 2, name: t("guide_private_breadcrumb"), item: url }] }) }} />
      <Breadcrumbs
        items={[
          { name: t("breadcrumb_home"), url: `${SITE_URL}/${locale}` },
          { name: t("guide_private_breadcrumb"), url },
        ]}
      />

      <GuideHero src="/img/hero-white-desert-safari.webp" alt="Private desert safari Egypt — White Desert tour for private groups" h1={t("guide_private_h1")} path={PATH} />

      <div className={styles["guide-content"]}>
        <p>{t("guide_private_intro_p")}</p>

        <h2>{t("guide_private_what_h2")}</h2>
        <p>{t("guide_private_what_p")}</p>

        <h2>{t("guide_private_why_h2")}</h2>
        <p>{t("guide_private_why_p")}</p>

        <h2>{t("guide_private_routes_h2")}</h2>

        <h3>{t("guide_private_route1_h3")}</h3>
        <p>{t("guide_private_route1_p")}</p>

        <h3>{t("guide_private_route2_h3")}</h3>
        <p>{t("guide_private_route2_p")}</p>

        <h3>{t("guide_private_route3_h3")}</h3>
        <p>{t("guide_private_route3_p")}</p>

        <h2>{t("guide_private_groups_h2")}</h2>
        <p>{t("guide_private_groups_p")}</p>

        <h2>{t("guide_private_pricing_h2")}</h2>
        <p>{t("guide_private_pricing_p")}</p>

        <div className={styles["faq-section"]}>
          <h2>{t("guide_private_faq_h2")}</h2>
          {[1, 2, 3, 4].map((i) => (
            <div className={styles["faq-item"]} key={i}>
              <h3>{t(`guide_private_faq${i}_q` as any)}</h3>
              <p>{t(`guide_private_faq${i}_a` as any)}</p>
            </div>
          ))}
        </div>

        <RelatedGuides guides={[
          { href: "/white-desert-safari", labelKey: "rg_white_safari" },
          { href: "/white-desert-tour-from-cairo", labelKey: "rg_white_tour" },
          { href: "/egypt-safari-tours", labelKey: "rg_safari_tours" },
          { href: "/egypt-desert-tour", labelKey: "rg_desert_tour" },
        ]} />

        <RelatedTrips locale={locale as Locale} heading={t("featured_desert_tours")} ctaLabel={t("view_tour")} slugs={["5-days-hiking-program", "8-days-hiking-program", "5-day-white-desert-camel-trekking-camping-expedition"]} />

        <div className={styles["cta-section"]}>
          <p>{t("guide_private_cta")}</p>
          <Link href="/contact" className={styles["cta-button"]}>
            {t("guide_private_cta_button")}
          </Link>
        </div>
      </div>
    </div>
  );
}
