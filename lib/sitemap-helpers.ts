import { locales } from "@/lib/i18n/config";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://bedouintrails.com"
).replace(/\/+$/, "");

export interface SitemapImage {
  url: string;
  title: string;
  caption?: string;
}

export interface SitemapEntry {
  path: string;
  lastModified: Date;
  changefreq: string;
  priority: string;
  images?: SitemapImage[];
}

export function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** Ensures an image path is a full absolute URL. */
export function toAbsoluteImageUrl(src: string | null | undefined): string | null {
  if (!src) return null;
  if (src.startsWith("http")) return src;
  if (src.startsWith("/")) return `${SITE_URL}${src}`;
  return null;
}

/** Builds a single <url> block including hreflang alternates and optional images. */
export function buildEntry(locale: string, entry: SitemapEntry): string {
  const isHome = entry.path === "/";
  const suffix = isHome ? "" : entry.path;
  const loc = `${SITE_URL}/${locale}${suffix}`;
  const lastmod = entry.lastModified.toISOString();

  const hreflangLinks = locales
    .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}/${l}${suffix}" />`)
    .join("\n");
  const xDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/en${suffix}" />`;

  const imageBlocks = (entry.images ?? [])
    .map((img) => {
      const caption = img.caption ? `\n      <image:caption>${escapeXml(img.caption)}</image:caption>` : "";
      return `    <image:image>\n      <image:loc>${escapeXml(img.url)}</image:loc>\n      <image:title>${escapeXml(img.title)}</image:title>${caption}\n    </image:image>`;
    })
    .join("\n");

  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
${hreflangLinks}
${xDefault}${imageBlocks ? "\n" + imageBlocks : ""}
  </url>`;
}

/** Wraps URL entries in a <urlset> document with the image namespace included. */
export function wrapUrlset(urlBlocks: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlBlocks}
</urlset>`;
}

export const XML_HEADERS = {
  "Content-Type": "application/xml; charset=utf-8",
  "Cache-Control": "public, max-age=3600, s-maxage=3600",
};
