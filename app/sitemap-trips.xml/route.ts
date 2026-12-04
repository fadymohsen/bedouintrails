export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { locales } from "@/lib/i18n/config";
import {
  SITE_URL,
  buildEntry,
  wrapUrlset,
  toAbsoluteImageUrl,
  XML_HEADERS,
  type SitemapEntry,
  type SitemapImage,
} from "@/lib/sitemap-helpers";

/**
 * Tours sitemap — /sitemap-trips.xml
 *
 * One <url> per active tour × 9 locales, with <image:image> entries for each
 * gallery image so Google can index tour photos directly from the sitemap.
 */
export async function GET() {
  const traps = await prisma.trap.findMany({
    where: { status: "active" },
    select: {
      slug: true,
      nameEn: true,
      updatedAt: true,
      galleries: {
        take: 5, // limit to first 5 images per tour
        orderBy: { id: "asc" },
        select: { image: true },
      },
    },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  const entries: SitemapEntry[] = traps.map((trap) => {
    const images: SitemapImage[] = trap.galleries
      .map((g) => toAbsoluteImageUrl(g.image))
      .filter((url): url is string => url !== null)
      .map((url, i) => ({
        url,
        title: `${trap.nameEn}${i > 0 ? ` — photo ${i + 1}` : ""}`,
        caption: `${trap.nameEn} — Bedouin Trails desert safari tour`,
      }));

    return {
      path: `/journeys/${trap.slug}`,
      lastModified: trap.updatedAt,
      changefreq: "weekly",
      priority: "0.9",
      images,
    };
  });

  const urlBlocks = entries
    .flatMap((entry) => locales.map((locale) => buildEntry(locale, entry)))
    .join("\n");

  return new Response(wrapUrlset(urlBlocks), { headers: XML_HEADERS });
}
