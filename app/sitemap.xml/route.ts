export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { SITE_URL, XML_HEADERS } from "@/lib/sitemap-helpers";

/**
 * Sitemap Index — /sitemap.xml
 *
 * Points Google Search Console to three focused sub-sitemaps so indexing
 * coverage can be tracked separately per content type.
 *
 *   /sitemap-pages.xml   – all 31 static public pages
 *   /sitemap-trips.xml   – all active safari tours (with image sitemaps)
 *   /sitemap-blogs.xml   – all published blog posts (with image sitemaps)
 */
export async function GET() {
  // Use the most recent content update as lastmod for each child sitemap.
  const [latestTrip, latestBlog] = await Promise.all([
    prisma.trap.findFirst({
      where: { status: "active" },
      orderBy: { updatedAt: "desc" },
      select: { updatedAt: true },
    }),
    prisma.blog.findFirst({
      where: { isPublished: true },
      orderBy: { updatedAt: "desc" },
      select: { updatedAt: true },
    }),
  ]);

  const pagesLastmod = new Date("2026-12-04").toISOString();
  const tripsLastmod = (latestTrip?.updatedAt ?? new Date()).toISOString();
  const blogsLastmod = (latestBlog?.updatedAt ?? new Date()).toISOString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

  <!-- Static public pages (home, about, contact, faq, 25 travel guides, articles) -->
  <sitemap>
    <loc>${SITE_URL}/sitemap-pages.xml</loc>
    <lastmod>${pagesLastmod}</lastmod>
  </sitemap>

  <!-- Active safari tour pages with image sitemaps -->
  <sitemap>
    <loc>${SITE_URL}/sitemap-trips.xml</loc>
    <lastmod>${tripsLastmod}</lastmod>
  </sitemap>

  <!-- Published blog posts with image sitemaps -->
  <sitemap>
    <loc>${SITE_URL}/sitemap-blogs.xml</loc>
    <lastmod>${blogsLastmod}</lastmod>
  </sitemap>

</sitemapindex>`;

  return new Response(xml, { headers: XML_HEADERS });
}
