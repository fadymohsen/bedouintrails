export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { locales } from "@/lib/i18n/config";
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
 * One <url> per published blog post × 9 locales, with a <image:image> entry
 * for each blog's cover image so Google can index blog photos from the sitemap.
 */
export async function GET() {
  const blogs = await prisma.blog.findMany({
    where: { isPublished: true },
    select: {
      slug: true,
      titleEn: true,
      image: true,
      updatedAt: true,
      publishedAt: true,
    },
    orderBy: { publishedAt: "desc" },
  });

  const entries: SitemapEntry[] = blogs.map((blog) => {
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

    return {
      path: `/blogs/${blog.slug}`,
      lastModified: blog.updatedAt,
      changefreq: "monthly",
      priority: "0.7",
      images,
    };
  });

  const urlBlocks = entries
    .flatMap((entry) => locales.map((locale) => buildEntry(locale, entry)))
    .join("\n");

  return new Response(wrapUrlset(urlBlocks), { headers: XML_HEADERS });
}
