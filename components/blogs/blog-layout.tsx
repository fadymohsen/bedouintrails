import { marked } from "marked";
import { Link } from "@/lib/i18n/navigation";
import { localize } from "@/lib/i18n/localized";
import { getLocalFallbackImage } from "@/lib/image-fallback";
import type { Locale } from "@/lib/i18n/config";
import SafeImage from "@/components/safe-image/safe-image";
import Breadcrumbs from "@/components/breadcrumbs/breadcrumbs";
import styles from "./blogs.module.scss";

import { SITE_URL } from "@/lib/seo";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type I18nJson = Record<string, string> | any;
type BlogListItem = { id: number; slug: string; titleEn: string; titleAr: string; titleI18n?: I18nJson };
type BlogFaqItem = {
  id: number;
  questionEn: string;
  questionAr: string;
  questionI18n?: I18nJson;
  answerEn: string;
  answerAr: string;
  answerI18n?: I18nJson;
};
type BlogDetail = {
  slug: string;
  titleEn: string;
  titleAr: string;
  titleI18n?: I18nJson;
  contentEn: string;
  contentAr: string;
  contentI18n?: I18nJson;
  image: string | null;
  author?: string;
  publishedAt?: Date | null;
  updatedAt?: Date;
  faqs?: BlogFaqItem[];
};

export default function BlogLayout({
  blogs,
  current,
  locale,
  t,
}: {
  blogs: BlogListItem[];
  current: BlogDetail;
  locale: Locale;
  t: (key: string) => string;
}) {
  const currentTitle = localize(current.titleEn, current.titleAr, locale, current.titleI18n);
  const rawContent = localize(current.contentEn, current.contentAr, locale, current.contentI18n);
  const currentContent = marked(rawContent, { async: false }) as string;
  const currentUrl = `${SITE_URL}/${locale}/blogs/${current.slug}`;

  // Find the next blog in the sequence
  const currentIndex = blogs.findIndex((b) => b.slug === current.slug);
  const nextBlog = currentIndex !== -1 && blogs.length > 1 ? blogs[(currentIndex + 1) % blogs.length] : null;
  const nextTitle = nextBlog ? localize(nextBlog.titleEn, nextBlog.titleAr, locale, nextBlog.titleI18n) : "";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: currentTitle,
    description: currentTitle,
    image: `${SITE_URL}${getLocalFallbackImage(current.image)}`,
    url: currentUrl,
    author: { "@type": "Person", name: current.author || "Bedouin Trails Team" },
    publisher: {
      "@type": "Organization",
      name: "Bedouin Trails",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/img/logo.png` },
    },
    ...(current.publishedAt ? { datePublished: new Date(current.publishedAt).toISOString() } : {}),
    ...(current.updatedAt ? { dateModified: new Date(current.updatedAt).toISOString() } : {}),
    mainEntityOfPage: currentUrl,
  };

  const faqJsonLd =
    current.faqs && current.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: current.faqs.map((faq) => ({
            "@type": "Question",
            name: localize(faq.questionEn, faq.questionAr, locale, faq.questionI18n),
            acceptedAnswer: {
              "@type": "Answer",
              text: localize(faq.answerEn, faq.answerAr, locale, faq.answerI18n),
            },
          })),
        }
      : null;

  return (
    <div className={styles["blogs-page"]}>
      <Breadcrumbs
        items={[
          { name: t("home"), url: `${SITE_URL}/${locale}` },
          { name: t("articles"), url: `${SITE_URL}/${locale}/articles` },
          { name: currentTitle, url: currentUrl },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}

      <main className={styles["content-section"]}>
        <article>
          <div className={styles["image-container"]}>
            <SafeImage
              src={getLocalFallbackImage(current.image)}
              alt={currentTitle}
              className={styles["header-image"]}
              width={1200}
              height={420}
              style={{ objectFit: "cover" }}
            />
          </div>
          <div className={styles["article-text"]}>
            <h1>{currentTitle}</h1>
            {(current.author || current.publishedAt) && (
              <div className={styles["article-byline"]}>
                {current.author && <span>{current.author}</span>}
                {current.author && current.publishedAt && <span className={styles["byline-sep"]}>·</span>}
                {current.publishedAt && (
                  <time dateTime={new Date(current.publishedAt).toISOString()}>
                    {new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric" }).format(new Date(current.publishedAt))}
                  </time>
                )}
              </div>
            )}
            <div className={styles.description} dangerouslySetInnerHTML={{ __html: currentContent }} />
          </div>

          {current.faqs && current.faqs.length > 0 && (
            <div className={styles["article-text"]}>
              <h2>{t("faq")}</h2>
              {current.faqs.map((faq) => (
                <div key={faq.id} className={styles["faq-item"]}>
                  <h3 className={styles["faq-question"]}>{localize(faq.questionEn, faq.questionAr, locale, faq.questionI18n)}</h3>
                  <p>{localize(faq.answerEn, faq.answerAr, locale, faq.answerI18n)}</p>
                </div>
              ))}
            </div>
          )}

          {nextBlog && (
            <div className={styles["read-next-container"]}>
              <span className={styles["next-label"]}>{t("read_next_story") || "Read Next Story"}</span>
              <Link href={`/blogs/${nextBlog.slug}`} className={styles["next-link"]}>
                <h3>{nextTitle}</h3>
                <span className={styles["arrow-icon"]}>→</span>
              </Link>
            </div>
          )}
        </article>
      </main>
    </div>
  );
}
