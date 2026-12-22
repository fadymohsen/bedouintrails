import { getTranslations, getLocale } from "next-intl/server";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import type { Locale } from "@/lib/i18n/config";
import { mapFaq } from "@/lib/mappers/misc";
import Breadcrumbs from "@/components/breadcrumbs/breadcrumbs";
import PageHero from "@/components/page-hero/page-hero";
import FaqAccordionMulti from "@/components/faq-page/faq-accordion-multi";
import styles from "@/components/faq-page/faq-page.module.scss";

import { SITE_URL, buildAlternates, ogLocale, ogAlternateLocales } from "@/lib/seo";

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  const locale = await getLocale();
  const title = t("meta_title_faq");
  const description = t("meta_desc_faq");
  const url = `${SITE_URL}/${locale}/faq`;
  return {
    title: { absolute: title }, description,
    keywords: t("meta_keywords_faq"),
    alternates: buildAlternates("/faq", locale),
    openGraph: {
      title,
      description,
      url,
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocales(locale),
      images: [`${SITE_URL}/img/hero-faq.webp`],
    },
    twitter: { card: "summary_large_image", site: "@bedouintrailseg", title, description, images: [`${SITE_URL}/img/hero-faq.webp`] },
  };
}

export default async function FaqPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();

  const rows = await prisma.commonQuestion.findMany({ orderBy: { createdAt: "asc" } });
  const faqs = rows.map((row) => mapFaq(row, locale));

  const faqJsonLd =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: locale,
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: ["h1", "h2", "h3"],
          },
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }
      : null;

  return (
    <div className={styles.faq}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t("home"), item: `${SITE_URL}/${locale}` }, { "@type": "ListItem", position: 2, name: t("faq"), item: `${SITE_URL}/${locale}/faq` }] }) }} />
      <Breadcrumbs
        items={[
          { name: t("home"), url: `${SITE_URL}/${locale}` },
          { name: t("faq"), url: `${SITE_URL}/${locale}/faq` },
        ]}
      />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}

      <PageHero title={t("faq_title")} image="/img/hero-faq.webp" eyebrow={t("faq")} backgroundPosition="bottom" />

      <div className={styles["faq-container"]}>
        <div className={styles["faq-accordion"]}>
          <FaqAccordionMulti faqs={faqs} />
        </div>
      </div>
    </div>
  );
}
