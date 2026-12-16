export const dynamic = "force-static";

import { locales } from "@/lib/i18n/config";
import {
  SITE_URL,
  buildEntry,
  wrapUrlset,
  XML_HEADERS,
  type SitemapEntry,
} from "@/lib/sitemap-helpers";

/**
 * Core site pages translated in all 9 locales.
 * Guide pages are intentionally excluded from this list — they go in GUIDE_PATHS.
 */
const CORE_PATHS = [
  "/",
  "/about",
  "/journeys",
  "/faq",
  "/contact",
  "/articles",
  // "/blogs" intentionally omitted — /:locale/blogs redirects 301 to /:locale/articles
];

/**
 * Travel guide pages. Only EN and AR have complete translations.
 * Other locales serve English fallback content and are excluded from the
 * sitemap to avoid indexing duplicate/untranslated pages.
 */
const GUIDE_PATHS = [
  "/egypt-safari-tours",
  "/white-desert-egypt",
  "/white-desert-safari",
  "/white-desert-camping",
  "/white-desert-hiking",
  "/white-desert-tour-from-cairo",
  "/white-desert-tour-cost",
  "/white-desert-vs-wadi-rum",
  "/bahariya-oasis",
  "/black-desert-egypt",
  "/crystal-mountain-egypt",
  "/jara-cave",
  "/siwa-oasis-tour",
  "/camel-trek",
  "/desert-trekking-egypt",
  "/multi-day-desert-trek",
  "/desert-yoga-retreat",
  "/sahara-hiking-egypt",
  "/egypt-desert-tour",
  "/how-to-get-to-white-desert",
  "/best-time-to-visit-white-desert",
  "/what-to-pack-white-desert",
  "/desert-safety-guide",
  "/stargazing-western-desert",
  "/western-desert-egypt-guide",
  "/private-desert-safari-egypt",
];

/** Locales with full guide page translations. */
const GUIDE_LOCALES = ["en", "ar"] as const;

// Stable lastModified per path — prevents every static page from appearing
// as "just modified" on every crawl.
const LAST_MODIFIED: Record<string, string> = {
  "/": "2026-12-04",
  "/journeys": "2026-12-04",
  "/articles": "2026-12-04",
  "/about": "2026-08-24",
  "/contact": "2026-07-26",
  "/faq": "2026-07-26",
  "/egypt-safari-tours": "2026-07-26",
  "/white-desert-egypt": "2026-09-19",
  "/white-desert-safari": "2026-09-19",
  "/white-desert-camping": "2026-07-26",
  "/white-desert-hiking": "2026-09-19",
  "/white-desert-tour-from-cairo": "2026-08-30",
  "/white-desert-tour-cost": "2026-08-30",
  "/white-desert-vs-wadi-rum": "2026-07-26",
  "/bahariya-oasis": "2026-08-30",
  "/black-desert-egypt": "2026-08-30",
  "/crystal-mountain-egypt": "2026-08-30",
  "/jara-cave": "2026-08-24",
  "/siwa-oasis-tour": "2026-08-24",
  "/camel-trek": "2026-09-19",
  "/desert-trekking-egypt": "2026-09-19",
  "/multi-day-desert-trek": "2026-07-26",
  "/desert-yoga-retreat": "2026-07-26",
  "/sahara-hiking-egypt": "2026-08-30",
  "/egypt-desert-tour": "2026-09-19",
  "/how-to-get-to-white-desert": "2026-07-26",
  "/best-time-to-visit-white-desert": "2026-07-26",
  "/what-to-pack-white-desert": "2026-07-26",
  "/desert-safety-guide": "2026-07-26",
  "/stargazing-western-desert": "2026-07-26",
  "/western-desert-egypt-guide": "2026-07-26",
  "/private-desert-safari-egypt": "2026-12-04",
};

function priority(path: string): { priority: string; changefreq: string } {
  if (path === "/") return { priority: "1.0", changefreq: "daily" };
  if (path === "/journeys" || path === "/articles")
    return { priority: "0.9", changefreq: "weekly" };
  if (path === "/about" || path === "/contact" || path === "/faq")
    return { priority: "0.7", changefreq: "monthly" };
  // Travel guide pages — high value landing pages
  return { priority: "0.8", changefreq: "monthly" };
}

export async function GET() {
  const coreEntries: SitemapEntry[] = CORE_PATHS.map((path) => ({
    path,
    lastModified: new Date(LAST_MODIFIED[path] ?? "2026-07-26"),
    ...priority(path),
  }));

  const guideEntries: SitemapEntry[] = GUIDE_PATHS.map((path) => ({
    path,
    lastModified: new Date(LAST_MODIFIED[path] ?? "2026-07-26"),
    ...priority(path),
  }));

  const urlBlocks = [
    ...coreEntries.flatMap((entry) => locales.map((locale) => buildEntry(locale, entry))),
    ...guideEntries.flatMap((entry) => GUIDE_LOCALES.map((locale) => buildEntry(locale, entry))),
  ].join("\n");

  return new Response(wrapUrlset(urlBlocks), { headers: XML_HEADERS });
}
