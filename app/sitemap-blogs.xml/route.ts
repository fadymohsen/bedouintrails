export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { getTranslatedLocales } from "@/lib/seo";
import {
  buildEntry,
  wrapUrlset,
  toAbsoluteImageUrl,
  XML_HEADERS,
  type SitemapEntry,
  type SitemapImage,
} from "@/lib/sitemap-helpers";

/**
 * Blogs sitemap — /sitemap-blogs.xml
 *
 * One <url> per published blog post × translated locales only.
 * Locales that serve English fallback content are excluded so Google does
 * not receive sitemap signals for untranslated duplicate pages.
 */
export async function GET() {
  const blogs = await prisma.blog.findMany({
    where: { isPublished: true },
    select: {
      slug: true,
      titleEn: true,
      titleAr: true,
      titleI18n: true,
      image: true,
      updatedAt: true,
      publishedAt: true,
    },
    orderBy: { publishedAt: "desc" },
  });

  const urlBlocks = blogs
    .flatMap((blog) => {
      const imageUrl = toAbsoluteImageUrl(blog.image);
      const images: SitemapImage[] = imageUrl
        ? [
            {
              url: imageUrl,
              title: blog.titleEn,
              caption: `${blog.titleEn} — Bedouin Trails desert safari blog`,
            },
          ]
        : [];

      const entry: SitemapEntry = {
        path: `/blogs/${blog.slug}`,
        lastModified: blog.updatedAt,
        changefreq: "monthly",
        priority: "0.7",
        images,
      };

      return getTranslatedLocales(blog).map((locale) => buildEntry(locale, entry));
    })
    .join("\n");

  return new Response(wrapUrlset(urlBlocks), { headers: XML_HEADERS });
}
