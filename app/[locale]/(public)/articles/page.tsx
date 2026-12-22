import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { listPublishedBlogs } from "@/lib/services/blogs";
import { listVisibleTravelGuides } from "@/lib/services/adminTravelGuides";
import type { Locale } from "@/lib/i18n/config";
import { localize } from "@/lib/i18n/localized";
import { getLocalFallbackImage } from "@/lib/image-fallback";
import { Link } from "@/lib/i18n/navigation";
import SafeImage from "@/components/safe-image/safe-image";
import Breadcrumbs from "@/components/breadcrumbs/breadcrumbs";
import PageHero from "@/components/page-hero/page-hero";
import styles from "@/components/blogs/blogs.module.scss";
import guideStyles from "@/components/guides/guides.module.scss";

import { SITE_URL, buildAlternates, ogLocale, ogAlternateLocales } from "@/lib/seo";

export const revalidate = 3600;

const PAGE_SIZE = 9;

/* Hardcoded fallback used when DB is empty (first deploy before seeding) */
const GUIDE_LINKS_FALLBACK = [
  { path: "/white-desert-tour-from-cairo", key: "guide_whitetour_breadcrumb", img: "/img/hero-white-desert-tour-cairo.webp" },
  { path: "/egypt-safari-tours", key: "guide_safaritours_breadcrumb", img: "/img/egypt-safari-camel-trek.webp" },
  { path: "/bahariya-oasis", key: "guide_bahariya_breadcrumb", img: "/img/bahariya-oasis-palms.webp" },
  { path: "/black-desert-egypt", key: "guide_black_breadcrumb", img: "/img/hero-black-desert.webp" },
  { path: "/camel-trek", key: "guide_camel_breadcrumb", img: "/img/camel-ride.webp" },
  { path: "/desert-yoga-retreat", key: "guide_yoga_breadcrumb", img: "/img/western-desert-hero.webp" },
  { path: "/multi-day-desert-trek", key: "guide_trek_breadcrumb", img: "/img/hero-multi-day-trek.webp" },
  { path: "/white-desert-camping", key: "guide_camping_breadcrumb", img: "/img/white-desert-camping.webp" },
  { path: "/white-desert-safari", key: "guide_wdsafari_breadcrumb", img: "/img/hero-white-desert-safari.webp" },
  { path: "/siwa-oasis-tour", key: "guide_siwa_breadcrumb", img: "/img/hero-siwa-oasis.webp" },
  { path: "/jara-cave", key: "guide_djara_breadcrumb", img: "/img/hero-jara-cave.webp" },
  { path: "/desert-trekking-egypt", key: "guide_dtrek_breadcrumb", img: "/img/hero-desert-trekking.webp" },
  { path: "/white-desert-egypt", key: "guide_wd_breadcrumb", img: "/img/bg.webp" },
  { path: "/crystal-mountain-egypt", key: "guide_crystal_breadcrumb", img: "/img/hero-crystal-mountain.webp" },
  { path: "/western-desert-egypt-guide", key: "guide_western_breadcrumb", img: "/img/western-desert-hero.webp" },
];

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  const locale = await getLocale();
  const title = t("meta_title_articles");
  const description = t("meta_desc_articles");
  const url = `${SITE_URL}/${locale}/articles`;
  return {
    title: { absolute: title },
    description,
    keywords: t("meta_keywords_articles"),
    alternates: buildAlternates("/articles", locale),
    openGraph: {
      title,
      description,
      url,
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocales(locale),
      images: [`${SITE_URL}/img/hero-articles.webp`],
    },
    twitter: { card: "summary_large_image", site: "@bedouintrailseg", title, description, images: [`${SITE_URL}/img/hero-articles.webp`] },
  };
}

export default async function ArticlesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const [blogs, dbGuides] = await Promise.all([listPublishedBlogs(), listVisibleTravelGuides()]);
  const url = `${SITE_URL}/${locale}/articles`;

  const guides = dbGuides.length > 0
    ? dbGuides.map((g) => ({ path: g.path, key: g.translationKey, img: g.image ?? "/img/western-desert-hero.webp" }))
    : GUIDE_LINKS_FALLBACK;

  type CardItem = { href: string; image: string; eyebrow: string; title: string; excerpt?: string };

  const allItems: CardItem[] = [
    ...blogs.map((blog, i) => {
      const title = localize(blog.titleEn, blog.titleAr, locale, blog.titleI18n as Record<string, string> | null);
      const excerpt =
        localize(blog.excerptEn ?? "", blog.excerptAr, locale, blog.excerptI18n as Record<string, string> | null) ||
        localize(blog.contentEn ?? "", blog.contentAr, locale, blog.contentI18n as Record<string, string> | null);
      return {
        href: `/blogs/${blog.slug}`,
        image: blog.image ? getLocalFallbackImage(blog.image)! : `/img/adventure${i % 3 === 0 ? "" : i % 3 === 1 ? "1" : "3"}.webp`,
        eyebrow: t("blogs"),
        title,
        excerpt: excerpt.replace(/<[^>]*>/g, "").slice(0, 140) + "...",
      };
    }),
    ...guides.map((guide) => ({
      href: guide.path,
      image: guide.img,
      eyebrow: t("travel_guides"),
      title: t(guide.key as Parameters<typeof t>[0]),
    })),
  ];

  const totalPages = Math.ceil(allItems.length / PAGE_SIZE);
  const currentPage = Math.min(Math.max(1, Number(pageParam) || 1), totalPages || 1);
  const pageItems = allItems.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Egypt Desert Travel Guides & Blog Articles — Bedouin Trails",
    description: "Complete collection of Egypt desert travel guides, safari resources, and blog articles by Bedouin Trails.",
    inLanguage: locale,
    url,
    numberOfItems: allItems.length,
    itemListElement: allItems.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: item.href.startsWith("/blogs/") ? `${SITE_URL}/${locale}${item.href}` : `${SITE_URL}/${locale}${item.href}`,
      name: item.title,
    })),
  };

  return (
    <div style={{ background: "var(--surface-1)" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t("home"), item: `${SITE_URL}/${locale}` }, { "@type": "ListItem", position: 2, name: t("articles"), item: url }] }) }} />
      <Breadcrumbs
        items={[
          { name: t("home"), url: `${SITE_URL}/${locale}` },
          { name: t("articles"), url },
        ]}
      />

      <PageHero
        title={t("articles_hero_title")}
        image="/img/hero-articles.webp"
        eyebrow={t("articles")}
        backgroundPosition="center 60%"
      />

      <div className={styles["blogs-grid-container"]}>
        <div className={styles["blogs-grid"]}>
          {pageItems.map((item) => (
            <Link href={item.href} key={item.href} className={styles["blog-card"]}>
              <div className={styles["card-image-wrapper"]}>
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  fill
                  style={{ objectFit: "cover", objectPosition: "center 80%" }}
                />
              </div>
              <div className={styles["card-content"]}>
                <span className={styles.eyebrow}>{item.eyebrow}</span>
                <h3>{item.title}</h3>
                {item.excerpt && <p>{item.excerpt}</p>}
                <span className={styles["read-more-link"]}>{t("read_story")} →</span>
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <div className={styles.pagination}>
            {currentPage > 1 && (
              <Link href={`/articles?page=${currentPage - 1}`} className={styles["page-btn"]}>
                ←
              </Link>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={`/articles?page=${p}`}
                className={`${styles["page-btn"]} ${p === currentPage ? styles["page-btn--active"] : ""}`}
              >
                {p}
              </Link>
            ))}
            {currentPage < totalPages && (
              <Link href={`/articles?page=${currentPage + 1}`} className={styles["page-btn"]}>
                →
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
