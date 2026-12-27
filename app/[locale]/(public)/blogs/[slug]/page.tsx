import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { listPublishedBlogs, getBlogBySlug } from "@/lib/services/blogs";
import { NotFoundError } from "@/lib/services/errors";
import { localize } from "@/lib/i18n/localized";
import { getLocalFallbackImage } from "@/lib/image-fallback";
import type { Locale } from "@/lib/i18n/config";
import BlogLayout from "@/components/blogs/blog-layout";
import RelatedTripsForBlog from "@/components/related-trips-for-blog/related-trips-for-blog";
import RelatedGuides from "@/components/guides/related-guides";

import { SITE_URL, buildAlternates, getTranslatedLocales, ogLocale, ogAlternateLocales } from "@/lib/seo";

export async function generateStaticParams() {
  const blogs = await listPublishedBlogs();
  return blogs.map((blog) => ({ slug: blog.slug }));
}

async function loadBlog(slug: string) {
  try {
    return await getBlogBySlug(slug);
  } catch (err) {
    if (err instanceof NotFoundError) return null;
    throw err;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = await loadBlog(slug);
  if (!blog) return {};

  const locale = (await getLocale()) as Locale;
  const translatedLocales = getTranslatedLocales(blog);

  // This locale has no translation — consolidate with the EN page.
  // Set canonical → EN, noindex, and omit full hreflang to avoid signalling
  // duplicate content on a locale that serves English fallback text.
  if (!translatedLocales.includes(locale)) {
    return {
      title: `${blog.metaTitleEn || blog.titleEn} | Bedouin Trails`,
      description: blog.metaDescriptionEn || blog.titleEn,
      robots: { index: false, follow: false },
      alternates: { canonical: `${SITE_URL}/en/blogs/${slug}` },
    };
  }

  const title = localize(blog.titleEn, blog.titleAr, locale, blog.titleI18n as Record<string, string> | null);
  const metaTitle = localize(blog.metaTitleEn ?? "", blog.metaTitleAr, locale, blog.metaTitleI18n as Record<string, string> | null) || title;
  const metaDescription = localize(blog.metaDescriptionEn ?? "", blog.metaDescriptionAr, locale, blog.metaDescriptionI18n as Record<string, string> | null) || title;
  const url = `${SITE_URL}/${locale}/blogs/${slug}`;

  const primaryKw = Array.isArray(blog.primaryKeywords) ? (blog.primaryKeywords as string[]).join(", ") : "";
  const secondaryKw = Array.isArray(blog.secondaryKeywords) ? (blog.secondaryKeywords as string[]).join(", ") : "";
  const keywords = [primaryKw, secondaryKw].filter(Boolean).join(", ") || undefined;

  return {
    title: `${metaTitle} | Bedouin Trails`,
    description: metaDescription,
    keywords,
    authors: [{ name: blog.author || "Bedouin Trails" }],
    alternates: buildAlternates(`/blogs/${slug}`, locale, translatedLocales),
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      images: [`${SITE_URL}${getLocalFallbackImage(blog.image)}`],
      url,
      type: "article",
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocales(locale),
    },
    twitter: {
      card: "summary_large_image",
      site: "@bedouintrailseg",
      title: metaTitle,
      description: metaDescription,
      images: [`${SITE_URL}${getLocalFallbackImage(blog.image)}`],
    },
  };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [locale, t, blog, blogs] = await Promise.all([
    getLocale() as Promise<Locale>,
    getTranslations(),
    loadBlog(slug),
    listPublishedBlogs(),
  ]);

  if (!blog) notFound();

  const title = localize(blog.titleEn, blog.titleAr, locale, blog.titleI18n as Record<string, string> | null);
  const metaTitle = localize(blog.metaTitleEn ?? "", blog.metaTitleAr, locale, blog.metaTitleI18n as Record<string, string> | null) || title;
  const url = `${SITE_URL}/${locale}/blogs/${slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: metaTitle,
    description: localize(blog.metaDescriptionEn ?? "", blog.metaDescriptionAr, locale, blog.metaDescriptionI18n as Record<string, string> | null) || title,
    url,
    image: blog.image ? `${SITE_URL}${getLocalFallbackImage(blog.image)}` : `${SITE_URL}/img/western-desert-hero.webp`,
    mainEntityOfPage: url,
    author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Bedouin Trails", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Bedouin Trails",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/img/logo.png` },
    },
    datePublished: blog.publishedAt?.toISOString() ?? blog.createdAt.toISOString(),
    dateModified: blog.updatedAt.toISOString(),
    inLanguage: locale,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2", "h3", ".description > p:first-child"],
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t("home"), item: `${SITE_URL}/${locale}` },
      { "@type": "ListItem", position: 2, name: t("blogs"), item: `${SITE_URL}/${locale}/blogs` },
      { "@type": "ListItem", position: 3, name: title, item: url },
    ],
  };

  const faqJsonLd = blog.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: blog.faqs.map((faq) => ({
      "@type": "Question",
      name: localize(faq.questionEn, faq.questionAr, locale, faq.questionI18n as Record<string, string> | null),
      acceptedAnswer: {
        "@type": "Answer",
        text: localize(faq.answerEn, faq.answerAr, locale, faq.answerI18n as Record<string, string> | null),
      },
    })),
  } : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}
      <BlogLayout blogs={blogs} current={blog} locale={locale} t={t} />
      <RelatedTripsForBlog
        blogSlug={slug}
        locale={locale}
        heading={t("related_trips_title")}
        ctaLabel={t("view_trip")}
      />
      <RelatedGuides guides={[
        { href: "/white-desert-egypt", labelKey: "rg_white_desert" },
        { href: "/bahariya-oasis", labelKey: "rg_bahariya" },
        { href: "/white-desert-safari", labelKey: "rg_white_safari" },
        { href: "/egypt-desert-tour", labelKey: "rg_desert_tour" },
      ]} />
    </>
  );
}
